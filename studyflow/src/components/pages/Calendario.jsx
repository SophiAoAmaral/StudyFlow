import React from 'react'
import {CalendarHeader} from '../pages/Calendar/CalendarHeader'
import { useState, useEffect } from 'react'
import { CalendarNavigation } from './Calendar/CalendarNavigation';
import { CalendarGrid } from './Calendar/CalendarGrid';
import { getTasks } from '../../services/taskServices';
import {getSubjects} from '../../services/subjectsService'
import { TaskModal } from './TaskItems/TaskModal';

export const Calendario = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subjects, setSubjects] = useState([]);

  const loadSubjects = async () => {
  try {
    const data = await getSubjects();
    setSubjects(data);
  } catch (err) {
    console.error(err);
  }
};

  const loadTasks = async () =>  {
    try{
      setLoading(true);
      setError("")
      const data = await getTasks()
      setTasks(data);
    }catch(err){
      console.error(err);
      setError("Não foi possível carregar as tarefas.");
    }finally {
    setLoading(false);
  }
  }

  const handlePreviousMonth = () => {
  setCurrentDate((prev) =>
    new Date(
      prev.getFullYear(),
      prev.getMonth() - 1,
      1
    )
  );
};

const handleNextMonth = () => {
  setCurrentDate((prev) =>
    new Date(
      prev.getFullYear(),
      prev.getMonth() + 1,
      1
    )
  );
};

const handleToday = () => {
  const today = new Date();

  setCurrentDate(today);
  setSelectedDate(today);
};

const handleSelectDate = (date) => {
  setSelectedDate(date);
  setIsModalOpen(true);
};

const handleTaskCreated = async () => {
  setIsModalOpen(false);
  await loadTasks();
};

useEffect(() => {
  loadTasks();
   loadSubjects();
}, []);
  return (
    <div>
      <CalendarHeader/>
      <div className='bg-white border border-gray-200 rounded-xl p-4 md:p-6 flex flex-col gap-5'>
        <CalendarNavigation currentDate={currentDate} onPreviousMonth={handlePreviousMonth} onNextMonth={handleNextMonth} onToday={handleToday}/>
        <CalendarGrid currentDate={currentDate}  selectedDate={selectedDate}  onSelectDate={handleSelectDate}  tasks={tasks}/>
        </div>


     {isModalOpen && (
      <TaskModal
        onClose={() => setIsModalOpen(false)}
        subjects={subjects}
        initialStatus="pending"
        initialDueDate={selectedDate.toLocaleDateString("sv-SE")}
        onSuccess={loadTasks}
      />
)}

    </div>
  )
}
