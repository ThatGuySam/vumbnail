import type { IncomingMessage, ServerResponse } from 'node:http'

/**
 * The request and response that Vercel passes to Node functions.
 *
 * Declared here because the `@vercel/node` package also installs Vercel's
 * whole build toolchain, which this project never runs itself.
 */
export type VercelRequest = IncomingMessage & {
    query: Partial<Record<string, string | string[]>>
    cookies: Partial<Record<string, string>>
    body: any
}

export type VercelResponse = ServerResponse & {
    send: ( body: any ) => VercelResponse
    json: ( body: any ) => VercelResponse
    status: ( statusCode: number ) => VercelResponse
    redirect: ( ( url: string ) => VercelResponse ) & ( ( statusCode: number, url: string ) => VercelResponse )
}
