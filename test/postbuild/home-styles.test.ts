import fs from 'node:fs'
import { expect, it } from 'vitest'

/**
 * All the styles of a built page, in the order the browser applies them
 */
function readPageStyles ( page: string ) {
    const html = fs.readFileSync( `dist/${ page }`, 'utf8' )
    const styles = html.matchAll( /<link[^>]+href="([^"]+\.css)"|<style[^>]*>([^<]*)<\/style>/g )

    return [ ...styles ]
        .map( ( [ , href, inline ] ) => href ? fs.readFileSync( `dist${ href }`, 'utf8' ) : inline )
        .join( '\n' )
}

it( 'Home page heading styles come after the Tailwind reset', () => {
    const styles = readPageStyles( 'index.html' )

    const reset = styles.search( /h1,\s*h2,\s*h3,\s*h4,\s*h5,\s*h6\s*\{[^}]*font-weight:\s*inherit/ )
    const headings = styles.search( /(?:^|\})\s*h2\s*\{[^}]*font-weight:\s*500/m )

    expect( reset ).toBeGreaterThan( -1 )
    expect( headings ).toBeGreaterThan( reset )
} )
