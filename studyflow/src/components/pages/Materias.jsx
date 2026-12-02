import React from 'react'
import { SubjectsHeader } from './SubjectsItems/SubjectsHeader'
import { useState, useEffect } from 'react'
import { SubjectFilters } from './SubjectsItems/SubjectFilters';
import { SubjectCards } from './SubjectsItems/SubjectCards';

export const Materias = () => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  useEffect(() => {
    loadSubjects();
  }, []);
  return (
    <div>
      <SubjectsHeader/>
      <SubjectFilters search={search} setSearch={setSearch} sortBy={sortBy} setSortBy={setSortBy}/>
      <SubjectCards subjects={subjects}/>
    </div>
  )
}
