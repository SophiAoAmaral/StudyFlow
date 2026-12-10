import React from 'react'
import { TimerHeader } from './Cronometro/TimerItems/TimerHeader'
import { TimerMode } from './Cronometro/TimerItems/TimerMode'
import { TimerClock } from './Cronometro/TimerItems/TimerClock';
import { useState, useEffect } from "react";
import { getSubjects } from "../../services/subjectsService";
import { TimerSubjectSelector } from './Cronometro/TimerItems/TimerSubjectSelector';
import { TimerNotes } from './Cronometro/TimerItems/TimerNotes';
import { getStudySessions } from '../../services/studySessionsService';
import { SessionHistory } from './Cronometro/TimerItems/SessionHistory';
import { useTimer } from '../../contexts/TimerContext';

export const Cronometro = () => {
  const { selectedSubject,  setSelectedSubject, elapsedSeconds, isRunning, hasStarted, notes, setNotes, handleStart, handlePause, handleFinish, handleCancel, saving,  message,  sessionError, sessionVersion,
  } = useTimer();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sessions, setSessions] = useState([]);
  const [loadingSessions, setLoadingSessions] = useState(true);
  const [historyError, setHistoryError] = useState("");

  const loadSessions = async () => {
  try {
    setLoadingSessions(true);
    setHistoryError("");

    const data = await getStudySessions();

    setSessions(data);

  } catch (err) {
    console.error(err);
    setHistoryError("Não foi possível carregar o histórico.");

  } finally {
    setLoadingSessions(false);
  }
};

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
  loadSessions();
}, [sessionVersion]);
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
          saving={saving}
        />

        {message && (
          <p
            role="status"
            className="text-sm text-green-600 text-center"
          >
            {message}
          </p>
        )}

        {sessionError && (
          <p
            role="alert"
            className="text-sm text-red-500 text-center"
          >
            {sessionError}
          </p>
        )}
        <TimerNotes notes={notes} setNotes={setNotes} />

      </div>

     
      <div className="bg-white border border-gray-200 rounded-xl p-4 md:p-6">
        <SessionHistory sessions={sessions} loading={loadingSessions} error={historyError}/>
      </div>

    </div>

  </div>
);
}
