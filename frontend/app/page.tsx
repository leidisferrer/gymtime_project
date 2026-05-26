"use client";

import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";

import {
  FaUsers,
  FaDollarSign,
  FaDumbbell,
  FaChartLine,
} from "react-icons/fa";

export default function Dashboard() {

  const [data, setData] = useState({
    socios: 0,
    ingresos: 0,
    asistencias: 0,
    crecimiento: 0,
  });

  // CARGAR API
  const loadDashboard = async () => {

    try {

      const res = await fetch("http://localhost:3001/dashboard");

      const result = await res.json();

      setData(result);

    } catch (error) {

      console.log(error);

    }

  };

  // AUTO ACTUALIZAR
  useEffect(() => {

    loadDashboard();

    const interval = setInterval(() => {

      loadDashboard();

    }, 5000);

    return () => clearInterval(interval);

  }, []);

  return (

    <main className="min-h-screen bg-black text-white flex">

      <Sidebar />

      <section className="flex-1 p-10">

        {/* HEADER */}
        <div className="mb-10">

          <h1 className="text-5xl font-bold">
            Dashboard
          </h1>

          <p className="text-zinc-400 mt-2">
            Administración inteligente del gimnasio
          </p>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* SOCIOS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Socios
                </p>

                <h2 className="text-5xl font-bold mt-3">
                  {data.socios}
                </h2>

              </div>

              <FaUsers className="text-5xl text-green-400" />

            </div>

          </div>

          {/* INGRESOS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Ingresos
                </p>

                <h2 className="text-5xl font-bold mt-3">
                  ${data.ingresos}
                </h2>

              </div>

              <FaDollarSign className="text-5xl text-green-400" />

            </div>

          </div>

          {/* ASISTENCIAS */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Asistencias
                </p>

                <h2 className="text-5xl font-bold mt-3">
                  {data.asistencias}
                </h2>

              </div>

              <FaDumbbell className="text-5xl text-green-400" />

            </div>

          </div>

          {/* CRECIMIENTO */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-zinc-400">
                  Crecimiento
                </p>

                <h2 className="text-5xl font-bold mt-3">
                  +{data.crecimiento}%
                </h2>

              </div>

              <FaChartLine className="text-5xl text-green-400" />

            </div>

          </div>

        </div>

      </section>

    </main>

  );

}