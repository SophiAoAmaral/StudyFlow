import React from 'react'
import { SubjectsHeader } from './SubjectsItems/SubjectsHeader'
import { useState, useEffect } from 'react'
import { SubjectFilters } from './SubjectsItems/SubjectFilters';
import { SubjectCards } from './SubjectsItems/SubjectCards';
import { SubjectModal } from './SubjectsItems/SubjectModal';
import { getSubjects,  deleteSubject } from '../../services/subjectsService';

export const Materias = () => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedSubject, setSelectedSubject] = useState(null);
  const isEditing = Boolean(selectedSubject);
   

   const loadSubjects = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getSubjects();
      setSubjects(data);

    } catch (error) {
      setError("Erro ao carregar matérias");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const handleSubjectCreated = async () => {
    await loadSubjects();
    isEditing ? setMessage("Matéria editada com sucesso!") :  setMessage("Matéria cadastrada com sucesso!");



    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const handleEditSubject = (subject) => {
  setSelectedSubject(subject);
  setIsModalOpen(true);
};

const handleAddSubject = () => {
  setSelectedSubject(null);
  setIsModalOpen(true);
};

const handleDeleteSubject = async (subject) => {
  const confirmDelete = window.confirm(
    `Deseja realmente excluir a matéria ${subject.name}?`,
  );

  if (!confirmDelete) return;

  try {
    await deleteSubject(subject.id);

    await loadSubjects();

    setMessage("Matéria excluída com sucesso!");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  } catch (error) {
    console.error(error);
    alert("Não foi possível excluir a matéria.");
  }
};

  useEffect(() => {
    loadSubjects();
  }, []);
  return (
    <div>
      <SubjectsHeader  onAddSubject={handleAddSubject} />
      <SubjectFilters
        search={search}
        setSearch={setSearch}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      {message && (
        <div className="fixed top-35 left-18 md:left-[50%]  z-50 bg-green-600 text-white px-5 py-3 rounded-lg shadow-lg mb-3">
          {message}
        </div>
      )}
      <SubjectCards subjects={subjects} onEdit={handleEditSubject}   onDelete={handleDeleteSubject} loading={loading}/>
      {isModalOpen && (
        <SubjectModal
          isEditing={isEditing}
          subject={selectedSubject}
          onClose={() => setIsModalOpen(false)}
          onSuccess={handleSubjectCreated}
        />
      )}
    </div>
  );
}
