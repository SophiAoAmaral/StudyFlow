import React from "react";
import { useState, useEffect } from "react";
import { getWeeklyStudyHours } from "../../../services/dashboardService";
import { BarChart,  Bar,  XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip} from "recharts";
export const StudyChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const loadStudyHours = async () => {
      try {
        const result = await getWeeklyStudyHours();
        setData(result);
      } catch (err) {
        setError("Erro ao carregar gráfico");
      } finally {
        setLoading(false);
      }
    };
    loadStudyHours();
  }, []);

  const maxHours = Math.max(2, ...data.map((item) => item.hours));

  const maxAxis = Math.ceil(maxHours / 0.5) * 0.5;

  const ticks = Array.from(
    { length: maxAxis / 0.5 + 1 },
    (_, index) => index * 0.5
  );

  const formatTime = (value) => {
  const hours = Math.floor(value);
  const minutes = Math.round((value % 1) * 60);

  if (value === 0) return "0";
  if (hours === 0) return `${minutes}min`;
  if (minutes === 0) return `${hours}h`;

  return `${hours}h${minutes}`;
};
  return (
    <article className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="text-xl font-bold">Horas estudadas por dia</h2>
      <div className="w-full h-64 mt-5">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              fontSize={12}
            />
            <YAxis
              domain={[0, maxAxis]}
              ticks={ticks}
              tickFormatter={formatTime}
              axisLine={false}
              tickLine={false}
              width={50}
            />
            <Tooltip
              formatter={(value) => {
                const hours = Math.floor(value);
                const minutes = Math.round((value - hours) * 60);

                return [`${hours}h ${minutes}min`, "Tempo estudado"];
              }}
            />
            <Bar dataKey="hours" fill="#6366f1"  radius={[5, 5, 0, 0]}  maxBarSize={40}/>
            <CartesianGrid
              vertical={false}
              stroke="#e5e7eb"
              strokeDasharray="3 3"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
};
