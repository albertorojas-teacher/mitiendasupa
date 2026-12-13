// Define el contrato TypeScript de un registro de la tabla products.
export interface Product {
  // Identificador único del producto como texto UUID.
  id: string;
  // Nombre visible del producto.
  name: string;
  // Descripción opcional: puede contener texto o tener valor nulo.
  description: string | null;
  // Precio almacenado en céntimos como número entero.
  price_cents: number;
  // Cantidad disponible en inventario.
  stock: number;
  // Fecha de creación entregada por Supabase como texto ISO.
  created_at: string;
}
