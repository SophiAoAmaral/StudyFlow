import React from "react";

export const TimerSubjectSelector = ({
  subjects,
  selectedSubject,
  setSelectedSubject,
  loading,
  error,
  disabled
}) => {
  return (
    <div className="w-full max-w-xl mx-auto">

      <h2 className="text-sm font-medium text-gray-700 mb-3">
        Matéria da sessão
      </h2>

      {loading ? (
        <p className="text-sm text-gray-400">
          Carregando matérias...
        </p>
      ) : error ? (
        <p className="text-sm text-red-500">
          {error}
        </p>
      ) : subjects.length === 0 ? (
        <p className="text-sm text-gray-400">
          Cadastre uma matéria para iniciar seus estudos.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">

          {subjects.map((subject) => (
            <button
                key={subject.id}
                type="button"
                disabled={disabled}
                onClick={() => setSelectedSubject(subject)}
                aria-pressed={selectedSubject?.id === subject.id}
                className={`flex items-center gap-2 border rounded-lg p-3 text-xs text-left cursor-pointer transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${
                    selectedSubject?.id === subject.id
                    ? "border-primary bg-indigo-50"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
                >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: subject.color }}
              />

              <span className="break-words">
                {subject.name}
              </span>

            </button>
          ))}

        </div>
      )}

    </div>
  );
};