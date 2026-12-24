import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        svelte(),
        tailwindcss()
    ],

    // Relative paths in the build output. This is what makes one build work in
    // both shells: GitHub Pages serves the game from /Layer8Problem/, while
    // Electron loads it from file://. An absolute base would break one or the
    // other.
    base: './',

    build: {
        // docs/ instead of dist/, because GitHub Pages serves straight from
        // main:/docs ("Deploy from a branch"). The build is committed along
        // with the source, which saves having a deploy workflow at all.
        outDir: 'docs',
        emptyOutDir: true,

        // Bundled output goes to docs/build/, not the default docs/assets/.
        // public/assets/ is copied verbatim into docs/assets/, so the default
        // would mix generated bundles and static files in one directory —
        // and a public file could in principle shadow a generated one.
        assetsDir: 'build',

        // The game data is roughly 1.2 MB of prose split across eight pools that
        // load on demand. Vite warns about chunk size by default; that warning
        // is noise here because the split is deliberate. The largest one is the
        // stage's own code (803 kB with the week's film, 262 zipped), fetched
        // once the page stands and only in the pixel look.
        chunkSizeWarningLimit: 900,

        // The stage's scripts (stage/src/staging/acts-*.js) grow with every
        // pool. Each one gets a file of its own: the stage's chunk stays the
        // size of its code, and a rewritten scene costs the player one pool.
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [{ debugName: 'staging', name: id => /staging\/(acts-[\w-]+)\.js$/.exec(id)?.[1], test: /stage\/src\/staging\/acts-/ }]
                }
            }
        }
    },

    server: {
        port: 8080,
        open: false
    },

    // vite preview serves dist/ by default, so with outDir: 'docs' it answered
    // every request with a 404. It has to be pointed at the same directory the
    // build writes to.
    preview: {
        port: 4173,
        open: false
    }
});
