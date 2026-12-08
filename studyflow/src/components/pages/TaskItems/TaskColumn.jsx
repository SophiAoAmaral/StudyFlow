import React from 'react'
import { Plus } from "lucide-react";
import { TaskCard } from './TaskCard';

export const TaskColumn = ({ column, tasks, onAddTask ,  onToggleTask, onMoveTask, onEditTask,onDeleteTask}) => {
  
   return (
     <div className="bg-white  border border-black/10 rounded-xl p-4 min-w-0 min-h-48">
       <div className="flex items-center gap-2">
         <div
           className="w-2.5 h-2.5 rounded-full"
           style={{ backgroundColor: column.color }}
         />

         <h3 className="text-sm font-semibold text-gray-700">{column.title}</h3>

         <span className="bg-gray-200 rounded-md px-2 py-1 text-xs">
           {tasks.length}
         </span>
       </div>

       <div className="flex flex-col gap-3 mt-4">
        {tasks.length === 0 ? (
            <div className="text-center py-8">
                <p className="text-sm text-gray-400">
                Nenhuma tarefa
                </p>
            </div>
            ) : (
            tasks.map((task) => (
                <TaskCard
                key={task.id}
                task={task}
                onToggleTask={onToggleTask}
                onMoveTask={onMoveTask}
                onEditTask={onEditTask}
                onDeleteTask={onDeleteTask}
                />
            ))
            )}
       </div>

       <button
         type="button"
         className="flex items-center justify-center gap-2 w-full mt-4 p-3 border border-dashed border-gray-300 rounded
         -lg text-sm text-gray-500 hover:bg-gray-200 cursor-pointer"
         onClick={() => onAddTask(column.status)}
       >
         <Plus size={16} />
         Adicionar tarefa
       </button>
     </div>
   );
}
