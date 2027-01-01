import { expect, it, vi } from 'vitest'
import { createRenderer, h } from 'vue'

// @ts-expect-error - TypeScript can't read Vue components on its own
import VideoReferenceInput from '../../src/components/video-reference-input.vue'

// Saved videos live in the browser's storage
const savedReferences: string[] = []

vi.mock( '../../helpers/video-references.js', () => ( {
    saveReference: async ( reference: string ) => savedReferences.push( reference ),
} ) )

/**
 * Mount the component without a browser, and return a function that types into it
 */
function mountInput () {
    const emitted: Record<string, string[]> = { videoReference: [], videoId: [], provider: [] }
    const errors: unknown[] = []
    let onInput: ( event: { target: { value: string } } ) => void

    const { createApp } = createRenderer<object, object>( {
        createElement: () => ( {} ),
        createText: () => ( {} ),
        createComment: () => ( {} ),
        insert: () => {},
        remove: () => {},
        setText: () => {},
        setElementText: () => {},
        parentNode: () => null,
        nextSibling: () => null,
        patchProp: () => {},
    } )

    const TestInput = {
        ...VideoReferenceInput,
        // Skip reading saved videos, and the setup that is only for server rendering
        mounted: undefined,
        setup: undefined,
        render () {
            onInput = event => this.emitNonEmptyReference( event.target.value )
            return h( 'input' )
        },
    }

    const app = createApp( {
        data: () => ( { videoReference: '' } ),
        render () {
            return h( TestInput, {
                'videoReference': this.videoReference,
                'onUpdate:videoReference': ( value: string ) => {
                    emitted.videoReference.push( value )
                    this.videoReference = value
                },
                'onUpdate:videoId': ( value: string ) => emitted.videoId.push( value ),
                'onUpdate:provider': ( value: string ) => emitted.provider.push( value ),
            } )
        },
    } )

    app.config.errorHandler = error => errors.push( error )
    app.mount( {} )

    async function type ( text: string ) {
        for ( let length = 1; length <= text.length; length++ ) {
            onInput( { target: { value: text.slice( 0, length ) } } )
            await new Promise( resolve => setTimeout( resolve ) )
        }
    }

    return { emitted, errors, type, clear: () => onInput( { target: { value: '' } } ) }
}

const examples = [
    [ 'dQw4w9WgXcQ', 'dQw4w9WgXcQ', 'youtube' ],
    [ '358629078', '358629078', 'vimeo' ],
    [ 'https://vimeo.com/358629078', '358629078', 'vimeo' ],
]

for ( const [ text, videoId, provider ] of examples ) {
    it( `Finds the video when typing ${ text }`, async () => {
        const { emitted, errors, type, clear } = mountInput()

        await type( text )

        expect( errors ).toEqual( [] )
        expect( emitted.videoReference.at( -1 ) ).toBe( text )
        expect( emitted.videoId.at( -1 ) ).toBe( videoId )
        expect( emitted.provider.at( -1 ) ).toBe( provider )

        // Clearing the input keeps the last video
        clear()
        expect( emitted.videoReference.at( -1 ) ).toBe( text )
    } )
}

it( 'Saves a link once, after typing stops', async () => {
    savedReferences.length = 0

    await mountInput().type( 'https://vimeo.com/3586290781' )
    await new Promise( resolve => setTimeout( resolve, 1000 ) )

    expect( savedReferences ).toEqual( [ 'https://vimeo.com/3586290781' ] )
} )

it( 'Accepts links that have no video yet', async () => {
    const { emitted, errors, type } = mountInput()

    await type( 'https://www.youtube.com/c/example?a=%2F' )

    expect( errors ).toEqual( [] )
    expect( emitted.videoId ).toEqual( [] )
} )
