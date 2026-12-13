// Importa el creador de clientes Supabase diseñado para el navegador.
import { createBrowserClient } from "@supabase/ssr";

// Crea una nueva instancia que puede iniciar sesión y registrarse en el cliente.
export function createClient() {
  // Usa variables públicas disponibles tanto en construcción como en ejecución.
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
