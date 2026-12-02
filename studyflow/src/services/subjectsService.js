import { supabase } from "./supabase";

export const getSubjects = async () => {
    const {data: {user}, error: authError} = await supabase.auth.getUser();
     if (authError || !user) {
    throw new Error("Usuário não autenticado");
  }
    const { data, error } = await supabase
        .from("subjects")
        .select(`
            *,
            tasks (
              id,
              status
            ),
            study_sessions (
              duration_minutes,
              studied_at
            )
          `)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    if (error) throw error;

    return data.map((subject) => {

  const studyMinutes = subject.study_sessions.reduce(
    (total, session) => total + session.duration_minutes,
    0
  );

  const openTasks = subject.tasks.filter(
    (task) => task.status !== "completed"
  ).length;

  return {
    ...subject,
    studyMinutes,
    openTasks
  };

});
}

export const createSubject = async (subject) => {
     const {data: {user}, error: authError} = await supabase.auth.getUser();
     if (authError || !user) {
    throw new Error("Usuário não autenticado");
  }
    const { data, error } = await supabase
        .from("subjects")
        .insert({
        user_id: user.id,
        name: subject.name,
        professor: subject.professor,
        color: subject.color,
        target_hours: subject.target_hours
        })
        .select()
        .single();

    if (error) throw error;

  return data;
}


export const updateSubject = async(id, subject) =>{
     const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Usuário não autenticado");
  }
   const { data, error } = await supabase
    .from("subjects")
    .update({
      name: subject.name,
      professor: subject.professor,
      color: subject.color,
      target_hours: subject.target_hours
    })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) throw error;

  return data;
};

export const deleteSubject = async (id) => {
  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Usuário não autenticado");
  }

  const { error } = await supabase
    .from("subjects")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw error;

  return true;
};