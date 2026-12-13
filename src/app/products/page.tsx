// Importa la función que redirige solicitudes desde el servidor.
import { redirect } from "next/navigation";
// Crea un cliente de Supabase que puede leer las cookies del servidor.
import { createClient } from "@/lib/supabase/server";
// Importa el tipo TypeScript que describe la estructura de un producto.
import type { Product } from "@/types/product";
// Importa la acción de servidor que permite cerrar sesión.
import { signOut } from "./actions";

// Convierte una cantidad expresada en céntimos a texto con formato europeo.
function formatPrice(cents: number): string {
  // Configura el formateador en español y con moneda de euros.
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    // Divide entre cien porque los datos se almacenan como céntimos.
  }).format(cents / 100);
}

// Página de servidor que consulta y muestra los productos autenticados.
export default async function ProductsPage() {
  // Espera la creación del cliente y su configuración con las cookies.
  const supabase = await createClient();

  // Solicita a Supabase el usuario asociado con la sesión actual.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Protege adicionalmente la página si no existe un usuario autenticado.
  if (!user) {
    // Navega al formulario de inicio de sesión.
    redirect("/login");
  }

  // Consulta la tabla products y selecciona solo las columnas necesarias.
  const { data, error } = await supabase
    .from("products")
    .select("id, name, description, price_cents, stock, created_at")
    // Ordena los resultados para mostrar primero los productos más recientes.
    .order("created_at", { ascending: false });

  // Usa un arreglo vacío si la consulta no devuelve datos.
  const products: Product[] = data ?? [];

  // Devuelve la interfaz del catálogo.
  return (
    // Contenedor principal centrado con ancho máximo y separación superior.
    <main className="mx-auto max-w-4xl px-6 py-10">
      {/* Cabecera que separa el título y el botón de cierre de sesión. */}
      <header className="mb-8 flex items-center justify-between border-b pb-4">
        <div>
          {/* Título de la vista. */}
          <h1 className="text-2xl font-bold">Productos</h1>
          {/* Muestra el correo obtenido de la sesión autenticada. */}
          <p className="text-sm text-gray-600">Sesión activa: {user.email}</p>
        </div>

        {/* Conecta el formulario con la acción de servidor signOut. */}
        <form action={signOut}>
          <button
            type="submit"
            className="rounded border px-4 py-2 text-sm font-medium hover:bg-gray-100"
          >
            Cerrar sesión
          </button>
        </form>
      </header>

      {/* Si existe un error de consulta, muestra su mensaje. */}
      {error ? (
        <p className="text-red-600">
          Error al cargar productos: {error.message}
        </p>
      ) : // Si no hay error pero el arreglo está vacío, informa al usuario.
      products.length === 0 ? (
        <p className="text-gray-600">No hay productos disponibles.</p>
      ) : (
        // Crea una cuadrícula adaptable según el tamaño de pantalla.
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Recorre cada producto y genera una tarjeta con su información. */}
          {products.map((product) => (
            // key ayuda a React a identificar cada elemento de la lista.
            <li key={product.id} className="rounded-lg border p-4">
              {/* Nombre del producto. */}
              <h2 className="font-semibold">{product.name}</h2>
              {/* Solo muestra la descripción si contiene texto. */}
              {product.description && (
                <p className="mt-1 text-sm text-gray-600">
                  {product.description}
                </p>
              )}
              {/* Muestra precio y stock en extremos opuestos de la tarjeta. */}
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="font-bold">
                  {formatPrice(product.price_cents)}
                </span>
                <span className="text-gray-500">Stock: {product.stock}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
