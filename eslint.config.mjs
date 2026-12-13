// Importa las funciones que construyen y completan la configuración de ESLint.
import { defineConfig, globalIgnores } from "eslint/config";
// Carga las reglas recomendadas de calidad y accesibilidad web de Next.js.
import nextVitals from "eslint-config-next/core-web-vitals";
// Carga las reglas adicionales para comprobar código TypeScript.
import nextTs from "eslint-config-next/typescript";

// Construye la configuración combinando reglas, TypeScript e exclusiones.
const eslintConfig = defineConfig([
  // Incluye todas las reglas de Next.js relacionadas con Core Web Vitals.
  ...nextVitals,
  // Incluye todas las reglas recomendadas para proyectos TypeScript.
  ...nextTs,
  // Reemplaza el conjunto predeterminado de archivos ignorados.
  globalIgnores([
    // Omite la carpeta generada que contiene compilaciones de desarrollo.
    ".next/**",
    // Omite archivos exportados estáticos.
    "out/**",
    // Omite carpetas de salida de compilaciones personalizadas.
    "build/**",
    // Omite el archivo de declaraciones generado automáticamente por Next.js.
    "next-env.d.ts",
  ]),
]);

// Exporta la configuración completa para que ESLint la ejecute.
export default eslintConfig;
