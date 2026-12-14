import React, { useEffect, useState } from 'react'
import { getTasks } from '../../../services/taskServices';
import {CalendarCheck, CalendarDays, ArrowRight} from 'lucide-react'
import { Link } from 'react-router';

export const TodayAgenda = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const today = new Date();
    const dateLabel = today.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long"
  });

  useEffect(()=>{
    const loadTasks = async () =>{
    try{
        const data = await getTasks();
        const todayKey = new Date().toLocaleDateString("sv-SE")

         const todayTasks = data.filter(
          (task) => task.due_date?.slice(0, 10) === todayKey
        );

        setTasks(todayTasks);
    }catch(err){
        console.error(err);
        setError("Não foi possível carregar a agenda.");
    }finally{
        setLoading(false);
    }
}
 loadTasks();
  })
 return (
  <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-4">

    <div className="flex items-center gap-3">
      <div className="bg-indigo-50 text-primary p-2 rounded-lg">
        <CalendarDays size={22} />
      </div>

      <div>
        <h2 className="font-bold text-gray-800">
          Agenda de hoje
        </h2>

        <p className="text-xs text-gray-500 capitalize">
          {dateLabel}
        </p>
      </div>
    </div>

    {loading ? (
      <p className="text-sm text-gray-500">
        Carregando agenda...
      </p>
    ) : error ? (
      <p className="text-sm text-red-500">
        {error}
      </p>
    ) : tasks.length === 0 ? (
      <div className="flex flex-col items-center py-8 gap-2">

        <CalendarCheck size={32} className="text-gray-300" />

        <p className="text-sm text-gray-500">
          Nenhuma tarefa para hoje
        </p>

      </div>
    ) : (
      <div className="flex flex-col gap-3 max-h-64 overflow-y-auto">

        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-3 border border-gray-100 rounded-lg p-3"
          >

            <div
              className="w-1 h-10 rounded-full shrink-0"
              style={{
                backgroundColor: task.subjects?.color || "#6366f1"
              }}
            />

            <div className="flex-1 min-w-0">

              <h3 className={`text-sm font-medium truncate ${
                task.status === "completed"
                  ? "line-through text-gray-400"
                  : "text-gray-800"
              }`}>
                {task.title}
              </h3>

              <p className="text-xs text-gray-500">
                {task.subjects?.name || "Sem matéria"}
              </p>

            </div>

          </div>
        ))}

      </div>
    )}

    <Link
      to="/calendario"
      className="flex items-center justify-center gap-2 text-sm text-primary font-medium mt-auto"
    >
      Ver calendário
      <ArrowRight size={16} />
    </Link>

  </div>
);
}
