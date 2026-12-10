import React from 'react'
import { Link } from "react-router";
import { ArrowRight, Timer } from "lucide-react";
import { useTimer } from '../contexts/TimerContext';

export const ActiveTimer = () => {
    const {elapsedSeconds, selectedSubject, hasStarted, isRunning} = useTimer();
    if (!hasStarted) return null;

    const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return [hours, minutes, seconds]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");
  };

  return (
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 flex flex-col gap-3 mt-5">

      <div className="flex items-center gap-2">

        <span
          className={`w-2 h-2 rounded-full ${
            isRunning
              ? "bg-green-500 animate-pulse"
              : "bg-amber-500"
          }`}
        />

        <p className="text-xs font-medium text-indigo-600">
          {isRunning ? "Sessão em andamento" : "Sessão pausada"}
        </p>

      </div>

      <div className="flex items-center gap-2 text-indigo-700">

        <Timer size={20} />

        <h3 className="text-2xl font-bold tabular-nums">
          {formatTime(elapsedSeconds)}
        </h3>

      </div>

      <p className="text-xs text-gray-500 truncate">
        {selectedSubject?.name}
      </p>

      <Link
        to="/cronometro"
        className="flex items-center justify-between bg-primary text-white rounded-lg p-2.5 text-xs font-medium"
      >
        Voltar ao cronômetro
        <ArrowRight size={14} />
      </Link>

    </div>
  )
}
