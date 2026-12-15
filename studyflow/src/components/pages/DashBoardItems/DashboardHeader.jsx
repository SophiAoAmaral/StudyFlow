import React from 'react'
import { useEffect, useState } from "react";
import { supabase } from '../../../services/supabase';
import { Bell, Plus } from "lucide-react";
import { Link, NavLink, useNavigate } from 'react-router';
import { Notification } from '../Notication/Notification';


export const DashboardHeader = () => {
          const [user, setUser] = useState(null);
          const navigate = useNavigate()

          useEffect(() => {
            async function buscarUsuario() {
              const { data, error } = await supabase.auth.getUser();

              if (!error) {
                setUser(data.user);
              }
            }

            buscarUsuario();
          }, []);

          const nome = user?.user_metadata?.full_name || "Estudante";

          function obterSaudacao() {
            const hora = new Date().getHours();

            if (hora < 12) return "Bom dia";
            if (hora < 18) return "Boa tarde";

            return "Boa noite";
          }

          const dataAtual = new Intl.DateTimeFormat("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
          }).format(new Date());

          
      const initials = nome
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0))
        .join("")
        .toUpperCase();


          return (
            <header className='flex flex-wrap gap-4 justify-between items-center text-center md:text-start'>
              <div>
                  <h1 className="text-2xl font-bold text-gray-800">
                    {obterSaudacao()}, {nome}
                  </h1>
                  <p className="mt-1 text-sm text-gray-500 ">
                    <span className='capitalize'>{dataAtual}</span> · Continue evoluindo nos seus estudos.
                  </p>
              </div>

               <div className="flex flex-row items-center gap-3 justify-center m-auto md:m-0">
       
                <Notification/>
                <button
                  type="button"
                  onClick={() => navigate("/tarefas")}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 hover:bg-gray-50"
                >
                  <Plus size={17} />
                  Nova tarefa
                </button>

                <Link
                  to="/perfil"
                  className=" rounded-[50%] px-4 py-2 text-xl bg-primary/25 hover:bg-primary/15 text-primary"
          >
           {initials}
          </Link>
              </div>

   
            </header>
          );
}
