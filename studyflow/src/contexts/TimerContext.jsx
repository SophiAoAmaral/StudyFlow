import {
  createContext,
  useEffect,
  useState,
  useContext
} from "react";

import { createStudySession } from "../services/studySessionsService";

import {
  saveTimer,
  getSavedTimer,
  clearSavedTimer
} from "../services/timerStorage";

import { supabase } from "../services/supabase";

const TimerContext = createContext(null);

export const TimerProvider = ({ children }) => {

  const [selectedSubject, setSelectedSubject] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [accumulatedTime, setAccumulatedTime] = useState(0);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [sessionError, setSessionError] = useState("");
  const [sessionVersion, setSessionVersion] = useState(0);
  const [userId, setUserId] = useState(null);
  const [isRestored, setIsRestored] = useState(false);



  const handleStart = () => {
    if (!isRestored || !selectedSubject || isRunning || saving) {
      return;
    }

    setStartTime(Date.now());
    setIsRunning(true);
    setHasStarted(true);
  };



  const handlePause = () => {
    if (!isRunning || startTime === null || saving) return;

    const currentTime = Date.now();

    const totalTime =
      accumulatedTime + (currentTime - startTime);

    setAccumulatedTime(totalTime);
    setElapsedSeconds(Math.floor(totalTime / 1000));

    setIsRunning(false);
    setStartTime(null);
  };


  const resetTimer = () => {
    setElapsedSeconds(0);
    setAccumulatedTime(0);
    setIsRunning(false);
    setHasStarted(false);
    setStartTime(null);
    setNotes("");
    setSessionError("");
  };



  const handleCancel = () => {
    if (saving || !isRestored) return;

    const confirmed = window.confirm(
      "Deseja cancelar a sessão de estudos?"
    );

    if (!confirmed) return;

    resetTimer();
  };



  const handleFinish = async () => {

    if (!isRestored || !hasStarted || !selectedSubject || saving) {
      return;
    }

    setSessionError("");
    setMessage("");

    const totalTime =
      isRunning && startTime !== null
        ? accumulatedTime + (Date.now() - startTime)
        : accumulatedTime;

    const durationMinutes = Math.floor(totalTime / 60000);

    if (durationMinutes < 1) {
      setSessionError(
        "Estude pelo menos um minuto para salvar a sessão."
      );
      return;
    }

    setAccumulatedTime(totalTime);
    setElapsedSeconds(Math.floor(totalTime / 1000));
    setIsRunning(false);
    setStartTime(null);
    setSaving(true);

    const sessionData = {
      subject_id: selectedSubject.id,
      duration_minutes: durationMinutes,
      studied_at: new Date().toISOString(),
      notes: notes.trim() || null
    };

    try {
      await createStudySession(sessionData);

      resetTimer();

      setSessionVersion((prev) => prev + 1);

      setMessage("Sessão de estudo salva com sucesso!");

    } catch (err) {
      console.error(err);

      setSessionError(
        "Não foi possível salvar a sessão. Tente novamente."
      );

    } finally {
      setSaving(false);
    }
  };



  useEffect(() => {

    if (!isRunning || startTime === null) return;

    const interval = setInterval(() => {

      const totalTime =
        accumulatedTime + (Date.now() - startTime);

      setElapsedSeconds(Math.floor(totalTime / 1000));

    }, 1000);

    return () => clearInterval(interval);

  }, [isRunning, startTime, accumulatedTime]);




  useEffect(() => {

    let active = true;

    const restoreTimer = async () => {
      try {
        const { data: { user }, error } =
          await supabase.auth.getUser();

        if (error) throw error;

        if (!active || !user) return;

        setUserId(user.id);

        const savedTimer = getSavedTimer(user.id);

        if (savedTimer) {

          setSelectedSubject(savedTimer.selectedSubject);
          setIsRunning(savedTimer.isRunning);
          setHasStarted(savedTimer.hasStarted);
          setStartTime(savedTimer.startTime);
          setAccumulatedTime(savedTimer.accumulatedTime);
          setNotes(savedTimer.notes || "");

          const totalTime =
            savedTimer.accumulatedTime +
            (
              savedTimer.isRunning &&
              savedTimer.startTime !== null
                ? Date.now() - savedTimer.startTime
                : 0
            );

          setElapsedSeconds(
            Math.floor(Math.max(0, totalTime) / 1000)
          );
        }

        setIsRestored(true);

      } catch (error) {
        console.error("Erro ao recuperar cronômetro:", error);

        if (active) {
          setSessionError(
            "Não foi possível recuperar o cronômetro."
          );
        }
      }
    };

    restoreTimer();

    return () => {
      active = false;
    };

  }, []);



  useEffect(() => {

    if (!userId || !isRestored) return;

    try {
      if (!hasStarted) {
        clearSavedTimer(userId);
        return;
      }

      const timerData = {
        selectedSubject,
        isRunning,
        hasStarted,
        startTime,
        accumulatedTime,
        notes
      };

      saveTimer(userId, timerData);

    } catch (error) {
      console.error("Erro ao persistir cronômetro:", error);
    }

  }, [
    userId,
    isRestored,
    selectedSubject,
    isRunning,
    hasStarted,
    startTime,
    accumulatedTime,
    notes
  ]);



  useEffect(() => {

    if (!message) return;

    const timeout = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timeout);

  }, [message]);



  return (
    <TimerContext.Provider
      value={{
        selectedSubject,
        setSelectedSubject,
        elapsedSeconds,
        setElapsedSeconds,
        isRunning,
        setIsRunning,
        hasStarted,
        setHasStarted,
        startTime,
        setStartTime,
        accumulatedTime,
        setAccumulatedTime,
        notes,
        setNotes,
        handleStart,
        handlePause,
        handleCancel,
        handleFinish,
        saving,
        message,
        sessionError,
        sessionVersion,
        isRestored
      }}
    >
      {children}
    </TimerContext.Provider>
  );
};



export const useTimer = () => {

  const context = useContext(TimerContext);

  if (!context) {
    throw new Error(
      "useTimer deve ser utilizado dentro do TimerProvider"
    );
  }

  return context;
};