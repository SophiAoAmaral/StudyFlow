import React from 'react'
import { Bell, Plus } from "lucide-react";
import { useState, useEffect } from 'react';
import { getDashboardSumary } from "../../../services/dashboardService";
export const SubjectsHeader = ({onAddSubject}) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  const loadSummary = async () => {
    try {
      const data = await getDashboardSumary();
      setSummary(data);
    } catch (err) {
      setError("Erro ao carregar resumo");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  loadSummary();
}, []);
  return (
    <header className="flex  flex-wrap  gap-4 md:justify-between md:items-center">
      <div className='text-center md:text-start'>
        <h1 className="text-2xl font-bold text-gray-800">Minhas Matérias</h1>
        <p className="mt-1  ml-10 md:ml-0 text-sm text-gray-500 ">
          {loading
            ? "Carregando..."
            : error
            ? error
            : `${summary.totalSubjects} disciplinas cadastradas · ${Math.floor(summary.studyMinutes / 60)}h estudadas no total`}
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-3 m-auto md:m-0">
        <button
          type="button"
          onClick={onAddSubject}
          className="flex cursor-pointer items-center gap-2 rounded-xl text-white bg-primary px-4 py-2.5 text-sm font-medium 0 hover:bg-primary/50"
        >
          <Plus size={17} />
         Adicionar matéria
        </button>
      </div>
    </header>
  );
}
