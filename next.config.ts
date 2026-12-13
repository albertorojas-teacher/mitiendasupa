// Importa el tipo NextConfig para comprobar la configuración al escribirla.
import type { NextConfig } from "next";

// Contenedor tipado con las opciones específicas de este proyecto Next.js.
const nextConfig: NextConfig = {
  // Placeholders iniciales fueron reemplazados por opciones reales del proyecto.
  /* config options here */
  // Permite a Next.js conservar componentes en caché cuando corresponda.
  cacheComponents: true,
  // Precarga solo las partes necesarias al navegar entre rutas.
  partialPrefetching: true,
  // Configura el compilador rápido Turbopack.
  turbopack: {
    // Define reglas de transformación para tipos de archivos concretos.
    rules: {
      // Aplica la regla a archivos CSS.
      "*.css": {
        // Usa el adaptador de Tailwind dentro de la compilación Turbopack.
        loaders: ["@tailwindcss/turbopack"],
        // Mantiene el resultado como archivo CSS procesado.
        as: "*.css",
      },
    },
  },
};

// Exporta la configuración para que Next.js la utilice al arrancar y construir.
export default nextConfig;
