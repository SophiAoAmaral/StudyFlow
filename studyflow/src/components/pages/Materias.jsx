import React from 'react'
import { SubjectsHeader } from './SubjectsItems/SubjectsHeader'
import { useState } from 'react'
import { SubjectFilters } from './SubjectsItems/SubjectFilters';

export const Materias = () => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  return (
    <div>
      <SubjectsHeader/>
      <SubjectFilters search={search} setSearch={setSearch} sortBy={sortBy} setSortBy={setSortBy}/>
    </div>
  )
}
