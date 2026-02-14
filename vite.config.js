import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // --- SUPER REGIÕES (Para Account Global) ---
      '/api-americas': { target: 'https://americas.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/api-americas/, '') },
      '/api-asia':     { target: 'https://asia.api.riotgames.com',     changeOrigin: true, rewrite: (path) => path.replace(/^\/api-asia/, '') },
      '/api-europe':   { target: 'https://europe.api.riotgames.com',   changeOrigin: true, rewrite: (path) => path.replace(/^\/api-europe/, '') },
      '/api-sea':      { target: 'https://sea.api.riotgames.com',      changeOrigin: true, rewrite: (path) => path.replace(/^\/api-sea/, '') },

      // --- SERVIDORES ESPECÍFICOS (Para Ícone/Level/Partidas) ---
      // Américas
      '/lol-br1': { target: 'https://br1.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-br1/, '') },
      '/lol-na1': { target: 'https://na1.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-na1/, '') },
      '/lol-la1': { target: 'https://la1.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-la1/, '') },
      '/lol-la2': { target: 'https://la2.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-la2/, '') },
      
      // Europa
      '/lol-euw1': { target: 'https://euw1.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-euw1/, '') },
      '/lol-eun1': { target: 'https://eun1.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-eun1/, '') },
      '/lol-tr1':  { target: 'https://tr1.api.riotgames.com',  changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-tr1/, '') },
      '/lol-ru':   { target: 'https://ru.api.riotgames.com',   changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-ru/, '') },

      // Ásia
      '/lol-kr':  { target: 'https://kr.api.riotgames.com',  changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-kr/, '') },
      '/lol-jp1': { target: 'https://jp1.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-jp1/, '') },

      // SEA & Oceania
      '/lol-oc1': { target: 'https://oc1.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-oc1/, '') },
      '/lol-ph2': { target: 'https://ph2.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-ph2/, '') },
      '/lol-sg2': { target: 'https://sg2.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-sg2/, '') },
      '/lol-th2': { target: 'https://th2.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-th2/, '') },
      '/lol-tw2': { target: 'https://tw2.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-tw2/, '') },
      '/lol-vn2': { target: 'https://vn2.api.riotgames.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/lol-vn2/, '') },
    }
  }
})