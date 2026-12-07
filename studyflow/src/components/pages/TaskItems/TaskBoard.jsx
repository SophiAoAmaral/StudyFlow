import React from 'react'
import { TaskColumn } from './TaskColumn';

export const TaskBoard = ({tasks, onAddTask, onToggleTask, onMoveTask , onEditTask,onDeleteTask}) => {
    const columns = [
        {
      title: "Pendentes",
      status: "pending",
      color: "#9ca3af"
    },
    {
      title: "Em andamento",
      status: "in_progress",
      color: "#6366f1"
    },
    {
      title: "Concluídas",
      status: "completed",
      color: "#10b981"
    }
    ]
 return (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">

    {columns.map((column) => {

      const columnTasks = tasks.filter(
        (task) => task.status === column.status
      );

      return (
        <TaskColumn key={column.status}
        column={column}
        tasks={columnTasks}
        onAddTask={onAddTask}
        onToggleTask={onToggleTask}
        onMoveTask={onMoveTask} 
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}/>
      );
    })}

  </div>
);
}
