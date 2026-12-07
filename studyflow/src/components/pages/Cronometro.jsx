import React from 'react'
import { TimerHeader } from './Cronometro/TimerItems/TimerHeader'
import { TimerMode } from './Cronometro/TimerItems/TimerMode'
import { TimerClock } from './Cronometro/TimerItems/TimerClock';
import { useState, useEffect } from "react";
import { getSubjects } from "../../services/subjectsService";
import { TimerSubjectSelector } from './Cronometro/TimerItems/TimerSubjectSelector';
import { TimerNotes } from './Cronometro/TimerItems/TimerNotes';

export const Cronometro = () => {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [accumulatedTime, setAccumulatedTime] = useState(0);
  const [notes, setNotes] = useState("");

  const loadSubjects = async () =>{
    try{
      setLoading(true);
      setError("")
      const data = await getSubjects();
      setSubjects(data)
    }catch(err){
      console.error(err);
      setError("Não foi possível carregar as matérias.");

    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSubjects();
  }, []);
  useEffect(() => {
  if (!isRunning || startTime === null) return;

  const interval = setInterval(() => {
    const currentTime = Date.now();
    const difference = currentTime - startTime;
    const totalTime = accumulatedTime + difference;
    setElapsedSeconds(Math.floor(totalTime / 1000));
  }, 1000);

  return () => clearInterval(interval);

}, [isRunning, startTime, accumulatedTime]);

  const handleStart = () => {
    if (!selectedSubject || isRunning) return;

    setStartTime(Date.now());
    setIsRunning(true);
    setHasStarted(true);
  };

  const handlePause = () => {
  if (!isRunning || startTime === null) return;

  const currentTime = Date.now();

  const totalTime =
    accumulatedTime + (currentTime - startTime);

  setAccumulatedTime(totalTime);
  setElapsedSeconds(Math.floor(totalTime / 1000));

  setIsRunning(false);
  setStartTime(null);
};
 

const handleCancel = () => {
  const confirmed = window.confirm(
    "Deseja cancelar a sessão de estudos?"
  );

  if (!confirmed) return;

  resetTimer();
};

const handleFinish = () => {
  if (!hasStarted) return;

  const totalTime =
    isRunning && startTime !== null
      ? accumulatedTime + (Date.now() - startTime)
      : accumulatedTime;

  const durationMinutes = Math.floor(totalTime / 60000);

  if (durationMinutes < 1) {
    alert("Estude pelo menos um minuto para salvar a sessão.");
    return;
  }

const sessionData = {
  subject_id: selectedSubject.id,
  duration_minutes: durationMinutes,
  studied_at: new Date().toISOString(),
  notes: notes.trim() || null
};

  resetTimer();
};

const resetTimer = () => {
  setElapsedSeconds(0);
  setAccumulatedTime(0);
  setIsRunning(false);
  setHasStarted(false);
  setStartTime(null);
  setNotes("");
};
  return (

  <div className="flex flex-col gap-6">

    <TimerHeader />

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

      <div className="xl:col-span-2 min-w-0 bg-white border border-gray-200 rounded-xl p-4 md:p-6 flex flex-col gap-6">

        <TimerMode />

        <TimerSubjectSelector
          subjects={subjects}
          selectedSubject={selectedSubject}
          setSelectedSubject={setSelectedSubject}
          loading={loading}
          error={error}
          disabled={hasStarted}
        />

        <TimerClock
          selectedSubject={selectedSubject}
          elapsedSeconds={elapsedSeconds}
          isRunning={isRunning}
          hasStarted={hasStarted}
          onStart={handleStart}
          onPause={handlePause}
          onFinish={handleFinish}
          onCancel={handleCancel}
        />
        <TimerNotes notes={notes} setNotes={setNotes} />

      </div>

      {/* Futuro histórico de sessões */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 md:p-6">

      </div>

    </div>

  </div>
);
}
