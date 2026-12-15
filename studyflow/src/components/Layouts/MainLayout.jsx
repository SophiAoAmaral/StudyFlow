import React from 'react'
import { Outlet, NavLink , Link, useNavigate} from "react-router";
import { useState } from 'react';
import { Menu, X , LogOut} from "lucide-react";
import { TimerProvider } from '../../contexts/TimerContext';
import { ActiveTimer } from '../ActiveTimer';
import { NotificationProvider } from '../pages/Notication/NotificationContext';
import { logout } from '../../services/auth';

export const MainLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () =>{
    try{
      await logout();
      navigate("/", {
        replace: true
      })
    }catch(err){
      console.error(err);
      alert("Não foi possivel sair da sua conta")
    }
  }
  return (
    <TimerProvider>
      <NotificationProvider>
    <div className="flex flex-col md:flex-row min-h-screen w-full bg-[#F8F9FC]">
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50  w-60 shrink-0 bg-white border-r border-gray-200 p-5 overflow-y-auto transition-transform duration-300 md:static md:translate-x-0 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between gap-4">
          <Link to='/dashboard'><img src={`${import.meta.env.BASE_URL}logo.png`} alt="StudyFlow" className="w-36" /></Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            className="md:hidden text-gray-500 cursor-pointer"
            aria-label="Fechar menu"
          >
            <X size={24} />
          </button>
        </div>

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

          <button
          type="button"
          disabled
          className="flex items-center gap-2 px-3 py-2 text-xs md:text-sm text-gray-500 cursor-not-allowed"
        >
          Estatísticas

          <span className="text-[10px] font-medium text-primary">
            Em breve
          </span>
        </button>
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


        
        <ActiveTimer/>

        <div className="mt-93 md:mt-115 p-3 border-t border-gray-200 ">
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={20} />

            Sair da conta
          </button>
        </div>
        
      </aside>

<main className="flex-1 min-w-0 w-full bg-primary-100/30">

  <header className="md:hidden flex items-center justify-between gap-4 bg-white border-b border-gray-200 px-4 py-3">

    <Link to='/dashboard'>
      <img
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt="StudyFlow"
        className="w-32"
      />
    </Link>

    <button
      type="button"
      onClick={() => setIsMenuOpen(true)}
      className="text-gray-700 cursor-pointer"
      aria-label="Abrir menu"
      aria-expanded={isMenuOpen}
    >
      <Menu size={26} />
    </button>

  </header>

  <div className="w-full min-w-0 p-4 md:p-8">
    <Outlet />
  </div>

</main>


    </div>
    </NotificationProvider>
 </TimerProvider>
  );
}
