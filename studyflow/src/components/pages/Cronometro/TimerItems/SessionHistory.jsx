import React from 'react'

export const SessionHistory = ({sessions = [], loading, error}) => {
    const today = new Date().toDateString();
    const todaySessions = sessions.filter(
    (session) =>
        new Date(session.studied_at).toDateString() === today
    );
    const todayMinutes = todaySessions.reduce(
    (total, session) => total + session.duration_minutes,
    0
    );
    const hours = Math.floor(todayMinutes / 60);
    const minutes = todayMinutes % 60;
    const totalTodaySessions = todaySessions.length;

    const groupedSessions = sessions.reduce((groups, session) => {
    const date = new Date(session.studied_at).toDateString();

    if (!groups[date]) {
        groups[date] = [];
    }

    groups[date].push(session);

    return groups;

    }, {});


    const formatDate = (date) => {
  const today = new Date();

  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date === today.toDateString()) {
    return "Hoje";
  }

  if (date === yesterday.toDateString()) {
    return "Ontem";
  }

  return new Date(date).toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "numeric",
    month: "short"
  });
};

const formatDuration = (totalMinutes) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return hours > 0
    ? `${hours}h ${minutes}min`
    : `${minutes}min`;
};
  return (
    <div>
    <div className="grid grid-cols-2 gap-3">

  <div className="bg-gray-50 rounded-lg p-3">
    <p className="text-xs text-gray-500">Hoje</p>

    <h3 className="text-xl font-bold text-gray-800">
      {loading ? "..." : error ? "—" : `${hours}h ${minutes}min`}
    </h3>
  </div>

  <div className="bg-gray-50 rounded-lg p-3">
    <p className="text-xs text-gray-500">
      Sessões hoje
    </p>

    <h3 className="text-xl font-bold text-gray-800">
      {loading ? "..." : error ? "—" : totalTodaySessions}
    </h3>
  </div>

</div>

{error && (
  <p className="text-sm text-red-500">{error}</p>
)}

<div className="flex flex-col gap-5">

  {loading ? (
    <p className="text-sm text-gray-400 text-center py-6">
      Carregando sessões...
    </p>

  ) : error ? (
    <p className="text-sm text-red-500">
      {error}
    </p>

  ) : sessions.length === 0 ? (
    <p className="text-sm text-gray-400 text-center py-6">
      Nenhuma sessão registrada.
    </p>

  ) : (

    Object.entries(groupedSessions).map(([date, items]) => (

      <div key={date} className='mt-5'>

        <h3 className="text-xs font-medium text-gray-500 uppercase mb-3">
          {formatDate(date)}
        </h3>

        <div className="flex flex-col">

          {items.map((session) => (

            <div
              key={session.id}
              className="flex items-center justify-between gap-3 py-3 border-b border-gray-100"
            >

              <div className="flex items-center gap-3 min-w-0">

                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{
                    backgroundColor:
                      session.subjects?.color || "#6366f1"
                  }}
                />

                <div className="min-w-0">

                  <h4 className="text-sm font-medium text-gray-800 break-words">
                    {session.subjects?.name || "Sem matéria"}
                  </h4>

                  <p className="text-xs text-gray-500 break-words">

                    {new Date(session.studied_at)
                      .toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit"
                      })}

                    {session.notes && ` · ${session.notes}`}

                  </p>

                </div>

              </div>

              <span className="text-sm font-semibold text-gray-700 shrink-0">
                {formatDuration(session.duration_minutes)}
              </span>

            </div>

          ))}

        </div>

      </div>

    ))
  )}

</div>

</div>
  )
}
