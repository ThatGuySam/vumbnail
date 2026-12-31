import assert from 'node:assert/strict'
import { afterEach, mock, test } from 'node:test'
import { thumbnail } from '../api/thumbnail.ts'

const PICTURE = 'https://i.vimeocdn.com/video/1-abc-d_640'

afterEach(() => {
    mock.restoreAll()
    delete process.env.VUMBNAIL_FALLBACK
})

function vimeoSends(make: () => Response) {
    return mock.method(globalThis, 'fetch', async () => make())
}

function get(path: string) {
    return thumbnail(new Request(`https://example.com${path}`))
}

test('Vimeo ids redirect to Vimeo\'s picture, at the size asked for', async () => {
    const vimeo = vimeoSends(() => Response.json({ thumbnail_url: PICTURE }))
    const widths = { '/466491.jpg': '640', '/466491_large.jpg': '640', '/466491_medium.jpg': '200', '/1234_medium.jpg': '200', '/12345_small.jpg': '100' }
    for (const [path, width] of Object.entries(widths)) {
        const response = await get(path)
        assert.equal(response.status, 302, path)
        assert.equal(response.headers.get('location'), PICTURE)
        assert.match(response.headers.get('cache-control') ?? '', /s-maxage=86400/)
        const asked = vimeo.mock.calls.at(-1)?.arguments[0] as URL
        assert.equal(asked.searchParams.get('width'), width, path)
    }
})

test('An unlisted video sends its hash to Vimeo', async () => {
    const vimeo = vimeoSends(() => Response.json({ thumbnail_url: PICTURE }))
    for (const path of ['/692839122:3144c3edfc.jpg', '/692839122%3A3144c3edfc.jpg', '/api/thumbnail?file=692839122:3144c3edfc.jpg']) {
        assert.equal((await get(path)).status, 302)
        const asked = vimeo.mock.calls.at(-1)?.arguments[0] as URL
        assert.equal(asked.searchParams.get('url'), 'https://vimeo.com/692839122/3144c3edfc')
    }
})

test('YouTube ids redirect without asking anyone', async () => {
    const network = vimeoSends(() => Response.error())
    const files = {
        '/Y-rmzh0PI3c.jpg': 'Y-rmzh0PI3c/hqdefault',
        '/Y-rmzh0PI3c_mqdefault.jpg': 'Y-rmzh0PI3c/mqdefault',
        '/Y-rmzh0PI3c_maxresdefault.jpg': 'Y-rmzh0PI3c/maxresdefault',
        '/abc_efg_ijk.jpg': 'abc_efg_ijk/hqdefault',
        '/abc_efg_ij__mqdefault.jpg': 'abc_efg_ij_/mqdefault',
    }
    for (const [path, file] of Object.entries(files))
        assert.equal((await get(path)).headers.get('location'), `https://i.ytimg.com/vi/${file}.jpg`)
    assert.equal(network.mock.callCount(), 0)
})

test('Anything that is not an id is refused before any request', async () => {
    const network = vimeoSends(() => Response.error())
    const paths = [
        '/', '/466491', '/api/thumbnail', '/466491.png?file=466491.jpg', '/466491.png', '/.jpg', '/466491_giant.jpg', '/466491_toString.jpg', '/466491:xyz.jpg',
        '/466491:.jpg', '/466491:abcdef:abcdef.jpg', '/https://example.com/a.jpg', '/https%3A%2F%2Fexample.com%2Fa.jpg',
        '/..%2F466491.jpg', '/466491%0A.jpg', '/%E0%A4%A.jpg', '/Y-rmzh0PI3c_large.jpg',
    ]
    for (const path of paths)
        assert.equal((await get(path)).status, 400, path)
    assert.equal(network.mock.callCount(), 0)
    assert.equal((await thumbnail(new Request('https://example.com/466491.jpg', { method: 'POST' }))).status, 405)
})

const TROUBLE: Array<[string, () => Response, number, string]> = [
    ['refused', () => new Response('', { status: 403 }), 503, 'refused'],
    ['too many requests', () => new Response('', { status: 429 }), 503, 'refused'],
    ['a redirect', () => new Response(null, { status: 302 }), 502, 'no-answer'],
    ['server error', () => new Response('', { status: 500 }), 502, 'no-answer'],
    ['site-restricted video', () => Response.json({}), 403, 'restricted'],
    ['look-alike host', () => Response.json({ thumbnail_url: 'https://i.vimeocdn.com.example.com/a' }), 502, 'no-answer'],
    ['plain http', () => Response.json({ thumbnail_url: 'http://i.vimeocdn.com/a' }), 502, 'no-answer'],
    ['a web page', () => new Response('<html>'), 504, 'no-answer'],
    ['null', () => Response.json(null), 504, 'no-answer'],
    ['no network', () => { throw new TypeError('fetch failed') }, 504, 'no-answer'],
]

test('Trouble at Vimeo is reported with its help page, logged and never cached', async () => {
    for (const [name, make, status, topic] of TROUBLE) {
        vimeoSends(make)
        const log = mock.method(console, 'error', () => {})
        const response = await get('/466491.jpg')
        assert.equal(response.status, status, name)
        assert.equal(response.headers.get('cache-control'), 'no-store', name)
        const help = `https://vumbnail.com/docs/self-hosting/#${topic}`
        assert.equal(response.headers.get('link'), `<${help}>; rel="help"`, name)
        assert.ok((await response.text()).includes(help), name)
        assert.ok(String(log.mock.calls[0]?.arguments[0]).includes(help), name)
        mock.restoreAll()
    }
})

test('The vumbnail.com fallback works only when it is switched on', async () => {
    process.env.VUMBNAIL_FALLBACK = 'on'
    for (const [name, make] of TROUBLE) {
        vimeoSends(make)
        const response = await get('/692839122:3144c3edfc_small.jpg')
        assert.equal(response.headers.get('location'), 'https://vumbnail.com/692839122:3144c3edfc_small.jpg', name)
        assert.equal(response.headers.get('cache-control'), 'public, max-age=300, s-maxage=300')
        mock.restoreAll()
    }
})

test('A missing video stays a 404, even with the fallback on', async () => {
    process.env.VUMBNAIL_FALLBACK = 'on'
    vimeoSends(() => new Response('', { status: 404 }))
    mock.method(console, 'error', () => {})
    const response = await get('/9999999999.jpg')
    assert.equal(response.status, 404)
    assert.match(await response.text(), /self-hosting\/#not-found/)
})
