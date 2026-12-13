import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/types/product';
import { signOut } from './actions';

function formatPrice(cents: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
  }).format(cents / 100);
}

export default async function ProductsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data, error } = await supabase
    .from('products')
    .select('id, name, description, price_cents, stock, created_at')
    .order('created_at', { ascending: false });

  const products: Product[] = data ?? [];

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <header className="mb-8 flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold">Productos</h1>
          <p className="text-sm text-gray-600">Sesión activa: {user.email}</p>
        </div>

        <form action={signOut}>
          <button
            type="submit"
            className="rounded border px-4 py-2 text-sm font-medium hover:bg-gray-100"
          >
            Cerrar sesión
          </button>
        </form>
      </header>

      {error ? (
        <p className="text-red-600">Error al cargar productos: {error.message}</p>
      ) : products.length === 0 ? (
        <p className="text-gray-600">No hay productos disponibles.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id} className="rounded-lg border p-4">
              <h2 className="font-semibold">{product.name}</h2>
              {product.description && (
                <p className="mt-1 text-sm text-gray-600">{product.description}</p>
              )}
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="font-bold">{formatPrice(product.price_cents)}</span>
                <span className="text-gray-500">Stock: {product.stock}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
