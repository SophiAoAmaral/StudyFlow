import { createContext, useEffect, useState,  useContext } from "react";
import { createStudySession } from "../services/studySessionsService";


const TimerContext = createContext(null);


export const TimerProvider = ({children}) =>{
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


      const handleStart = () => {
       if (!selectedSubject || isRunning || saving) return;

        setStartTime(Date.now());
        setIsRunning(true);
        setHasStarted(true);
      };

      const handlePause = () => {
        if (!isRunning || startTime === null) return;

        const currentTime = Date.now();

        const totalTime = accumulatedTime + (currentTime - startTime);

        setAccumulatedTime(totalTime);
        setElapsedSeconds(Math.floor(totalTime / 1000));

        setIsRunning(false);
        setStartTime(null);
      };

      const handleCancel = () => {
        const confirmed = window.confirm(
          "Deseja cancelar a sessão de estudos?",
        );

        if (!confirmed) return;
        if (saving) return;

        resetTimer();
      };

      const handleFinish = async () => {
  if (!hasStarted || !selectedSubject || saving) return;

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

    setTimeout(() => {
      setMessage("");
    }, 3000);

  } catch (err) {
    console.error(err);

    setSessionError(
      "Não foi possível salvar a sessão. Tente novamente."
    );

  } finally {
    setSaving(false);
  }
};

      const resetTimer = () => {
        setElapsedSeconds(0);
        setAccumulatedTime(0);
        setIsRunning(false);
        setHasStarted(false);
        setStartTime(null);
        setNotes("");
      };


    useEffect(()=>{
        if(!isRunning || startTime === null) return;
        const interval = setInterval(() =>{
            const totalTimme = accumulatedTime + (Date.now() - startTime);
            setElapsedSeconds(Math.floor(totalTimme / 1000))
        },1000);
        return () => clearInterval(interval)
    }, [isRunning, startTime, accumulatedTime]);

    return(
        <TimerContext.Provider value={{selectedSubject, setSelectedSubject, elapsedSeconds, setElapsedSeconds, isRunning, setIsRunning, hasStarted, setHasStarted,  startTime,  setStartTime, accumulatedTime, setAccumulatedTime,   notes, setNotes, handleStart, handlePause, handleCancel , handleFinish,   saving,  message, sessionError, sessionVersion}}>
            {children}
        </TimerContext.Provider>
    )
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