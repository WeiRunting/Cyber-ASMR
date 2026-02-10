// import path from "path"
// import react from "@vitejs/plugin-react"
// import { defineConfig } from "vite"


// // https://vite.dev/config/
// export default defineConfig({
//   base: './',
//   plugins: [react()], // 使用多行格式更清晰
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
// });
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})