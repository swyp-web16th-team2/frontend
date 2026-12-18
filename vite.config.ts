import { copyLibFiles } from "@qwik.dev/partytown/utils"
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    {
      name: "copy-partytown",
      async writeBundle({ dir }) {
        if (dir) await copyLibFiles(path.resolve(dir, "~partytown"), { debugDir: false })
      },
    },
  ],

  preview : {
    allowedHosts : ["moit.seoul.kr"]
  },

  resolve : {
    alias : {
      "@" : path.resolve(import.meta.dirname, "src")
    }
  },
  
  server : {
    proxy : {
      // "/api" : {
      //   target : "*",
      //   changeOrigin : true     
      // }
    }
  }
})
