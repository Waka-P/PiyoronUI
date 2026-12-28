// カタログのビルドと開発用サーバーの設定
// 部品は npm の版ではなく、同じリポジトリの web/ をそのまま読む(いつも最新の見た目で並ぶ)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

const web = resolve(import.meta.dirname, '../web');

export default defineConfig({
  plugins: [react()],
  resolve: {
    // 使う側と同じ書き方(piyoron-ui/react など)で web/ を指す。長い名前から先に並べる
    alias: [
      { find: /^piyoron-ui\/react$/, replacement: resolve(web, 'src/react/index.js') },
      { find: /^piyoron-ui\/tokens\.css$/, replacement: resolve(web, 'tokens.css') },
      { find: /^piyoron-ui\/piyoron\.css$/, replacement: resolve(web, 'piyoron.css') },
      { find: /^piyoron-ui$/, replacement: resolve(web, 'src/index.js') },
    ],
    // web/ の中から読む React と Radix も、カタログの node_modules のものにそろえる
    dedupe: ['react', 'react-dom', '@radix-ui/react-tabs', '@radix-ui/react-toggle-group'],
  },
  server: {
    fs: { allow: ['..'] },
  },
});
