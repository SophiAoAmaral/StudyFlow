import React from 'react'
import { Plus } from "lucide-react";


  export const TaskHeader = ({tasks, onAddTask}) => {

    const openTasks = tasks.filter(
      (task) => task.status !== "completed",
    ).length;

    const completedTasks = tasks.filter(
      (task) => task.status === "completed",
    ).length;
    
    const today = new Date().toLocaleDateString("pt-BR");

    const dueToday = tasks.filter(
      (task) =>
        task.due_date &&
        task.status !== "completed" &&
        new Date(task.due_date).toLocaleDateString("pt-BR") === today,
    ).length;
  return (
    <header className="flex gap-4 md:justify-between md:items-center flex-wrap text-center md:text-start ml-10 md:ml-0">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Minhas Tarefas</h1>
        <p className="mt-1 text-sm text-gray-500">
          {openTasks} em aberto · {dueToday} com prazo hoje · {completedTasks}{" "}
          concluídas
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-cente  gap-3 ml-15 md:ml-0">
        <button
          type="button"
          onClick={() => onAddTask("pending")}
          className="flex cursor-pointer items-center gap-2 rounded-xl text-white bg-primary px-4 py-2.5 text-sm font-medium 0 hover:bg-primary/50"
        >
          <Plus size={17} />
          Adicionar tarefa
        </button>
      </div>
    </header>
  );
}
