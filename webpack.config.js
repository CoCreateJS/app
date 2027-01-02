import path from "path";
import { fileURLToPath } from "url";
import webpack from "webpack";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import { EsbuildPlugin } from "esbuild-loader";

// Reconstruct __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getUtilsChunkName(module) {
    const resource = module.nameForCondition?.() || module.resource || "";
    const normalizedResource = resource.replace(/\\/g, "/");
    const match = normalizedResource.match(
        /\/modules\/utils\/src\/modules\/(.+?)\.js$/
    );

    if (!match) {
        return "utils-shared";
    }

    const modulePath = match[1];
    if (modulePath === "ast/index" || modulePath === "ast/operators") {
        return "utils-ast";
    }

    const readableName = modulePath
        .replace(/\/index$/, "")
        .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .replace(/[\/_]+/g, "-")
        .toLowerCase();

    return `utils-${readableName}`;
}

function getEditorChunkName(module) {
    const resource = module.nameForCondition?.() || module.resource || "";
    const normalizedResource = resource.replace(/\\/g, "/");
    const match = normalizedResource.match(
        /\/modules\/editor\/src\/editors\/(.+?)\.js$/
    );

    if (!match) {
        return "editor-shared";
    }

    const readableName = match[1]
        .replace(/\/index$/, "")
        .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .replace(/[\/_]+/g, "-")
        .toLowerCase();

    if (readableName === "utilities-config") {
        return "editor-syntax";
    }

    return `editor-${readableName}`;
}

function getChunkFilename({ chunk }) {
    const explicitName = chunk.name && !/^\d+$/.test(String(chunk.name)) ? chunk.name : undefined;
    const moduleNames = explicitName ? [] : [...(chunk.modulesIterable || [])]
        .map(module => {
            const resource = (module.nameForCondition?.() || module.resource || module.identifier?.() || "")
                .replace(/\\/g, "/")
                .split("?")[0];
            const workspaceMatch = resource.match(/\/modules\/([^/]+)\/src\/(.+)$/);
            if (workspaceMatch) {
                return `${workspaceMatch[1]}-${workspaceMatch[2].replace(/\.[^.]+$/, "")}`;
            }

            const packageMatch = resource.match(/\/node_modules\/(?:@([^/]+)\/)?([^/]+)\/(.+)$/);
            if (packageMatch) {
                const packageName = packageMatch[1]
                    ? `${packageMatch[1]}-${packageMatch[2]}`
                    : packageMatch[2];
                return `${packageName}-${packageMatch[3].replace(/\.[^.]+$/, "")}`;
            }

            return path.basename(resource).replace(/\.[^.]+$/, "");
        })
        .filter(Boolean);
    const readableModules = [...new Set(moduleNames)].sort();
    let inferredName = readableModules.slice(0, 3).join("-") || "shared-chunk";
    if (/^\d+$/.test(inferredName)) inferredName = `shared-module-${inferredName}`;

    if (readableModules.length > 3) {
        let hash = 2166136261;
        for (const character of readableModules.join("|").slice(0, 4096)) {
            hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
        }
        inferredName += `-${(hash >>> 0).toString(36)}`;
    }

    const name = String(explicitName ?? inferredName)
        .replace(/^modules_/, "")
        .replace(/_src_(?:editors|modules)_/g, "-")
        .replace(/_src_/g, "-")
        .replace(/_node_modules_ws_browser_js$/, "-ws-browser")
        .replace(/_js$/, "")
        .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .replace(/[_/]+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "")
        .toLowerCase();

    return `${name}.js`;
}

import CoCreateConfig from "./CoCreate.config.js";
import cocreateWebpack from "@cocreate/webpack";
const { ModuleGenerator, FileUploader, UnicodeLoader } = cocreateWebpack;

const workspaceAliases = Object.values(CoCreateConfig.modules || {}).reduce(
    (aliases, moduleConfig) => {
        if (moduleConfig.import && moduleConfig.path) {
            aliases[`${moduleConfig.import}$`] = path.resolve(
                __dirname,
                moduleConfig.path
            );
            if (moduleConfig.import === "@cocreate/service-worker/register") {
                aliases[`${moduleConfig.import}$`] = path.resolve(
                    __dirname,
                    moduleConfig.path,
                    "src/index.js"
                );
            }
        }
        return aliases;
    },
    {}
);

