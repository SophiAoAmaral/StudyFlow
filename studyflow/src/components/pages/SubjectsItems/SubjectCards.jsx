import { SubjectCard } from "./SubjectCard";

export const SubjectCards = ({ subjects, onEdit, onDelete  }) => {
  return (
    <div >
      {subjects.length === 0 ?(
        <h1 className="text-center md:mt-40 text-xl">Adicione novas materias</h1>
      ): (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-10">
        {subjects.map((subject) => (
        <SubjectCard
          key={subject.id}
          subject={subject}
          onEdit={onEdit}
          onDelete ={onDelete}
        />
      ))}
      </div>)
      }

    </div>
  );
};