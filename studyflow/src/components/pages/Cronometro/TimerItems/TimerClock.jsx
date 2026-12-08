import {Play, Pause, Square, RotateCcw, LoaderCircle} from "lucide-react";

export const TimerClock = ({
  selectedSubject,
  elapsedSeconds,
  isRunning,
  hasStarted,
  onStart,
  onPause,
  onFinish,
  onCancel,
  saving
}) => {

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);

    const minutes = Math.floor(
      (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;

    return [
      hours,
      minutes,
      seconds
    ]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");
  };

  const statusText = isRunning
    ? "Estudando"
    : hasStarted
      ? "Sessão pausada"
      : "Pronto para começar";

  const progress = (elapsedSeconds % 60) / 60;

  const radius = 116;

  const circumference = 2 * Math.PI * radius;

  const strokeOffset =
    circumference * (1 - progress);

  return (
    <div className="flex flex-col items-center gap-6 py-4">

      {/* Círculo do cronômetro */}

      <div className="relative w-56 h-56 md:w-72 md:h-72">

        <svg
          viewBox="0 0 250 250"
          className="w-full h-full -rotate-90"
        >


          <circle
            cx="125"
            cy="125"
            r={radius}
            fill="none"
            stroke="#f0f1f3"
            strokeWidth="8"
          />
          <circle
            cx="125"
            cy="125"
            r={radius}
            fill="none"
            stroke={selectedSubject?.color || "#6366f1"}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeOffset}
            className="transition-all duration-500"
          />

          <circle
            cx="241"
            cy="125"
            r="4"
            fill={selectedSubject?.color || "#6366f1"}
          />

        </svg>


        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">

          <div className="flex items-center gap-2">

            <span
              className={`w-2 h-2 rounded-full ${
                isRunning
                  ? "bg-green-500 animate-pulse"
                  : hasStarted
                    ? "bg-yellow-500"
                    : "bg-gray-400"
              }`}
            />

            <p className="text-xs text-gray-500">
              {statusText}
            </p>

          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 tabular-nums">
            {formatTime(elapsedSeconds)}
          </h1>

          <p className="text-xs text-gray-500 text-center px-6">
            {selectedSubject?.name || "Selecione uma matéria"}
          </p>

        </div>

      </div>

      <div className="flex flex-wrap justify-center gap-3">

        {!isRunning ? (

          <button
            type="button"
            onClick={onStart}
            disabled={!selectedSubject || saving}
            className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play size={16} />

            {hasStarted ? "Continuar" : "Iniciar"}

          </button>

        ) : (

          <button
            type="button"
            onClick={onPause}
            className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl cursor-pointer"
          >
            <Pause size={16} />
            Pausar
          </button>

        )}

        {hasStarted && (

          <>

            <button
              type="button"
              onClick={onFinish}
              disabled={saving}
              className="flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <LoaderCircle size={16} className="animate-spin" />
              ) : (
                <Square size={15} />
              )}

              {saving ? "Salvando..." : "Finalizar"}
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="flex items-center justify-center border border-gray-200 text-gray-500 px-4 py-3 rounded-xl hover:bg-gray-50 cursor-pointer"
              aria-label="Cancelar sessão"
              title="Cancelar sessão"
            >
              <RotateCcw size={18} />
            </button>

          </>

        )}

      </div>

    </div>
  );
};