export default async (env, argv) => {
    const isProduction = argv.mode === "production";
    
    const config = {
        entry: {
            CoCreate: "./src/index.js"
        },

        output: {
            path: path.resolve(__dirname, "./src/dist"),
            filename: isProduction ? "[name].js" : "[name].js",
            chunkFilename: getChunkFilename,
            library: "CoCreate", // Global namespace in the browser
            clean: true
        },

        // Explicitly target client/browser environment
        target: "web", 

        experiments: {
            asyncWebAssembly: true,
            topLevelAwait: true
        },

        resolve: {
            // Prioritize browser fields/conditions when resolving package exports
            conditionNames: ["browser", "import", "require"],

            alias: {
                // Resolve every configured CoCreate dependency to one workspace module
                ...workspaceAliases,
                // Force @cocreate/utils to resolve directly to the browser entry point
                "@cocreate/utils$": path.resolve(__dirname, "../modules/utils/src/browser.js"),
                "@cocreate/utils/browser$": path.resolve(__dirname, "../modules/utils/src/browser.js")
            },

            fallback: {
                // Completely exclude server-only node core modules from the client bundle
                "child_process": false,
                "fs": false,
                "module": false,
                "os": false,
                "path": false,
                "readline": false,
                "url": false,
                "util": false,
                "stream": false,
                "crypto": false,
                "http": false,
                "https": false,
                "zlib": false,
                "assert": false,
                "buffer": false
            }
        },
        
        plugins: [
            new ModuleGenerator(CoCreateConfig),
            new FileUploader(env, argv),
            
            // Bypass compile-time evaluation and prevent compiling of 'node:*' schemes
            new webpack.IgnorePlugin({
                resourceRegExp: /^node:/
            }),
            
            // Redirect any dynamic import of "CoCreate.config.js" straight to root
            new webpack.NormalModuleReplacementPlugin(
                /CoCreate\.config\.js$/,
                function (resource) {
                    resource.request = path.resolve(__dirname, "./CoCreate.config.js");
                }
            ),

            new MiniCssExtractPlugin({
                filename: isProduction ? "[name].css" : "[name].css",
            })
        ],

        mode: isProduction ? "production" : "development",
        devtool: isProduction ? false : "eval-source-map",

        module: {
            rules: [
                {
                    test: /\.js$/,
                    exclude: (modulePath) => {
                        if (/ffmpeg/.test(modulePath)) {
                            return true;
                        }
                        // Do not exclude @cocreate modules inside node_modules
                        if (/node_modules/.test(modulePath) && !/@cocreate/.test(modulePath)) {
                            return true;
                        }
                        return false;
                    },
                    use: [
                        {
                            loader: "esbuild-loader",
                            options: {
                                target: "es2017",
                                supported: {
                                    "import-meta": true,
                                    "top-level-await": true
                                }
                            }
                        },
                        {
                            // Positioned last in array to execute FIRST on raw files
                            loader: path.resolve(
                                __dirname,
                                "node_modules/@cocreate/webpack/src/replace-unicode.js"
                            )
                        }
                    ]
                },
                {
                    test: /\.css$/i,
                    use: [MiniCssExtractPlugin.loader, "css-loader"]
                },
                {
                    test: /\.(woff(2)?|ttf|eot|svg)(\?v=\d+\.\d+\.\d+)?$/,
                    type: "asset/resource",
                    generator: {
                        filename: "fonts/[name][ext][query]"
                    }
                }
            ]
        },

        optimization: {
            minimize: isProduction,
            minimizer: [
                new EsbuildPlugin({
                    target: "es2017",
                    minify: true,
                    css: true,
                    charset: "utf8" // Prevents esbuild from stripping/mangling unicode escapes
                })
            ],

            splitChunks: {
                chunks: "all",
                minSize: 1,
                minChunks: 1,
                maxAsyncRequests: 30,
                maxInitialRequests: 30,
                enforceSizeThreshold: 50000,
                cacheGroups: {
                    defaultVendors: false,
                    utils: {
                        test: /[\\/]modules[\\/]utils[\\/]src[\\/]modules[\\/]/,
                        name: getUtilsChunkName,
                        chunks: "async",
                        enforce: true,
                        priority: 30,
                        reuseExistingChunk: true
                    },
                    editor: {
                        test: /[\\/]modules[\\/]editor[\\/]src[\\/]editors[\\/]/,
                        name: getEditorChunkName,
                        chunks: "all",
                        enforce: true,
                        priority: 30,
                        reuseExistingChunk: true
                    },
                    editorCore: {
                        test: /[\\/]modules[\\/]editor[\\/]src[\\/](events|selection|textChange)\.js$/,
                        name: "editor-core",
                        chunks: "all",
                        enforce: true,
                        priority: 31,
                        reuseExistingChunk: true
                    },
                    positionEvents: {
                        test: /[\\/]modules[\\/]position[\\/]src[\\/]helpers[\\/]events\.js$/,
                        name: "position-events",
                        chunks: "all",
                        enforce: true,
                        priority: 31,
                        reuseExistingChunk: true
                    },
                    usersSessionCookie: {
                        test: /[\\/]modules[\\/]users[\\/]src[\\/]client[\\/]sessionCookie\.js$/,
                        name: "users-session-cookie",
                        chunks: "all",
                        enforce: true,
                        priority: 31,
                        reuseExistingChunk: true
                    },
                    speechRecognition: {
                        test: /[\\/]modules[\\/]speech-recognition[\\/]src[\\/]/,
                        name: "speech-recognition",
                        chunks: "all",
                        enforce: true,
                        priority: 30,
                        reuseExistingChunk: true
                    },
                    speechSynthesis: {
                        test: /[\\/]modules[\\/]speech-synthesis[\\/]src[\\/]/,
                        name: "speech-synthesis",
                        chunks: "all",
                        enforce: true,
                        priority: 30,
                        reuseExistingChunk: true
                    },
                    ws: {
                        test: /[\\/]modules[\\/]socket[\\/]node_modules[\\/]ws[\\/]browser\.js$/,
                        name: "socket-ws-browser",
                        chunks: "all",
                        enforce: true,
                        priority: 30,
                        reuseExistingChunk: true
                    }
                }
            }
        },
        
        performance: {
            hints: isProduction ? "warning" : false,
            maxEntrypointSize: 512000,
            maxAssetSize: 512000
        }
    };

    return config;
};
