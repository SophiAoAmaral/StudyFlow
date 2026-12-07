import React from "react";
import { Search } from "lucide-react";

export const TaskFilters = ({
  tasks,
  statusFilter,
  setStatusFilter,
  search,
  setSearch,
  subjects,
  subjectFilter,
  setSubjectFilter,
}) => {
  const options = [
    {
      label: "Todas",
      value: "all",
      count: tasks.length,
    },
    {
      label: "Pendentes",
      value: "pending",
      count: tasks.filter((task) => task.status === "pending").length,
    },
    {
      label: "Em andamento",
      value: "in_progress",
      count: tasks.filter((task) => task.status === "in_progress").length,
    },
    {
      label: "Concluídas",
      value: "completed",
      count: tasks.filter((task) => task.status === "completed").length,
    },
  ];

  return (
     <section className="w-full mt-6">

      {/* Filtros por status */}
      <div className="flex flex-wrap gap-2">

        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setStatusFilter(option.value)}
            className={`flex items-center gap-2 px-2 py-2 md:px-4 rounded-lg text-sm cursor-pointer border ${
              statusFilter === option.value
                ? "bg-white text-primary border-gray-200 shadow-sm"
                : "bg-gray-100 text-gray-500 border-gray-300"
            }`}
          >
            {option.label}

            <span className="bg-gray-200 rounded-md px-2 py-0.5 text-xs">
              {option.count}
            </span>
          </button>
        ))}

      </div>


      <div className="flex items-center gap-2 mt-5 w-full">


        <div className="flex flex-1 min-w-0 items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-3">

          <Search
            size={18}
            className="text-gray-400 shrink-0"
          />

          <input
            type="text"
            placeholder="Buscar tarefa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full min-w-0 outline-none bg-transparent text-sm"
          />

        </div>

        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="w-[45%] md:w-auto md:max-w-[40%] min-w-0 bg-white border border-gray-200 rounded-xl px-2 md:px-4 py-3 text-xs md:text-sm text-gray-600 outline-none cursor-pointer"
        >

          <option value="all">
            Todas as matérias
          </option>

          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}

        </select>

      </div>

    </section>
  );
};
