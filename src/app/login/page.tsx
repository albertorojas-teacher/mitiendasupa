"use client";

// Importa estado de React y el tipo del evento enviado por el formulario.
import { useState, type FormEvent } from "react";
// Permite navegar entre rutas desde el navegador.
import { useRouter } from "next/navigation";
// Importa la función que crea el cliente de Supabase para el navegador.
import { createClient } from "@/lib/supabase/client";

// Define la página que contiene el inicio de sesión y el registro.
export default function LoginPage() {
  // Obtiene el objeto del router para navegar sin recargar toda la aplicación.
  const router = useRouter();
  // Estado controlado que guarda el texto escrito en el correo.
  const [email, setEmail] = useState("");
  // Estado controlado que guarda la contraseña escrita.
  const [password, setPassword] = useState("");
  // Cambia entre los modos inicio de sesión y creación de cuenta.
  const [mode, setMode] = useState<"login" | "signup">("login");
  // Guarda un mensaje de error visible o nulo si no hay error.
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  // Guarda un mensaje informativo, como revisar el correo después del registro.
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  // Indica si una operación de autenticación está en curso.
  const [loading, setLoading] = useState(false);

  // Procesa el envío del formulario de forma asincrónica.
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    // Evita que el navegador recargue la página al enviar el formulario.
    e.preventDefault();
    // Limpia mensajes anteriores antes de iniciar una operación nueva.
    setErrorMsg(null);
    setInfoMsg(null);
    // Deshabilita temporalmente el botón y muestra el estado de carga.
    setLoading(true);

    // Crea el cliente de Supabase configurado para el navegador.
    const supabase = createClient();

    // Si el modo activo es inicio de sesión, solicita autenticación.
    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      // Finaliza el estado de carga después de recibir la respuesta.
      setLoading(false);
      // Si Supabase devuelve un error, lo muestra y detiene la función.
      if (error) {
        setErrorMsg(error.message);
        return;
      }

      // Sustituye la ruta de login por productos para evitar volver atrás al login.
      router.replace("/products");
      // Actualiza el contenido del router después de cambiar la ruta.
      router.refresh();
    } else {
      // En modo registro, crea un usuario con correo y contraseña.
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      // Finaliza el estado de carga al terminar el registro.
      setLoading(false);
      // Si el registro falla, muestra el mensaje de Supabase.
      if (error) {
        setErrorMsg(error.message);
        return;
      }

      // Si Supabase ya creó una sesión, el usuario puede entrar directamente.
      if (data.session) {
        router.replace("/products");
        router.refresh();
      } else {
        // En otro caso, solicita al usuario confirmar el correo recibido.
        setInfoMsg(
          "Revisa tu correo para confirmar la cuenta y luego inicia sesión.",
        );
      }
    }
  }

  // Devuelve la interfaz visual del formulario.
  return (
    // Contenedor principal centrado verticalmente con ancho máximo.
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
      {/* El título cambia según el modo seleccionado. */}
      <h1 className="mb-2 text-2xl font-bold">
        {mode === "login" ? "Iniciar sesión" : "Crear cuenta"}
      </h1>
      {/* Texto explicativo visible bajo el título. */}
      <p className="mb-6 text-sm text-gray-600">
        Accede para consultar el catálogo de productos.
      </p>

      {/* Al enviar, React ejecuta la función handleSubmit. */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Agrupa la etiqueta y el campo de correo. */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Correo electrónico
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2 text-black"
          />
        </div>

        {/* Agrupa la etiqueta y el campo de contraseña. */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2 text-black"
          />
        </div>

        {/* Muestra el error únicamente cuando existe en el estado. */}
        {errorMsg && <p className="text-sm text-red-600">{errorMsg}</p>}
        {/* Muestra el mensaje informativo únicamente cuando existe. */}
        {infoMsg && <p className="text-sm text-green-700">{infoMsg}</p>}

        {/* Botón principal: envía el formulario y se deshabilita durante carga. */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {/* El texto cambia según el estado y el modo actual. */}
          {loading
            ? "Procesando..."
            : mode === "login"
              ? "Entrar"
              : "Registrarse"}
        </button>
      </form>

      {/* Botón secundario que alterna entre iniciar sesión y registrarse. */}
      <button
        type="button"
        onClick={() => setMode(mode === "login" ? "signup" : "login")}
        className="mt-4 text-left text-sm underline"
      >
        {mode === "login"
          ? "¿No tienes cuenta? Regístrate"
          : "¿Ya tienes cuenta? Inicia sesión"}
      </button>
    </main>
  );
}
