import React from 'react';
import { ChevronLeft, ChevronRight } from "lucide-react";

export const CalendarNavigation = ( {currentDate, onPreviousMonth, onNextMonth, onToday}) => {
   const monthLabel = currentDate.toLocaleDateString(
    "pt-BR",
    {
      month: "long",
      year: "numeric"
    }
  );

  return (
    <div className="flex items-center justify-between gap-3 flex-wrap">



      <h2 className="text-lg md:text-xl font-semibold capitalize">
        {monthLabel}
      </h2>

      <div className="flex items-center gap-2">

        <button
          type="button"
          onClick={onToday}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
        >
          Hoje
        </button>

        <button
          type="button"
          onClick={onPreviousMonth}
          aria-label="Mês anterior"
          className="border border-gray-200 rounded-lg p-2 hover:bg-gray-50 cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          type="button"
          onClick={onNextMonth}
          aria-label="Próximo mês"
          className="border border-gray-200 rounded-lg p-2 hover:bg-gray-50 cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>

      </div>

    </div>
  )
}
