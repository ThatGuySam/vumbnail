/// <reference types="vitest" />

import { getViteConfig } from 'astro/config'
import tsconfigPaths from 'vite-tsconfig-paths'

// Astro's config lets tests import Vue components
export default getViteConfig( {
    plugins: [ tsconfigPaths() ],
} )
