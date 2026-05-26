"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaDumbbell,
} from "react-icons/fa";

export default function Register() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    password: "",
  });

  const handleRegister = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    setLoading(true);

    try {

      const res = await fetch(
        "http://localhost:3001/auth/register",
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

      alert("Usuario registrado correctamente");

      router.push("/login");

    } catch (error) {

      console.log(error);

      alert("Error del servidor");

    }

    setLoading(false);

  };

  return (

    <main
      className="
        min-h-screen
        bg-black
        flex
        items-center
        justify-center
        px-5
      "
    >

      {/* CARD */}
      <div
        className="
          w-full
          max-w-md
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          p-10
          shadow-2xl
        "
      >

        {/* LOGO */}
        <div className="text-center mb-10">

          <div
            className="
              w-24
              h-24
              mx-auto
              rounded-full
              bg-green-500
              flex
              items-center
              justify-center
              mb-5
            "
          >

            <FaDumbbell className="text-5xl text-black" />

          </div>

          <h1 className="text-5xl font-bold text-green-400">
            GymTime
          </h1>

          <p className="text-zinc-400 mt-3">
            Crear nueva cuenta
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleRegister}
          className="space-y-5"
        >

          {/* NOMBRE */}
          <div className="relative">

            <FaUser
              className="
                absolute
                left-4
                top-5
                text-zinc-500
              "
            />

            <input
              type="text"
              placeholder="Nombre completo"
              required
              className="
                w-full
                pl-12
                pr-4
                py-4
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
                  nombre: e.target.value,
                })
              }
            />

          </div>

          {/* EMAIL */}
          <div className="relative">

            <FaEnvelope
              className="
                absolute
                left-4
                top-5
                text-zinc-500
              "
            />

            <input
              type="email"
              placeholder="Correo electrónico"
              required
              className="
                w-full
                pl-12
                pr-4
                py-4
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

          </div>

          {/* TELEFONO */}
          <div className="relative">

            <FaPhone
              className="
                absolute
                left-4
                top-5
                text-zinc-500
              "
            />

            <input
              type="text"
              placeholder="Teléfono"
              required
              className="
                w-full
                pl-12
                pr-4
                py-4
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
                  telefono: e.target.value,
                })
              }
            />

          </div>

          {/* PASSWORD */}
          <div className="relative">

            <FaLock
              className="
                absolute
                left-4
                top-5
                text-zinc-500
              "
            />

            <input
              type="password"
              placeholder="Contraseña"
              required
              className="
                w-full
                pl-12
                pr-4
                py-4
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

          </div>

          {/* BOTON */}
          <button
            disabled={loading}
            className="
              w-full
              bg-green-500
              text-black
              py-4
              rounded-2xl
              font-bold
              hover:scale-105
              transition
            "
          >

            {
              loading
                ? "Registrando..."
                : "Crear Cuenta"
            }

          </button>

        </form>

        {/* FOOTER */}
        <div className="mt-8 text-center">

          <p className="text-zinc-400">

            ¿Ya tienes cuenta?

            <Link
              href="/login"
              className="text-green-400 ml-2 font-bold"
            >
              Iniciar sesión
            </Link>

          </p>

        </div>

      </div>

    </main>

  );

}