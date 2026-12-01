import React from 'react'
import { useState, useEffect } from 'react';
import { getUpcomingTasks } from "../../../services/dashboardService";
import { Square } from "lucide-react";

export const UpcomingTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  const loadTasks = async () => {
    try {
      const data = await getUpcomingTasks();

      setTasks(data);

    } catch (err) {
      setError("Erro ao carregar tarefas");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  loadTasks();
}, []);
const formatDueDate = (dueDate) => {
  if (!dueDate) return "Sem prazo";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const date = new Date(`${dueDate}T00:00:00`);

  if (date < today) {
    return "Atrasada";
  }

  if (date.getTime() === today.getTime()) {
    return "Hoje";
  }

  if (date.getTime() === tomorrow.getTime()) {
    return "Amanhã";
  }

  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short"
  });
};
const getDueDateColor = (dueDate) => {
  const status = formatDueDate(dueDate);

  if (status === "Atrasada") {
    return "bg-red-100 text-red-600";
  }

  if (status === "Hoje") {
    return "bg-amber-100 text-amber-600";
  }

  if (status === "Amanhã") {
    return "bg-indigo-100 text-indigo-600";
  }

  return "bg-gray-100 text-gray-500";
};

if (loading) return <p>Carregando tarefas...</p>;

if (error) return <p>{error}</p>;
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="font-semibold mb-4 text-lg">Proximas tarefas</h2>
      {tasks.length === 0 ? (
        <p>Nenhuma tarefa pendente</p>
      ) : (
        <div className="flex flex-col gap-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-b-0"
            >
              <Square size={18} className="text-gray-400 shrink-0" />

              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-800">
                  {task.title}
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {task.subjects?.name ?? "Sem matéria"}
                </p>
              </div>

              <span
                className={`text-xs px-2 py-1 rounded-md shrink-0 ${getDueDateColor(
                  task.due_date,
                )}`}
              >
                {formatDueDate(task.due_date)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
