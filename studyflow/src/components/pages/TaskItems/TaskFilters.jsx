import React from 'react'
import { useState } from 'react';
import { Search } from "lucide-react";

export const TaskFilters = ({ tasks, statusFilter, setStatusFilter, search, setSearch}) => {
    
    const options = [
        {
        label: "Todas",
        value: "all",
        count: tasks.length
        },
        {
        label: "Pendentes",
        value: "pending",
        count: tasks.filter(
            task => task.status === "pending"
        ).length
        },
        {
        label: "Em andamento",
        value: "in_progress",
        count: tasks.filter(
            task => task.status === "in_progress"
        ).length
        },
        {
        label: "Concluídas",
        value: "completed",
        count: tasks.filter(
            task => task.status === "completed"
        ).length
        }
  ];

  return (
     <div className="flex flex-wrap gap-2 mt-6 justify-between">
<div className='flex gap-2'>
    
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setStatusFilter(option.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm cursor-pointer border border-gray-300 ${
                statusFilter === option.value
                  ? "bg-white text-primary border border-gray-200 shadow-sm"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {option.label}
    
              <span className="bg-gray-200 rounded-md px-2 py-0.5 text-xs">
                {option.count}
              </span>
    
            </button>
          ))}
</div>

       <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3">

      <Search size={18} className="text-gray-400 shrink-0" />

      <input
        type="text"
        placeholder="Buscar tarefa..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-60 outline-none bg-transparent text-sm"
      />

    </div>


    

    </div>
  )
}
