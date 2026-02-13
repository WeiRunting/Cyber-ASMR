// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// export default defineConfig({
//   plugins: [react()],
// })

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 添加静态资源处理
  assetsInclude: ['**/*.wav', '**/*.mp3', '**/*.ogg'],
  // 可选：配置公共基础路径
  base: './',
})