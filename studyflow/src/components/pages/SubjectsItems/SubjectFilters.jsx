import React from 'react'
import { Search } from "lucide-react";

export const SubjectFilters = ({search, setSearch, sortBy, setSortBy}) => {
    const options = [
        { label: "Recentes", value: "recent" },
        { label: "Mais horas", value: "hours" },
        { label: "Progresso", value: "progress" }
    ];

  return (
    <div className='flex flex-col md:flex-row md:justify-between md:items-center mt-7'>
        <div className='flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 w-full lg:max-w-sm' >
             <Search size={18} className="text-gray-400 shrink-0" />
             <input type="text" 
             placeholder='Busque por matéria ou professor' 
             value={search} 
             onChange={(e)=> setSearch(e.target.value)} 
             className='w-full min-w-0 outline-none text-sm bg-transparent'/>
        </div>

        <div className='flex items-center gap-2 flex-wrap mt-5'>
            <span className="text-sm text-gray-500">Ordenar por</span>

            {options.map((option) => (
        <button
            key={option.value}
            type="button"
            onClick={() => setSortBy(option.value)}
            className={`px-2 md:px-4 py-2 rounded-full border text-sm transition-colors ${
                sortBy === option.value
                ? "bg-primary/30 text-indigo-700 border-primary"
                : "bg-white text-gray-600 border-gray-200"
            }`}
            >
            {option.label}
            </button>
        ))}
        </div>
    </div>
  )
}
