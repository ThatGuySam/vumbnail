<script>
import debounce from 'just-debounce'

import { parseVideoUrl } from '../../helpers/parse-video-url'
import {
    getProviderAndIdFromFilename,
    isSupportedVideoUrl,
    isValidId,
} from '../../helpers/url'

let videoReferences

async function getVideoReferences() {
    if (!videoReferences)
        videoReferences = await import('../../helpers/video-references.js')

    return videoReferences
}

// Wait for a pause, so half-typed links aren't saved
const saveReferenceSoon = debounce(async (videoReference) => {
    const { saveReference } = await getVideoReferences()

    await saveReference(videoReference)
}, 750)

export default {
    props: {
        autofocus: {
            type: Boolean,
            default: false,
        },
        videoReference: {
            type: String,
            default: '',
        },
    },
    emits: [
        'update:videoReference',
        'update:videoId',
        'update:showInputError',
        'update:provider',
    ],
    data() {
        return {
            // videoReference: '',
        }
    },
    computed: {
        hasReference() {
            return this.videoReference.trim().length > 0
        },
        hasSupportedReference() {
            // Are the first 8 characters alphanumeric?
            // If not, it's probably a URL.
            if (isValidId(this.videoReference))
                return true

            return isSupportedVideoUrl(this.videoReference)
        },
        showInputError() {
            return this.hasReference && !this.hasSupportedReference
        },
        videoId() {
            if (!this.hasReference)
                return ''

            if (!this.hasSupportedReference)
                return ''

            // If the string is a valid ID on it's own, use it.
            if (isValidId(this.videoReference))
                return this.videoReference

            const urlDetails = parseVideoUrl(this.videoReference)

            return urlDetails.id
        },

        provider() {
            if (this.videoId.length === 0)
                return ''

            // A YouTube ID has no clear provider until all 11 characters are typed
            try {
                return getProviderAndIdFromFilename(`${this.videoId}.jpg`).provider
            }
            catch {
                return ''
            }
        },

    },

    mounted() {
        getVideoReferences()
            .then(async ({ getLatestReference }) => {
                const latestReference = await getLatestReference()

                // If reference is falsy
                // then stop
                if (!latestReference)
                    return

                // Paste the latest reference into the input.
                this.$refs.input.value = latestReference

                this.emitNonEmptyReference(latestReference)
            })
    },

    methods: {
        emitNonEmptyReference(videoReference) {
            // Keep the last video on the page while the input is empty
            if (videoReference.trim().length === 0)
                return

            this.$emit('update:videoReference', videoReference)
        },
    },

    watch: {
        showInputError: debounce(function (newVal) {
            this.showInputError = newVal

            // Emit the error value.
            this.$emit('update:showInputError', newVal)
        }, 750),

        videoId(newId) {
            this.$emit('update:videoId', newId)

            if (newId.length !== 0 && isSupportedVideoUrl(this.videoReference))
                saveReferenceSoon(this.videoReference)
        },

        provider(newProvider) {
            this.$emit('update:provider', newProvider)
        },
    },

}
</script>

<template>
    <div class="input-container relative flex justify-center">
        <input
            ref="input"
            :modelValue="videoReference"
            @update:modelValue="videoReference = $event"
            class="border rounded-lg bg-transparent w-full max-w-xl text-2xl py-4 px-8"
            placeholder="Paste a video url or id..."

            :autofocus="autofocus"

            @input="emitNonEmptyReference($event.target.value)"
        >
        <!-- Thumbnail Preview -->
    </div>
</template>
