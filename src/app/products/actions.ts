"use server";

// Permite redirigir desde una acción ejecutada en el servidor.
import { redirect } from "next/navigation";
// Crea el cliente de Supabase que tendrá acceso a las cookies del servidor.
import { createClient } from "@/lib/supabase/server";

// Exporta una acción que puede invocarse desde un formulario.
export async function signOut() {
  // Espera a obtener el cliente autenticado del servidor.
  const supabase = await createClient();
  // Solicita a Supabase que elimine la sesión actual.
  await supabase.auth.signOut();
  // Redirige al usuario a la página de inicio de sesión.
  redirect("/login");
}
