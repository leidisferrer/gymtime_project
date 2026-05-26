"use client";

import Sidebar from "../../components/Sidebar";

import {
  FaCashRegister,
  FaArrowUp,
  FaArrowDown,
  FaWallet,
} from "react-icons/fa";

export default function Caja() {

  return (

    <main className="min-h-screen bg-zinc-950 text-white flex">

      {/* SIDEBAR */}
      <aside className="w-72 bg-black p-6 border-r border-zinc-800">

        <h1 className="text-3xl font-bold text-green-400 mb-10">
          GymTime
        </h1>

        <nav className="space-y-4">

          <a
            href="/"
            className="block w-full hover:bg-zinc-900 p-3 rounded-xl"
          >
            Dashboard
          </a>

          <a
            href="/socios"
            className="block w-full hover:bg-zinc-900 p-3 rounded-xl"
          >
            Socios
          </a>

          <a
            href="/membresias"
            className="block w-full hover:bg-zinc-900 p-3 rounded-xl"
          >
            Membresías
          </a>

          <a
            href="/caja"
            className="block w-full bg-green-500 text-black p-3 rounded-xl font-bold"
          >
            Caja
          </a>

          <a
            href="/inventario"
            className="block w-full hover:bg-zinc-900 p-3 rounded-xl"
          >
            Inventario
          </a>

          <a
            href="/ia"
            className="block w-full hover:bg-zinc-900 p-3 rounded-xl"
          >
            IA Rutinas
          </a>

        </nav>

      </aside>

      {/* CONTENIDO */}
      <section className="flex-1 p-10">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">

          <div>

            <h1 className="text-5xl font-bold">
              Caja
            </h1>

            <p className="text-zinc-400 mt-2">
              Control financiero y movimientos diarios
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
            Abrir Caja
          </button>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

          {/* INGRESOS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Ingresos
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  $12.500
                </h2>

              </div>

              <FaArrowUp className="text-4xl text-green-400" />

            </div>

          </div>

          {/* GASTOS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Gastos
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  $2.100
                </h2>

              </div>

              <FaArrowDown className="text-4xl text-red-500" />

            </div>

          </div>

          {/* BALANCE */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Balance
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  $10.400
                </h2>

              </div>

              <FaWallet className="text-4xl text-green-400" />

            </div>

          </div>

          {/* MOVIMIENTOS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Movimientos
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  28
                </h2>

              </div>

              <FaCashRegister className="text-4xl text-green-400" />

            </div>

          </div>

        </div>

        {/* TABLA */}
        <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
              Movimientos Recientes
            </h2>

            <button
              className="
                bg-green-500
                text-black
                px-5
                py-2
                rounded-xl
                font-bold
              "
            >
              Nuevo Movimiento
            </button>

          </div>

          <table className="w-full">

            <thead>

              <tr className="border-b border-zinc-800 text-zinc-400">

                <th className="text-left p-4">
                  Tipo
                </th>

                <th className="text-left p-4">
                  Descripción
                </th>

                <th className="text-left p-4">
                  Fecha
                </th>

                <th className="text-left p-4">
                  Monto
                </th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-b border-zinc-800 hover:bg-zinc-800 transition">

                <td className="p-4 text-green-400 font-bold">
                  Ingreso
                </td>

                <td className="p-4">
                  Pago membresía Premium
                </td>

                <td className="p-4">
                  20/05/2026
                </td>

                <td className="p-4 font-bold">
                  $120
                </td>

              </tr>

              <tr className="border-b border-zinc-800 hover:bg-zinc-800 transition">

                <td className="p-4 text-red-400 font-bold">
                  Gasto
                </td>

                <td className="p-4">
                  Compra suplementos
                </td>

                <td className="p-4">
                  20/05/2026
                </td>

                <td className="p-4 font-bold">
                  $80
                </td>

              </tr>

              <tr className="hover:bg-zinc-800 transition">

                <td className="p-4 text-green-400 font-bold">
                  Ingreso
                </td>

                <td className="p-4">
                  Venta proteína
                </td>

                <td className="p-4">
                  20/05/2026
                </td>

                <td className="p-4 font-bold">
                  $45
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </section>

    </main>

  );

}