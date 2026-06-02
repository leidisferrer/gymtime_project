"use client";

import Sidebar from "../../components/Sidebar";
import { useState } from "react";
import {
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaDumbbell,
  FaSearch,
} from "react-icons/fa";

export default function Socios() {
   const [openForm, setOpenForm] = useState(false);

const [nuevoSocio, setNuevoSocio] = useState({
  nombre: "",
  email: "",
  telefono: "",
  plan: "Basic",
  estado: "Activo",
  ultimaAsistencia: "",
});

const guardarSocio = async (
  e: React.FormEvent
) => {

  e.preventDefault();

  console.log(nuevoSocio);

  alert("Socio registrado");

  setOpenForm(false);

  setNuevoSocio({
    nombre: "",
    email: "",
    telefono: "",
    plan: "Basic",
    estado: "Activo",
    ultimaAsistencia: "",
  });

};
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
         onClick={() => setOpenForm(true)}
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
   
       {openForm && (
  <>
    <div
      className="fixed inset-0 bg-black/60 z-40"
      onClick={() => setOpenForm(false)}
    />

    <div
      className="
        fixed
        top-0
        right-0
        h-full
        w-[500px]
        bg-zinc-900
        border-l
        border-zinc-800
        z-50
        p-8
        overflow-y-auto
      "
    >
      <div className="flex justify-between items-center mb-8">

        <h2 className="text-3xl font-bold">
          Nuevo Socio
        </h2>

        <button
          onClick={() => setOpenForm(false)}
          className="text-3xl text-zinc-400 hover:text-white"
        >
          ×
        </button>

      </div>

      <form
        onSubmit={guardarSocio}
        className="space-y-5"
      >

        <input
          type="text"
          placeholder="Nombre"
          value={nuevoSocio.nombre}
          onChange={(e) =>
            setNuevoSocio({
              ...nuevoSocio,
              nombre: e.target.value,
            })
          }
          className="w-full bg-zinc-800 p-4 rounded-xl"
        />

        <input
          type="email"
          placeholder="Correo"
          value={nuevoSocio.email}
          onChange={(e) =>
            setNuevoSocio({
              ...nuevoSocio,
              email: e.target.value,
            })
          }
          className="w-full bg-zinc-800 p-4 rounded-xl"
        />

        <input
          type="text"
          placeholder="Teléfono"
          value={nuevoSocio.telefono}
          onChange={(e) =>
            setNuevoSocio({
              ...nuevoSocio,
              telefono: e.target.value,
            })
          }
          className="w-full bg-zinc-800 p-4 rounded-xl"
        />

        <select
          value={nuevoSocio.plan}
          onChange={(e) =>
            setNuevoSocio({
              ...nuevoSocio,
              plan: e.target.value,
            })
          }
          className="w-full bg-zinc-800 p-4 rounded-xl"
        >
          <option>Basic</option>
          <option>Premium</option>
          <option>VIP</option>
        </select>

        <select
          value={nuevoSocio.estado}
          onChange={(e) =>
            setNuevoSocio({
              ...nuevoSocio,
              estado: e.target.value,
            })
          }
          className="w-full bg-zinc-800 p-4 rounded-xl"
        >
          <option>Activo</option>
          <option>Inactivo</option>
        </select>

        <input
          type="date"
          value={nuevoSocio.ultimaAsistencia}
          onChange={(e) =>
            setNuevoSocio({
              ...nuevoSocio,
              ultimaAsistencia: e.target.value,
            })
          }
          className="w-full bg-zinc-800 p-4 rounded-xl"
        />

        <button
          type="submit"
          className="
            w-full
            bg-green-500
            text-black
            py-4
            rounded-xl
            font-bold
          "
        >
          Guardar Socio
        </button>

      </form>
    </div>
  </>
)}

    </main>

  );

}