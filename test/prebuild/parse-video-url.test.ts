import { expect, it } from 'vitest'
import urlParser from 'js-video-url-parser'

import { maxVideoUrlLength, parseVideoUrl } from '../../helpers/parse-video-url.js'
import { isSupportedVideoUrl, parseOptionsFromPath } from '../../helpers/url.js'

const youtubeUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'

// Without the guard, the parser needs several seconds for each of these, and
// most go over the 5 second limit for a test. Each extra digit doubles that.
const digits = '1'.repeat( 30 )

const slowUrls = [
    [ `${ youtubeUrl }&t=${ digits }x`, 'dQw4w9WgXcQ' ],
    [ `${ youtubeUrl }&start=${ digits }x`, 'dQw4w9WgXcQ' ],
    // Fails the first time pattern, then matches the second
    [ `${ youtubeUrl }&t=${ digits }:1`, 'dQw4w9WgXcQ' ],
    // Many short runs of digits
    [ `${ youtubeUrl }&t=${ '11s'.repeat( 30 ) }x`, 'dQw4w9WgXcQ' ],
    // Escaped name and digits
    [ `${ youtubeUrl }&%74=${ digits.replaceAll( '1', '%31' ) }x`, 'dQw4w9WgXcQ' ],
    // The parser treats & and = alike when it pairs names with values
    [ `${ youtubeUrl }&a&t&${ digits }x`, 'dQw4w9WgXcQ' ],
    [ `${ youtubeUrl }#t=${ digits }x`, 'dQw4w9WgXcQ' ],
    // The value only fails at its question mark
    [ `${ youtubeUrl }&t=${ digits }?`, 'dQw4w9WgXcQ' ],
    [ `https://youtu.be/dQw4w9WgXcQ?t=${ digits }+`, 'dQw4w9WgXcQ' ],
    [ `https://vimeo.com/358629078?t=${ digits }x`, '358629078' ],
    [ `https://www.dailymotion.com/video/x1e2b95?start=${ digits }x`, 'x1e2b95' ],
    [ `https://x.wistia.com/medias/e4a27b971d?wtime=${ digits }x`, 'e4a27b971d' ],
    [ `https://soundcloud.com/artist/track?t=${ digits }x`, 'track' ],
    [ `https://www.twitch.tv/videos/123456789?t=${ digits }x`, 'v123456789' ],
]

for ( const [ url, id ] of slowUrls ) {
    it( `Quickly parses ${ url }`, () => {
        expect( parseVideoUrl( url )?.id ).toBe( id )
    } )
}

it( 'Quickly reads a harmful request path', () => {
    const options = parseOptionsFromPath( `/https:/www.youtube.com/watch?v=dQw4w9WgXcQ&t=${ digits }x` )

    expect( options.videoId ).toBe( 'dQw4w9WgXcQ' )
} )

const ordinaryUrls = [
    youtubeUrl,
    `${ youtubeUrl }&t=1h30m20s`,
    `${ youtubeUrl }&t=1:30:20`,
    `${ youtubeUrl }&t=43`,
    `${ youtubeUrl }&t=soon`,
    `${ youtubeUrl }#t=1m`,
    // Long, but made of valid times
    `${ youtubeUrl }&t=${ '11s'.repeat( 20 ) }`,
    // The parser finds the video inside the time value
    'https://localhost/?t=youtube.com/watch?v=dQw4w9WgXcQ',
    'https://localhost/#t=vimeo.com/358629078',
    // Long digits outside of a time
    `${ youtubeUrl }&session=${ digits }x`,
    'https://youtu.be/dQw4w9WgXcQ?si=abc&t=10',
    'https://www.youtube.com/embed/dQw4w9WgXcQ?start=90',
    'https://www.youtube.com/channel/UCuAXFkgsw1L7xaCfnd5JJOw',
    'https://vimeo.com/358629078#t=1m2s',
    'https://vimeo.com/channels/staffpicks/358629078',
    'https://vimeo.com/579958628/c8b4fb043c',
    'https://example.com/video',
]

for ( const url of ordinaryUrls ) {
    it( `Matches the parser for ${ url }`, () => {
        // @ts-expect-error - js-video-url-parser is not fully typed
        expect( parseVideoUrl( url ) ).toEqual( urlParser.parse( url ) )
    } )
}

it( 'Ignores URLs that are longer than a request can be', () => {
    const padding = 'a'.repeat( maxVideoUrlLength - youtubeUrl.length - 3 )

    expect( parseVideoUrl( `${ youtubeUrl }&a=${ padding }` )?.id ).toBe( 'dQw4w9WgXcQ' )
    expect( parseVideoUrl( `${ youtubeUrl }&a=${ padding }a` ) ).toBeUndefined()
} )

it( 'Only supports links to a video', () => {
    expect( isSupportedVideoUrl( youtubeUrl ) ).toBe( true )
    expect( isSupportedVideoUrl( 'https://vimeo.com/358629078' ) ).toBe( true )

    expect( isSupportedVideoUrl( 'https://www.youtube.com/c/example' ) ).toBe( false )
    expect( isSupportedVideoUrl( 'https://www.youtube.com/watch?v=%' ) ).toBe( false )
    expect( isSupportedVideoUrl( 'https://www.dailymotion.com/video/x1e2b95x' ) ).toBe( false )
    expect( isSupportedVideoUrl( 'https://example.com/video' ) ).toBe( false )
} )
