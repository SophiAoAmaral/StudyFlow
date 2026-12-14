import React from "react";
import { X } from "lucide-react";
import { useState } from "react";
import {createTask, updateTask, updateTaskStatus} from "../../../services/taskServices"
import { useNotifications } from "../Notication/NotificationContext";

export const TaskModal = ({task, onClose, subjects, initialStatus, onSuccess, initialDueDate = "" }) => {
    const [title, setTitle] = useState(task?.title ?? "");
    const [description, setDescription] = useState(
    task?.description ?? ""
    );
    const [subjectId, setSubjectId] = useState(
    task?.subject_id ?? ""
    );
    const [dueDate, setDueDate] = useState(
      task?.due_date?.slice(0, 10) || initialDueDate
    );

      const validStatuses = [
      "pending",
      "in_progress",
      "completed"
    ];

    const [status, setStatus] = useState(
      validStatuses.includes(task?.status)
        ? task.status
        : validStatuses.includes(initialStatus)
          ? initialStatus
          : "pending"
    );
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const isEditing = Boolean(task);
    const {refreshNotifications } = useNotifications()

const handleSubmit = async (e) => {
  e.preventDefault();

  if (saving) return;

  setError("");

  if (!title.trim() || !subjectId) {
    setError("Preencha os campos obrigatórios.");
    return;
  }

  setSaving(true);

  const taskData = {
    title: title.trim(),
    description: description.trim(),
    subject_id: subjectId,
    due_date: dueDate || null,
    status: status
  };


  try {
    if (isEditing) {
      await updateTask(task.id, taskData);

      if (task.status !== status) {
        await updateTaskStatus(task.id, status);
      }

    } else {
      await createTask(taskData);
    }
    await refreshNotifications();
    await onSuccess();
    onClose();

  } catch (error) {
    console.error(error);
    setError("Não foi possível salvar a tarefa.");

  } finally {
    setSaving(false);
  }
};
  return (
    <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl max-h-[90dvh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">
            {isEditing ? "Editar tarefa" : "Nova tarefa"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 cursor-pointer"
            aria-label="Fechar modal"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-2">
          Organize suas atividades e acompanhe seu progresso.
        </p>
        <form className="flex flex-col gap-4 mt-6" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-medium">Título da tarefa *</label>

            <input
              type="text"
              placeholder="Ex: Estudar Big Data"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-3 mt-1"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium">Descrição (opcional)</label>

            <textarea
              placeholder="Adicione detalhes sobre a tarefa..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-3 mt-1 resize-none"
              rows={3}
            />
          </div>

          <div>
            <label className="text-sm font-medium">Matéria</label>

            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-3 mt-1"
              required
            >
              <option value="">Selecione uma matéria</option>

              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Prazo de entrega</label>

              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full min-w-0 border border-gray-200 rounded-lg p-3 mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Status</label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-3 mt-1"
              >
                <option value="pending">Pendente</option>
                <option value="in_progress">Em andamento</option>
                <option value="completed">Concluída</option>
              </select>
            </div>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-3 border-t border-gray-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-200 rounded-lg px-4 py-2 cursor-pointer"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={saving}
              className="bg-primary text-white rounded-lg px-4 py-2 cursor-pointer disabled:opacity-50"
            >
              {saving
                ? "Salvando..."
                : isEditing
                  ? "Salvar alterações"
                  : "Adicionar tarefa"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
