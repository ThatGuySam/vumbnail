// Vercel provides this. Declaring it here saves installing Node's types.
declare const process: { env: Record<string, string | undefined> }

/** Widths to ask Vimeo for. These match the sizes vumbnail.com sends. */
const VIMEO_WIDTHS = new Map([['', 640], ['large', 640], ['medium', 200], ['small', 100]])

/** YouTube's own file names. Not every video has a maxresdefault picture. */
const YOUTUBE_FILES = new Map([
    ['', 'hqdefault'],
    ['mqdefault', 'mqdefault'],
    ['maxresdefault', 'maxresdefault'],
])

const DIGITS = '0123456789'
const HEX = `${DIGITS}abcdef`
const YOUTUBE_ID = `${DIGITS}abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_`

/** Browsers keep an answer for an hour. Vercel keeps it for a day, so Vimeo is asked rarely. */
const CACHE_FOUND = 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400'
const CACHE_FALLBACK = 'public, max-age=300, s-maxage=300'
const CACHE_MISSING = 'public, max-age=60, s-maxage=300'

type Video =
    | { site: 'vimeo', id: string, hash: string, width: number }
    | { site: 'youtube', id: string, file: string }

/**
 * Turns `/466491.jpg` or `/Y-rmzh0PI3c.jpg` into a redirect to that video's picture.
 *
 * It accepts a video id and never a link, so nobody can use it to fetch other sites.
 *
 * @see {@link https://github.com/ThatGuySam/vumbnail/tree/main/starter Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export async function thumbnail(request: Request): Promise<Response> {
    if (request.method !== 'GET' && request.method !== 'HEAD')
        return problem(405, 'Use GET.', 'no-store')

    const name = fileName(request.url)
    const video = name === null ? null : readName(name)
    if (video === null)
        return problem(400, 'Use a Vimeo or YouTube video id, like /466491.jpg', CACHE_MISSING)

    if (video.site === 'youtube')
        return redirect(`https://i.ytimg.com/vi/${video.id}/${video.file}.jpg`, CACHE_FOUND)

    const answer = await askVimeo(video)
    if ('picture' in answer)
        return redirect(answer.picture, CACHE_FOUND)

    // Off unless the owner turns it on, because it sends visitors to another service.
    if (answer.status !== 404 && process.env.VUMBNAIL_FALLBACK === 'on')
        return redirect(`https://vumbnail.com/${name}.jpg`, CACHE_FALLBACK)

    return problem(answer.status, answer.message, answer.status === 404 ? CACHE_MISSING : 'no-store')
}

export default { fetch: thumbnail }

/** Returns the part before `.jpg`, or null when the address is something else. */
function fileName(address: string): string | null {
    const url = new URL(address)
    let file: string
    try {
        file = decodeURIComponent(url.pathname).slice(1)
    }
    catch {
        return null
    }
    // vercel.json also passes the name as `?file=`, in case the path is this function's own.
    if (file === 'api/thumbnail')
        file = url.searchParams.get('file') ?? ''
    return file.endsWith('.jpg') ? file.slice(0, -'.jpg'.length) : null
}

/** Reads `ID`, `ID_size` or, for unlisted Vimeo videos, `ID:HASH`. */
function readName(name: string): Video | null {
    // YouTube ids can contain an underscore, so only the last one can start a size.
    const cut = name.lastIndexOf('_')
    const stem = cut === -1 ? name : name.slice(0, cut)
    const size = cut === -1 ? '' : name.slice(cut + 1)

    // Vimeo goes first: `1234_medium` is also 11 characters long.
    const [id = '', hash = '', ...extra] = stem.split(':')
    const hashIsFine = stem.includes(':') ? isMadeOf(hash, HEX, 6, 20) : true
    const width = VIMEO_WIDTHS.get(size)
    if (isMadeOf(id, DIGITS, 1, 10) && hashIsFine && extra.length === 0 && width)
        return { site: 'vimeo', id, hash, width }

    if (isMadeOf(name, YOUTUBE_ID, 11, 11))
        return { site: 'youtube', id: name, file: 'hqdefault' }
    const file = YOUTUBE_FILES.get(size)
    if (isMadeOf(stem, YOUTUBE_ID, 11, 11) && file)
        return { site: 'youtube', id: stem, file }

    return null
}

function isMadeOf(text: string, allowed: string, shortest: number, longest: number): boolean {
    if (text.length < shortest || text.length > longest)
        return false
    for (const character of text) {
        if (!allowed.includes(character))
            return false
    }
    return true
}

type Answer = { picture: string } | { status: number, message: string }

async function askVimeo(video: { id: string, hash: string, width: number }): Promise<Answer> {
    const page = `https://vimeo.com/${video.id}${video.hash ? `/${video.hash}` : ''}`
    const question = new URL('https://vimeo.com/api/oembed.json')
    question.searchParams.set('url', page)
    question.searchParams.set('width', String(video.width))

    try {
        const response = await fetch(question, { redirect: 'manual', signal: AbortSignal.timeout(5000) })
        if (response.status === 404)
            return { status: 404, message: 'Vimeo has no public video with this id. An unlisted one needs its hash: /ID:HASH.jpg' }
        if (response.status === 403 || response.status === 429)
            return { status: 503, message: 'Vimeo refused this request. It may be limiting this server, or the video may only work on certain sites.' }
        if (!response.ok)
            return { status: 502, message: `Vimeo answered with ${response.status}.` }

        const { thumbnail_url: picture } = await response.json() as { thumbnail_url?: string }
        if (!picture)
            return { status: 403, message: 'This video only works on the sites its owner chose.' }

        // Never send visitors anywhere except Vimeo's own picture server.
        if (new URL(picture).origin !== 'https://i.vimeocdn.com')
            return { status: 502, message: 'Vimeo sent a picture address this starter does not know.' }
        return { picture }
    }
    catch {
        return { status: 504, message: 'Vimeo did not send a usable answer in time.' }
    }
}

function redirect(location: string, cache: string): Response {
    return new Response(null, { status: 302, headers: { location, 'cache-control': cache } })
}

function problem(status: number, message: string, cache: string): Response {
    return new Response(`${message}\n`, {
        status,
        headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': cache },
    })
}
