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
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="font-semibold">Metas da semana</h2>

      {goals.length === 0 ? (
        <p>Nenhuma meta cadastrada</p>
      ) : (
        <div className="flex flex-col gap-4">
          {goals.map((goal) => (
            <div key={goal.id}>
              <h3>{goal.title}</h3>
              <p>{goal.progress}%</p>
              <div className="w-full h-2 bg-gray-200 rounded-full">
                <div
                  className="h-full bg-indigo-500 rounded-full"
                  style={{
                    width: `${Math.min(goal.progress, 100)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
