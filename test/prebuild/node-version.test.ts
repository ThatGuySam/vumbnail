import fs from 'node:fs'
import { expect, it } from 'vitest'

it( '.nvmrc asks for the Node version in package.json', () => {
    const { engines } = JSON.parse( fs.readFileSync( 'package.json', 'utf8' ) )
    const nvmVersion = fs.readFileSync( '.nvmrc', 'utf8' ).trim()

    expect( `${ nvmVersion }.x` ).toBe( engines.node )
} )
