"use client";

import Sidebar from "../../components/Sidebar";

import {
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaDumbbell,
  FaSearch,
} from "react-icons/fa";

export default function Socios() {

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
              Socios
            </h1>

            <p className="text-zinc-400 mt-2">
              Gestión completa de miembros del gimnasio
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
            Nuevo Socio
          </button>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

          {/* TOTAL */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Total Socios
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  150
                </h2>

              </div>

              <FaUsers className="text-4xl text-green-400" />

            </div>

          </div>

          {/* ACTIVOS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Activos
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  138
                </h2>

              </div>

              <FaUserCheck className="text-4xl text-green-400" />

            </div>

          </div>

          {/* INACTIVOS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Inactivos
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  12
                </h2>

              </div>

              <FaUserTimes className="text-4xl text-red-500" />

            </div>

          </div>

          {/* ENTRENANDO */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Entrenando Hoy
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  89
                </h2>

              </div>

              <FaDumbbell className="text-4xl text-green-400" />

            </div>

          </div>

        </div>

        {/* TABLA */}
        <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6">

          {/* TOP */}
          <div className="flex justify-between items-center mb-6">

            <div className="relative">

              <FaSearch className="absolute left-4 top-4 text-zinc-500" />

              <input
                type="text"
                placeholder="Buscar socio..."
                className="
                  bg-zinc-800
                  pl-12
                  pr-4
                  py-3
                  rounded-xl
                  outline-none
                  w-80
                "
              />

            </div>

            <button
              className="
                bg-green-500
                text-black
                px-5
                py-3
                rounded-xl
                font-bold
              "
            >
              Exportar
            </button>

          </div>

          {/* TABLA */}
          <table className="w-full">

            <thead>

              <tr className="border-b border-zinc-800 text-zinc-400">

                <th className="text-left p-4">
                  Socio
                </th>

                <th className="text-left p-4">
                  Correo
                </th>

                <th className="text-left p-4">
                  Plan
                </th>

                <th className="text-left p-4">
                  Estado
                </th>

                <th className="text-left p-4">
                  Última Asistencia
                </th>

                <th className="text-left p-4">
                  Acciones
                </th>

              </tr>

            </thead>

            <tbody>

              {/* FILA */}
              <tr className="border-b border-zinc-800 hover:bg-zinc-800 transition">

                <td className="p-4">

                  <div className="flex items-center gap-3">

                    <div
                      className="
                        w-12
                        h-12
                        rounded-full
                        bg-green-500
                        flex
                        items-center
                        justify-center
                        text-black
                        font-bold
                      "
                    >
                      C
                    </div>

                    <div>

                      <h3 className="font-bold">
                        Carlos Pérez
                      </h3>

                      <p className="text-zinc-400 text-sm">
                        ID #1001
                      </p>

                    </div>

                  </div>

                </td>

                <td className="p-4">
                  carlos@gmail.com
                </td>

                <td className="p-4">
                  Premium
                </td>

                <td className="p-4">

                  <span
                    className="
                      bg-green-500/20
                      text-green-400
                      px-4
                      py-1
                      rounded-full
                      text-sm
                      font-bold
                    "
                  >
                    Activo
                  </span>

                </td>

                <td className="p-4">
                  Hoy 8:30 AM
                </td>

                <td className="p-4">

                  <div className="flex gap-3">

                    <button
                      className="
                        bg-zinc-800
                        px-4
                        py-2
                        rounded-xl
                        hover:bg-zinc-700
                      "
                    >
                      Ver
                    </button>

                    <button
                      className="
                        bg-green-500
                        text-black
                        px-4
                        py-2
                        rounded-xl
                        font-bold
                      "
                    >
                      Editar
                    </button>

                  </div>

                </td>

              </tr>

              {/* FILA */}
              <tr className="hover:bg-zinc-800 transition">

                <td className="p-4">

                  <div className="flex items-center gap-3">

                    <div
                      className="
                        w-12
                        h-12
                        rounded-full
                        bg-blue-500
                        flex
                        items-center
                        justify-center
                        text-white
                        font-bold
                      "
                    >
                      L
                    </div>

                    <div>

                      <h3 className="font-bold">
                        Laura Gómez
                      </h3>

                      <p className="text-zinc-400 text-sm">
                        ID #1002
                      </p>

                    </div>

                  </div>

                </td>

                <td className="p-4">
                  laura@gmail.com
                </td>

                <td className="p-4">
                  VIP
                </td>

                <td className="p-4">

                  <span
                    className="
                      bg-green-500/20
                      text-green-400
                      px-4
                      py-1
                      rounded-full
                      text-sm
                      font-bold
                    "
                  >
                    Activo
                  </span>

                </td>

                <td className="p-4">
                  Hoy 7:00 AM
                </td>

                <td className="p-4">

                  <div className="flex gap-3">

                    <button
                      className="
                        bg-zinc-800
                        px-4
                        py-2
                        rounded-xl
                        hover:bg-zinc-700
                      "
                    >
                      Ver
                    </button>

                    <button
                      className="
                        bg-green-500
                        text-black
                        px-4
                        py-2
                        rounded-xl
                        font-bold
                      "
                    >
                      Editar
                    </button>

                  </div>

                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </section>

    </main>

  );

}