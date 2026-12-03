import React from 'react'
import { TaskHeader } from './TaskItems/TaskHeader'
import { useState, useEffect } from 'react';
import { TaskFilters } from "./TaskItems/TaskFilters";

export const Tarefas = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const loadTasks = async () => {
  try {
    setLoading(true);
    setError(null);

    const data = await getTasks();
    setTasks(data);

  } catch (error) {
    setError("Erro ao carregar tarefas");
    console.error(error);

  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  loadTasks();
}, []);
  return (
    <div>
      <TaskHeader tasks={tasks} />

      <TaskFilters
        tasks={tasks}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        search={search}
        setSearch={setSearch}
      />
    </div>
  );
}
