import React from 'react'
import { useState, useEffect } from "react";
import { getWeeklyGoals } from "../../../services/dashboardService";

export const WeeklyGoals = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  const loadGoals = async () => {
    try {
      const data = await getWeeklyGoals();

      setGoals(data);
      console.log(data);

    } catch (err) {
      setError("Erro ao carregar metas");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  loadGoals();
}, []);
const formatMinutes = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return remainingMinutes === 0
    ? `${hours}h`
    : `${hours}h ${remainingMinutes}min`;
};

const formatGoal = (goal) => {
  if (goal.type === "study_minutes") {
    return `${formatMinutes(goal.currentValue)} / ${formatMinutes(goal.target_value)}`;
  }

  if (goal.type === "completed_tasks") {
    return `${goal.currentValue} / ${goal.target_value} tarefas`;
  }

  if (goal.type === "study_sessions") {
    return `${goal.currentValue} / ${goal.target_value} sessões`;
  }

  return "";
};
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="font-semibold mb-4">Metas da semana</h2>

      {goals.length === 0 ? (
        <p>Nenhuma meta cadastrada</p>
      ) : (
        <div className="flex flex-col gap-4">
          {goals.map((goal) => (
            <div key={goal.id}>
              <div className="flex justify-between gap-2 mb-2">
                <h3 className="text-sm">{goal.title}</h3>
                <p className="text-xs">{goal.progress}%</p>
              </div>

              <div className="w-full h-2 bg-gray-200 rounded-full">
                <div
                  className={`h-full rounded-full ${
                    goal.progress >= 100 ? "bg-emerald-500" : "bg-indigo-500"
                  }`}
                  style={{
                    width: `${Math.min(goal.progress, 100)}%`,
                  }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-2">{formatGoal(goal)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
