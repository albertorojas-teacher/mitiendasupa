// Importa el cliente SSR de Supabase para verificar la sesión en cada solicitud.
import { createServerClient } from "@supabase/ssr";
// Importa las clases y tipos que Next.js usa para crear respuestas y leer solicitudes.
import { NextResponse, type NextRequest } from "next/server";

// Ejecuta lógica de autenticación antes de procesar ciertas rutas.
export async function middleware(request: NextRequest) {
  // Inicia una respuesta que continuará normalmente hacia la ruta solicitada.
  let response = NextResponse.next({ request });

  // Crea un cliente Supabase conectado con las cookies de la solicitud entrante.
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      // Conecta el manejo de cookies de Supabase con Next.js.
      cookies: {
        // Lee todas las cookies incluidas en la solicitud.
        getAll() {
          return request.cookies.getAll();
        },
        // Actualiza las cookies cuando Supabase renueva o modifica la sesión.
        setAll(cookiesToSet) {
          // Copia cada cookie nueva dentro de la solicitud.
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          // Reconstruye la respuesta para incluir los cambios de solicitud.
          response = NextResponse.next({ request });
          // También copia cada cookie a la respuesta enviada al navegador.
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Obtiene el usuario autenticado a partir de la sesión actual.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Extrae solo la ruta solicitada, sin dominio ni parámetros.
  const pathname = request.nextUrl.pathname;

  // Si no hay usuario y la ruta pertenece al catálogo de productos.
  if (!user && pathname.startsWith("/products")) {
    // Clona la URL actual para conservar dominio y parámetros.
    const loginUrl = request.nextUrl.clone();
    // Reemplaza la ruta por la página de inicio de sesión.
    loginUrl.pathname = "/login";
    // Devuelve una respuesta de redirección al navegador.
    return NextResponse.redirect(loginUrl);
  }

  // Si ya existe una sesión y el usuario intenta abrir el login.
  if (user && pathname === "/login") {
    // Clona la URL para mantener el mismo origen.
    const productsUrl = request.nextUrl.clone();
    // Cambia el destino a la página protegida de productos.
    productsUrl.pathname = "/products";
    // Redirige directamente al catálogo.
    return NextResponse.redirect(productsUrl);
  }

  // Permite continuar hacia la ruta original si no se necesita redirigir.
  return response;
}

// Configura qué solicitudes activarán el middleware.
export const config = {
  // Omite archivos estáticos de Next.js y recursos comunes de imágenes.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
