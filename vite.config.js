import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // 讀取靜態資源的基本路徑
  base:`/hex-w2-mission/`
})
