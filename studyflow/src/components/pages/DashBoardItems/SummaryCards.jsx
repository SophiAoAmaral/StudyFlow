import React from 'react'
import { useState, useEffect } from 'react'
import { BookOpen, ClipboardList, Clock, CircleCheck } from "lucide-react";
import { SummaryCard } from './SummaryCard';
import { getDashboardSumary } from '../../../services/dashboardService';

export const SummaryCards = () => {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(()=> {
        const loadSummary = async () =>{
            try{
                const data = await getDashboardSumary();
                setSummary(data)
            }catch(err){
                setError("Erro ao carregar o resumo.")
                console.log(err)
            }finally{
                setLoading(false)
            }
        }

        loadSummary()
    },[]);
    if(loading) return <p className='text-center mt-15 text-xl'>Carregando resumo...</p>
    if (error) return <p>{error}</p>;

    const cards = [
        {
        title: "Horas de estudo",
        value: `${Math.floor(summary.studyMinutes / 60)}h ${summary.studyMinutes % 60}min`,
        description: "Tempo dedicado aos estudos",
        icon: Clock,
        iconColor: "text-blue-600",
        iconBackground: "bg-blue-100",
      },
      {
        title: "Total de matérias",
        value: summary.totalSubjects,
        description: "Matérias cadastradas",
        icon: BookOpen,
        iconColor: "text-purple-600",
        iconBackground: "bg-purple-100",
      },
      {
        title: "Atividades pendentes",
        value: summary.pendingTasks,
        description: "Atividades para realizar",
        icon: ClipboardList,
        iconColor: "text-amber-600",
        iconBackground: "bg-amber-100",
      },
      
      {
        title: "Atividades concluídas",
        value: summary.completedTasks,
        description: "Atividades finalizadas",
        icon: CircleCheck,
        iconColor: "text-green-600",
        iconBackground: "bg-green-100",
      },
    ];
  return (
    <div className='flex flex-col md:flex-row mt-5 md:mt-0'>
        {cards.map((card)=>(
            <SummaryCard key={card.title} {...card} />
        ))}
    </div>
  )
}
