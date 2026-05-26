"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {

  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleLogin = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    setLoading(true);

    try {

      const res = await fetch(
        "http://localhost:3001/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (!res.ok) {

        alert(data.message);

        setLoading(false);

        return;

      }

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      router.push("/");

    } catch (error) {

      console.log(error);

      alert("Error en servidor");

    }

    setLoading(false);

  };

  return (

    <main className="min-h-screen bg-black flex items-center justify-center px-5">

      <div
        className="
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          p-10
          w-full
          max-w-md
          shadow-2xl
        "
      >

        {/* LOGO */}
        <div className="text-center mb-10">

          <h1 className="text-5xl font-bold text-green-400">
            GymTime
          </h1>

          <p className="text-zinc-400 mt-3">
            Sistema inteligente para gimnasios
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <input
            type="email"
            placeholder="Correo electrónico"
            required
            className="
              w-full
              p-4
              rounded-2xl
              bg-zinc-800
              text-white
              outline-none
              border
              border-zinc-700
              focus:border-green-500
            "
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Contraseña"
            required
            className="
              w-full
              p-4
              rounded-2xl
              bg-zinc-800
              text-white
              outline-none
              border
              border-zinc-700
              focus:border-green-500
            "
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          <button
            disabled={loading}
            className="
              w-full
              bg-green-500
              text-black
              p-4
              rounded-2xl
              font-bold
              hover:scale-105
              transition
            "
          >

            {
              loading
                ? "Ingresando..."
                : "Ingresar"
            }

          </button>

        </form>

        {/* FOOTER */}
        <div className="mt-8 text-center">

          <p className="text-zinc-400">

            ¿No tienes cuenta?

            <Link
              href="/register"
              className="text-green-400 ml-2 font-bold"
            >
              Registrarse
            </Link>

          </p>

        </div>

      </div>

    </main>

  );

}