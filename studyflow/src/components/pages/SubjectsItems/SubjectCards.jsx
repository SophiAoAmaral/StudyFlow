import { SubjectCard } from "./SubjectCard";

export const SubjectCards = ({ subjects, onEdit, onDelete ,loading }) => {
  return (
     <div>
      {loading ? (

        <div className="text-center mt-10">
          Carregando matérias...
        </div>

      ) : subjects.length === 0 ? (

        <h1 className="text-center mt-10 md:mt-40 text-xl">
          Adicione novas matérias
        </h1>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-6">
          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>

      )}
    </div>
  );
};