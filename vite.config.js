import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { readFileSync } from 'fs'

// package.jsonからバージョン情報を読み取り
const packageJson = JSON.parse(readFileSync('./package.json', 'utf-8'))

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    define: {
      // package.jsonのバージョンを環境変数として公開
      'import.meta.env.VITE_APP_VERSION': JSON.stringify(packageJson.version)
    },
    server: {
      port: 8080,
      open: true
    },
    build: {
      outDir: 'dist',
      assetsDir: 'static',
      target: 'es2015', // または 'esnext'
      sourcemap: mode === 'development', // 開発時のみソースマップを生成
      minify: mode === 'production' ? 'oxc' : false, // 本番時のみminify
      rolldownOptions: {
        output: {
          // 本番環境でのファイル名パターン
          codeSplitting: mode === 'production' ? {
            groups: [
              // bootstrapより優先し、Vue本体がbootstrap側に含まれないようにする
              { name: 'vendor', test: /node_modules[\\/](@vue|vue|vue-router)[\\/]/, priority: 2 },
              { name: 'bootstrap', test: /node_modules[\\/](bootstrap|bootstrap-vue-next)[\\/]/, priority: 1 }
            ]
          } : undefined
        }
      }
    },
    // サブディレクトリにデプロイする場合（例: https://example.com/mytoolkit/）
    // base: mode === 'production' ? '/mytoolkit/' : '/'
    base: './'
  }
})
