"use client";

import Sidebar from "../../components/Sidebar";

import {
  FaBoxes,
  FaExclamationTriangle,
  FaDollarSign,
  FaWarehouse,
} from "react-icons/fa";

export default function Inventario() {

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
              Inventario
            </h1>

            <p className="text-zinc-400 mt-2">
              Gestión inteligente de productos y stock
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
            Nuevo Producto
          </button>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

          {/* PRODUCTOS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Productos
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  128
                </h2>

              </div>

              <FaBoxes className="text-4xl text-green-400" />

            </div>

          </div>

          {/* STOCK BAJO */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Stock Bajo
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  9
                </h2>

              </div>

              <FaExclamationTriangle className="text-4xl text-yellow-400" />

            </div>

          </div>

          {/* VALOR INVENTARIO */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Valor Total
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  $18.200
                </h2>

              </div>

              <FaDollarSign className="text-4xl text-green-400" />

            </div>

          </div>

          {/* BODEGA */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Categorías
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  12
                </h2>

              </div>

              <FaWarehouse className="text-4xl text-green-400" />

            </div>

          </div>

        </div>

        {/* TABLA */}
        <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6">

          {/* TOP */}
          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
              Productos
            </h2>

            <input
              type="text"
              placeholder="Buscar producto..."
              className="
                bg-zinc-800
                text-white
                px-4
                py-3
                rounded-xl
                outline-none
                w-80
              "
            />

          </div>

          {/* TABLA */}
          <table className="w-full">

            <thead>

              <tr className="border-b border-zinc-800 text-zinc-400">

                <th className="text-left p-4">
                  Producto
                </th>

                <th className="text-left p-4">
                  Categoría
                </th>

                <th className="text-left p-4">
                  Stock
                </th>

                <th className="text-left p-4">
                  Precio
                </th>

                <th className="text-left p-4">
                  Estado
                </th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-b border-zinc-800 hover:bg-zinc-800 transition">

                <td className="p-4 font-bold">
                  Proteína Whey
                </td>

                <td className="p-4">
                  Suplementos
                </td>

                <td className="p-4">
                  18
                </td>

                <td className="p-4">
                  $120
                </td>

                <td className="p-4 text-green-400 font-bold">
                  Disponible
                </td>

              </tr>

              <tr className="border-b border-zinc-800 hover:bg-zinc-800 transition">

                <td className="p-4 font-bold">
                  Creatina
                </td>

                <td className="p-4">
                  Suplementos
                </td>

                <td className="p-4">
                  5
                </td>

                <td className="p-4">
                  $80
                </td>

                <td className="p-4 text-yellow-400 font-bold">
                  Stock Bajo
                </td>

              </tr>

              <tr className="hover:bg-zinc-800 transition">

                <td className="p-4 font-bold">
                  Bebida Energética
                </td>

                <td className="p-4">
                  Bebidas
                </td>

                <td className="p-4">
                  32
                </td>

                <td className="p-4">
                  $10
                </td>

                <td className="p-4 text-green-400 font-bold">
                  Disponible
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </section>

    </main>

  );

}