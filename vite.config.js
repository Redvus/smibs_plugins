import { defineConfig } from 'vite';
// import { InjectCssToJsPlugin } from 'vite-plugin-inject-css-to-js';
import { fileURLToPath } from "node:url";

const excludeTheseFiles = ["/main.css"];
const filePathsToExclude = excludeTheseFiles.map((src) => {
    return fileURLToPath(new URL(src, import.meta.url));
});

export default defineConfig({
    root: 'src/',
    publicDir: '../static/',
    base: './',
    server:
        {
            port: 5175,
            host: true, // Open to local network and display URL
            // open: !('SANDBOX_URL' in process.env || 'CODESANDBOX_HOST' in process.env) // Open if it's not a CodeSandbox
        },
    build: {
        // sourcemap: true, // Add sourcemap
        outDir: '../dist/', // Output in the dist/ folder
        // emptyOutDir: true, // Empty the folder first
        // plugins: [
        //     InjectCssToJsPlugin({
        //         // beforeInjectCss: cssCode => {
        //         //     return JSON.stringify(cssCode)
        //         //         .replace(/\/static\/images/g, '${window.cdnDomain}/static/images')
        //         //         .replace(/^"|"$/g, '`');
        //         // },
        //     }),
        // ],
        rollupOptions: {
            output: {
                // chunkFileNames: 'assets/js/[name]-[hash].js',
                // entryFileNames: 'assets/js/[name]-[hash].js',
                chunkFileNames: 'app-min.js',
                entryFileNames: 'app-min.js',

                assetFileNames: ({names}) => {
                    if (/\.(gif|jpg|jpe?g|png|svg)$/.test(names ?? '')){
                        return 'images/[name][extname]';
                    }

                    if (/\.css$/.test(names ?? '')) {
                        return 'app.css';
                    }

                    // if (/\.(woff|woff2)$/.test(name ?? '')) {
                    //     return 'webfonts/[name]/[name][extname]';
                    // }

                    // default value
                    // ref: https://rollupjs.org/guide/en/#outputassetfilenames
                    return '[name]-[hash][extname]';
                },
            },
            // external: [
            //     /main\.css/
            // ]
        }
    },
    css: {
        devSourcemap: true
        // sourcemap: true
        // preprocessorOptions: {
        //     scss: {
        //         additionalData: `
        //             @import "./src/scss/_color.scss";
        //             @import "./src/scss/_layout.scss";
        //             @import "./src/scss/_layout.scss";
        //         `
        //     }
        // }
    }
});