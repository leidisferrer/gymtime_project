"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {

  const pathname = usePathname();

  const menu = [
    {
      name: "Dashboard",
      path: "/",
    },
    {
      name: "Socios",
      path: "/socios",
    },
    {
      name: "Membresías",
      path: "/membresias",
    },
    {
      name: "Caja",
      path: "/caja",
    },
    {
      name: "Inventario",
      path: "/inventario",
    },
    {
      name: "IA Rutinas",
      path: "/ia",
    },
  ];

  return (

    <aside className="w-72 bg-black p-6 border-r border-zinc-800 min-h-screen">

      <h1 className="text-3xl font-bold text-green-400 mb-10">
        GymTime
      </h1>

      <nav className="space-y-3">

        {menu.map((item) => (

          <Link
            key={item.path}
            href={item.path}
            className={`
              block
              p-3
              rounded-xl
              transition
              ${
                pathname === item.path
                  ? "bg-green-500 text-black font-bold"
                  : "hover:bg-zinc-900"
              }
            `}
          >
            {item.name}
          </Link>

        ))}

      </nav>

    </aside>

  );

}