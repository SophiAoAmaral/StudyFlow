import React from 'react'
import { TaskHeader } from './TaskItems/TaskHeader'
import { useState, useEffect } from 'react';
import { LoaderCircle } from "lucide-react";
import { TaskFilters } from "./TaskItems/TaskFilters";
import { getSubjects } from "../../services/subjectsService";
import { TaskBoard } from './TaskItems/TaskBoard';
import { TaskModal } from './TaskItems/TaskModal';
import { getTasks , updateTaskStatus, deleteTask} from '../../services/taskServices';
import { useNotifications } from './Notication/NotificationContext';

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
  const [selectedTask, setSelectedTask] = useState(null);
  const {refreshNotifications } = useNotifications();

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
  const validStatuses = [
    "pending",
    "in_progress",
    "completed"
  ];

  setSelectedTask(null);

  setInitialStatus(
    validStatuses.includes(status) ? status : "pending"
  );

  setIsModalOpen(true);
};

const handleCloseModal = () => {
  setIsModalOpen(false);
  setSelectedTask(null);
};

const handleTaskCreated = async () => {
  setMessage("Tarefa cadastrada com sucesso!");

  await loadTasks();

  setTimeout(() => {
    setMessage("");
  }, 3000);
};

const handleToggleTask = async (task) => {
  const newStatus = task.status === "completed"
    ? "pending"
    : "completed";

  try {
    await updateTaskStatus(task.id, newStatus);

    await loadTasks();

  } catch (error) {
    console.error(error);
    alert("Não foi possível atualizar a tarefa.");
  }
};

const handleMoveTask = async (task, newStatus) => {

  if (task.status === newStatus) return;

  try {
    await updateTaskStatus(task.id, newStatus);
    await refreshNotifications();
    await loadTasks();

    setMessage(
      selectedTask
        ? "Tarefa atualizada com sucesso!"
        : "Tarefa cadastrada com sucesso!",
    );

    setTimeout(() => {
      setMessage("");
    }, 3000);

  } catch (error) {
    console.error(error);
    alert("Não foi possível movimentar a tarefa.");
  }
};
const handleEditTask = (task) => {
  setSelectedTask(task);
  setIsModalOpen(true);
};

const handleDeleteTask = async (task) => {
  const confirmDelete = window.confirm(
    `Deseja realmente excluir a tarefa "${task.title}"?`
  );

  if (!confirmDelete) return;

  try {
    await deleteTask(task.id);
    await refreshNotifications();
    await loadTasks();

    setMessage("Tarefa excluída com sucesso!");

    setTimeout(() => {
      setMessage("");
    }, 3000);

  } catch (error) {
    console.error(error);
    alert("Não foi possível excluir a tarefa.");
  }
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
     {loading ? (
  <div className="flex flex-col items-center justify-center py-20 gap-3">
    <LoaderCircle
      size={32}
      className="animate-spin text-primary"
    />

    <p className="text-sm text-gray-500">
      Carregando tarefas...
    </p>
  </div>
) : error ? (
  <p className="text-center text-red-500 mt-10">
    Não foi possível carregar as tarefas.
  </p>
) : (
  <TaskBoard
    tasks={filteredTasks}
    onAddTask={handleAddTask}
    onToggleTask={handleToggleTask}
    onMoveTask={handleMoveTask}
    onEditTask={handleEditTask}
    onDeleteTask={handleDeleteTask}
  />
)}
      {isModalOpen && (
        <TaskModal
          task={selectedTask}
          onClose={handleCloseModal}
          subjects={subjects}
          initialStatus={initialStatus}
          onSuccess={handleTaskCreated}
        />
      )}
    </div>
  );
}
