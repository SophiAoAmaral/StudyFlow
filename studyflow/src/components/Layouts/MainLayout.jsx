import React from 'react'
import { Outlet, NavLink } from "react-router";


export const MainLayout = () => {
  return (
    <div  className="flex min-h-screen bg-[#F8F9FC]">
        <aside  className="w-60 shrink-0 bg-white border-r border-gray-200 p-5">
            <img src="/logo.png" alt="" />

<nav className="mt-10 flex flex-col gap-2">
  <NavLink
    to="/dashboard"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 text-sm ${
        isActive
          ? "bg-indigo-50 text-indigo-600 font-semibold"
          : "text-gray-600 hover:bg-gray-50"
      }`
    }
  >
    Dashboard
  </NavLink>

  <NavLink
    to="/materias"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 text-sm ${
        isActive
          ? "bg-indigo-50 text-indigo-600 font-semibold"
          : "text-gray-600 hover:bg-gray-50"
      }`
    }
  >
    Minhas Matérias
  </NavLink>

  <NavLink
    to="/tarefas"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 text-sm ${
        isActive
          ? "bg-indigo-50 text-indigo-600 font-semibold"
          : "text-gray-600 hover:bg-gray-50"
      }`
    }
  >
    Tarefas
  </NavLink>
  <NavLink
    to="/calendario"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 text-sm ${
        isActive
          ? "bg-indigo-50 text-indigo-600 font-semibold"
          : "text-gray-600 hover:bg-gray-50"
      }`
    }
  >
    Calendario
  </NavLink>

  <NavLink
    to="/estatisticas"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 text-sm ${
        isActive
          ? "bg-indigo-50 text-indigo-600 font-semibold"
          : "text-gray-600 hover:bg-gray-50"
      }`
    }
  >
    Estatísticas
  </NavLink>
   <NavLink
    to="/cronometro"
    className={({ isActive }) =>
      `rounded-lg px-4 py-3 text-sm ${
        isActive
          ? "bg-indigo-50 text-indigo-600 font-semibold"
          : "text-gray-600 hover:bg-gray-50"
      }`
    }
  >
    Cronometro
  </NavLink>

</nav>

        </aside>

        <main className="flex-1 min-w-0 p-8 bg-primary-100/30">
        <Outlet />
      </main>
    </div>
  )
}
