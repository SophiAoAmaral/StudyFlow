import React from 'react'
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Play, Clock } from "lucide-react";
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

if (loading) return <p className='text-center mt-5'>Carregando sessão...</p>;

if (error) return <p>{error}</p>;
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className='text-lg font-bold'>Sessão de estudo</h2>
      {session ? (
        <div>
          <p>Última sessão</p>

          <h3>{session.subjects?.name ?? "Sem matéria"}</h3>

          <p>{session.duration_minutes} minutos</p>
        </div>
      ) : (
        <p className='text-sm text-gray-500 my-2'>Nenhuma sessão registrada</p>
      )}
      <Link
      to="/cronometro"
      className="flex items-center justify-center gap-2
      bg-indigo-600 hover:bg-indigo-700 text-white
      rounded-lg p-3 mt-4 w-full transition-colors"
    >
      <Play size={18} />
      Iniciar cronômetro
    </Link>
    </div>
  );
}
