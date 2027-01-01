import urlParser from 'js-video-url-parser'
import type { VideoInfo } from 'js-video-url-parser/lib/urlParser.js'

// Node refuses request headers over 16 KB, so no address it serves is longer.
export const maxVideoUrlLength = 16 * 1024

// The parameters that the parser reads as a start time
const timeKeys = new Set( [ 't', 'start', 'wtime' ] )

// Short values can't make the parser's time patterns slow
const maxUncheckedTimeLength = 16

// Accepts the same non-empty values as the parser's own /^(\d+[smhdw]?)+$/,
// but has only one way to match each of them, so it stays fast.
const letterTimePattern = /^(?:\d+[smhdw])*\d*$/

/**
 * Decode a query part in the same way as the parser
 */
function decodeQueryPart ( part: string ) {
    try {
        return decodeURIComponent( part.replaceAll( '+', ' ' ) )
    }
    catch {
        // The parser throws on this part before it reads any time
        return part
    }
}

function isSlowTime ( value: string ) {
    // The parser gives up at once on a value that doesn't start with a digit
    return value.length > maxUncheckedTimeLength
        && /^\d/.test( value )
        && !letterTimePattern.test( value )
}

/**
 * Stop a long, malformed start time from hanging the parser.
 *
 * The parser checks start times with nested repeats, so each extra digit in
 * a value like `t=1111111111x` doubles the work. It gives up at once when the
 * value starts with a letter, and it already ignores times it can't read, so
 * adding a letter leaves the provider and video ID as they were.
 */
function defuseStartTimes ( videoUrl: string ) {
    // The parser pairs up parts by position, so any two neighbours can be a pair
    const parts = videoUrl.split( /([&#=])/ )

    for ( let i = 2; i < parts.length; i += 2 ) {
        const previousPart = parts[ i - 2 ]
        const key = previousPart.slice( previousPart.lastIndexOf( '?' ) + 1 )

        if ( timeKeys.has( decodeQueryPart( key ) ) && isSlowTime( decodeQueryPart( parts[ i ] ) ) ) {
            parts[ i ] = `x${ parts[ i ] }`
        }
    }

    return parts.join( '' )
}

/**
 * Parse a video URL that may come from a request.
 *
 * Use this instead of calling js-video-url-parser directly.
 */
export function parseVideoUrl ( videoUrl: string ): VideoInfo | undefined {
    if ( videoUrl.length > maxVideoUrlLength ) {
        return undefined
    }

    // @ts-expect-error - js-video-url-parser is not fully typed
    return urlParser.parse( defuseStartTimes( videoUrl ) )
}
