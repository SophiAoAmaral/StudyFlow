export const saveTimer = (userId, timerData) => {
  localStorage.setItem(
    `studyflow_timer_${userId}`,
    JSON.stringify(timerData)
  );
};

export const getSavedTimer = (userId) => {
  try {
    const data = localStorage.getItem(
      `studyflow_timer_${userId}`
    );

    return data ? JSON.parse(data) : null;

  } catch (error) {
    console.error("Erro ao recuperar cronômetro:", error);
    return null;
  }
};

export const clearSavedTimer = (userId) => {
  localStorage.removeItem(
    `studyflow_timer_${userId}`
  );
};