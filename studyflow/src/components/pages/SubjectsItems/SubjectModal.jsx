import React from 'react'
import { X } from "lucide-react";
import { useState } from 'react';
import { createSubject,updateSubject } from '../../../services/subjectsService';

export const SubjectModal = ({ onClose, onSuccess, subject, isEditing }) => {
    const [name, setName] = useState(subject?.name ?? "");
    const [professor, setProfessor] = useState(subject?.professor ?? "");
    const [targetHours, setTargetHours] = useState(subject?.target_hours ?? "");
    const [color, setColor] = useState(subject?.color ?? "#6366f1");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("")
    

const handleSubmit = async (e) => {
  e.preventDefault();

  if (saving) return;

  setSaving(true);
  setError("");

  const subjectData = {
    name: name.trim(),
    professor: professor.trim(),
    target_hours: Number(targetHours),
    color: color
  };

  try {

    if (isEditing) {
      await updateSubject(subject.id, subjectData);
    } else {
      await createSubject(subjectData);
    }

    await onSuccess();

    onClose();

  } catch (error) {
    console.error(error);

    setError(
      isEditing
        ? "Não foi possível editar a matéria."
        : "Não foi possível cadastrar a matéria."
    );

  } finally {
    setSaving(false);
  }
};

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">
            {isEditing ? "Editar matéria" : "Nova matéria"}
         </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-2">
          Adicione uma nova disciplina ao seu semestre.
        </p>
        <form className="flex flex-col gap-4 mt-6" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-medium">Nome da matéria *</label>

            <input
              type="text"
              placeholder="Ex: Cálculo I"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-3 mt-1"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Professor(a) — opcional
            </label>

            <input
              type="text"
              placeholder="Ex: Helena Duarte"
              value={professor}
              onChange={(e) => setProfessor(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-3 mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Meta de horas no semestre
            </label>

            <input
              type="number"
              placeholder="Ex: 60"
              value={targetHours}
              onChange={(e) => setTargetHours(e.target.value)}
              min="0"
              className="w-full border border-gray-200 rounded-lg p-3 mt-1"
            />
          </div>
          <button type="submit" disabled={saving} className='cursor-pointer bg-primary text-white py-3 rounded-2xl font-semibold hover:bg-primary/70 transition'>
            {saving
                ? "Salvando..."
                : isEditing
                ? "Salvar alterações"
                : "Adicionar matéria"
            }
        </button>
        </form>
      </div>
    </div>
  );
}
