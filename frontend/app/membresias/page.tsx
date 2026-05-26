"use client";

import Sidebar from "../../components/Sidebar";

import {
  FaIdCard,
  FaClock,
  FaDollarSign,
  FaUsers,
} from "react-icons/fa";

export default function Membresias() {

  return (

    <main className="min-h-screen bg-zinc-950 text-white flex">

      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENIDO */}
      <section className="flex-1 p-10">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">

          <div>

            <h1 className="text-5xl font-bold">
              Membresías
            </h1>

            <p className="text-zinc-400 mt-2">
              Gestión de planes y membresías del gimnasio
            </p>

          </div>

          <button
            className="
              bg-green-500
              text-black
              px-6
              py-3
              rounded-2xl
              font-bold
              hover:scale-105
              transition
            "
          >
            Nueva Membresía
          </button>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

          {/* PLANES */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Planes
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  6
                </h2>

              </div>

              <FaIdCard className="text-4xl text-green-400" />

            </div>

          </div>

          {/* ACTIVAS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Activas
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  148
                </h2>

              </div>

              <FaUsers className="text-4xl text-green-400" />

            </div>

          </div>

          {/* VENCIDAS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Vencidas
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  12
                </h2>

              </div>

              <FaClock className="text-4xl text-yellow-400" />

            </div>

          </div>

          {/* INGRESOS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Ingresos
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  $9.800
                </h2>

              </div>

              <FaDollarSign className="text-4xl text-green-400" />

            </div>

          </div>

        </div>

        {/* PLANES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          {/* BASIC */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

            <h2 className="text-3xl font-bold mb-3">
              Basic
            </h2>

            <p className="text-zinc-400 mb-6">
              Acceso limitado al gimnasio
            </p>

            <h3 className="text-5xl font-bold text-green-400 mb-6">
              $30
            </h3>

            <ul className="space-y-3 text-zinc-300 mb-8">

              <li>✔ Acceso general</li>
              <li>✔ Cardio</li>
              <li>✔ Vestidores</li>

            </ul>

            <button
              className="
                w-full
                bg-green-500
                text-black
                py-3
                rounded-2xl
                font-bold
              "
            >
              Editar
            </button>

          </div>

          {/* PREMIUM */}
          <div className="bg-green-500 rounded-3xl p-8 text-black scale-105 shadow-2xl">

            <h2 className="text-3xl font-bold mb-3">
              Premium
            </h2>

            <p className="mb-6">
              Plan más popular del gimnasio
            </p>

            <h3 className="text-5xl font-bold mb-6">
              $60
            </h3>

            <ul className="space-y-3 mb-8">

              <li>✔ Todo incluido</li>
              <li>✔ Clases grupales</li>
              <li>✔ Rutinas IA</li>
              <li>✔ Nutrición</li>

            </ul>

            <button
              className="
                w-full
                bg-black
                text-white
                py-3
                rounded-2xl
                font-bold
              "
            >
              Editar
            </button>

          </div>

          {/* VIP */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

            <h2 className="text-3xl font-bold mb-3">
              VIP
            </h2>

            <p className="text-zinc-400 mb-6">
              Experiencia exclusiva premium
            </p>

            <h3 className="text-5xl font-bold text-green-400 mb-6">
              $120
            </h3>

            <ul className="space-y-3 text-zinc-300 mb-8">

              <li>✔ Entrenador personal</li>
              <li>✔ Acceso 24/7</li>
              <li>✔ Área VIP</li>
              <li>✔ Seguimiento avanzado</li>

            </ul>

            <button
              className="
                w-full
                bg-green-500
                text-black
                py-3
                rounded-2xl
                font-bold
              "
            >
              Editar
            </button>

          </div>

        </div>

        {/* TABLA */}
        <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
              Membresías Activas
            </h2>

            <input
              type="text"
              placeholder="Buscar socio..."
              className="
                bg-zinc-800
                px-4
                py-3
                rounded-xl
                outline-none
                w-80
              "
            />

          </div>

          <table className="w-full">

            <thead>

              <tr className="border-b border-zinc-800 text-zinc-400">

                <th className="text-left p-4">
                  Socio
                </th>

                <th className="text-left p-4">
                  Plan
                </th>

                <th className="text-left p-4">
                  Inicio
                </th>

                <th className="text-left p-4">
                  Vencimiento
                </th>

                <th className="text-left p-4">
                  Estado
                </th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-b border-zinc-800 hover:bg-zinc-800 transition">

                <td className="p-4 font-bold">
                  Carlos Pérez
                </td>

                <td className="p-4">
                  Premium
                </td>

                <td className="p-4">
                  01/05/2026
                </td>

                <td className="p-4">
                  01/06/2026
                </td>

                <td className="p-4 text-green-400 font-bold">
                  Activa
                </td>

              </tr>

              <tr className="hover:bg-zinc-800 transition">

                <td className="p-4 font-bold">
                  Laura Gómez
                </td>

                <td className="p-4">
                  VIP
                </td>

                <td className="p-4">
                  10/05/2026
                </td>

                <td className="p-4">
                  10/06/2026
                </td>

                <td className="p-4 text-green-400 font-bold">
                  Activa
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </section>

    </main>

  );

}