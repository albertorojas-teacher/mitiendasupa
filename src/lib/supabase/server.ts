// Importa el creador de clientes Supabase diseñado para SSR.
import { createServerClient } from "@supabase/ssr";
// Permite acceder a las cookies dentro de componentes y acciones del servidor.
import { cookies } from "next/headers";

// Crea y devuelve un cliente Supabase con acceso a la sesión almacenada.
export async function createClient() {
  // Espera a obtener el almacén de cookies asociado con la solicitud.
  const cookieStore = await cookies();

  // Configura Supabase usando las variables públicas y las cookies actuales.
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      // Traduce las operaciones de cookies hacia la API de Next.js.
      cookies: {
        // Devuelve todas las cookies disponibles para que SSR lea la sesión.
        getAll() {
          return cookieStore.getAll();
        },
        // Recibe cookies nuevas o actualizadas desde Supabase.
        setAll(cookiesToSet) {
          try {
            // Guarda cada nombre, valor y opción en el almacén de Next.js.
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // En Server Components las cookies las refresca el middleware.
          }
        },
      },
    },
  );
}
