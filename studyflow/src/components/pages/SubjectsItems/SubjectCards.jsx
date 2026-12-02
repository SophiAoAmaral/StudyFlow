import { SubjectCard } from "./SubjectCard";

export const SubjectCards = ({ subjects }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

      {subjects.map((subject) => (
        <SubjectCard
          key={subject.id}
          subject={subject}
        />
      ))}

    </div>
  );
};