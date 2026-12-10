import React from 'react'
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Play, Timer, Clock } from "lucide-react";
import { getLastStudySession } from "../../../services/dashboardService";

export const StudySession = () => {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
  const loadSession = async () => {
    try {
      const data = await getLastStudySession();

      setSession(data);
    } catch (err) {
      setError("Erro ao carregar sessão");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  loadSession();
}, []);
console.log(session)

if (loading) return <p className='text-center mt-5'>Carregando sessão...</p>;

if (error) return <p>{error}</p>;
  return (
   <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-4">
  <div className="flex items-center gap-3">

    <div className="bg-indigo-50 text-indigo-600 rounded-xl p-3">
      <Timer size={22} />
    </div>

    <div>
      <h2 className="text-lg font-bold text-gray-800">
        Sessão de estudo
      </h2>

      <p className="text-xs text-gray-500">
        Organize seu tempo de estudos
      </p>
    </div>

  </div>
  {session ? (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">

      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
        Última sessão
      </p>

      <div className="flex items-center justify-between gap-3 flex-wrap">

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shrink-0" />

          <h3 className="font-semibold text-sm text-gray-800">
            {session.subjects?.name ?? "Sem matéria"}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 bg-indigo-50 text-indigo-600 px-3 py-2 rounded-lg">
          <Clock size={14} />

          <span className="text-xs font-medium">
            {session.duration_minutes} min
          </span>
        </div>

      </div>

    </div>
  ) : (
    <div className="flex flex-col items-center justify-center gap-2 border border-dashed border-gray-200 rounded-xl py-6">

      <Clock size={28} className="text-gray-300" />

      <p className="text-sm font-medium text-gray-600">
        Nenhuma sessão registrada
      </p>

      <p className="text-xs text-gray-400 text-center">
        Inicie sua primeira sessão de estudos.
      </p>

    </div>
  )}
  <Link
    to="/cronometro"
    className="flex items-center justify-center gap-2
    bg-indigo-600 hover:bg-indigo-700 text-white
    rounded-lg p-3 w-full transition-colors text-sm
    font-medium mt-auto"
  >
    <Play size={16} />
    Iniciar cronômetro
  </Link>

</div>
  );
}
