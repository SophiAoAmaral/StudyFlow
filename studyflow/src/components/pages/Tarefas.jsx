import React from 'react'
import { TaskHeader } from './TaskItems/TaskHeader'
import { useState, useEffect } from 'react';
import { TaskFilters } from "./TaskItems/TaskFilters";
import { getSubjects } from "../../services/subjectsService";
import { TaskBoard } from './TaskItems/TaskBoard';
import { TaskModal } from './TaskItems/TaskModal';
import { getTasks } from '../../services/taskServices';

export const Tarefas = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [subjectFilter, setSubjectFilter] =  useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialStatus, setInitialStatus] = useState("pending");
  const [message, setMessage] = useState("");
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
  const loadSubjects = async () =>{
    try{
      const data = await getSubjects();
      setSubjects(data)
    }catch(error){
      console.error(error);
    }
  }





useEffect(() => {
  loadTasks();
  loadSubjects()
}, []);

  const filteredTasks = tasks.filter((task) =>{
    const matchesStatus = 
    statusFilter === "all" || task.status === statusFilter;

    const matchesSearch = 
    task.title.toLowerCase().includes(search.trim().toLowerCase());

    const matchesSubject =
    subjectFilter === "all" ||
    task.subject_id === subjectFilter;

    return matchesStatus && matchesSearch && matchesSubject;
  });

  const handleAddTask = (status = "pending") => {
  setInitialStatus(status);
  setIsModalOpen(true);
};

const handleCloseModal = () => {
  setIsModalOpen(false);
};
const handleTaskCreated = async () => {
  setMessage("Tarefa cadastrada com sucesso!");

  await loadTasks();

  setTimeout(() => {
    setMessage("");
  }, 3000);
};



  return (
    <div>
      <TaskHeader tasks={tasks}  onAddTask={() => handleAddTask()}/>

      <TaskFilters
        tasks={tasks}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        search={search}
        setSearch={setSearch}
        subjects={subjects}
        subjectFilter={subjectFilter}
        setSubjectFilter={setSubjectFilter}
      />
      {message && (
      <div
        role="status"
        className="fixed top-35 left-18 md:left-[50%]  z-50 bg-green-600 text-white px-5 py-3 rounded-lg shadow-lg mb-3"
      >
        {message}
      </div>
    )}
      <TaskBoard tasks={filteredTasks} onAddTask={() => handleAddTask()}/>
      {isModalOpen && (
        <TaskModal
          onClose={handleCloseModal}
          subjects={subjects}
          initialStatus={initialStatus}
          onSuccess={handleTaskCreated}
        />
      )}
    </div>
  );
}
