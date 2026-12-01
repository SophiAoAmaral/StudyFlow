import { supabase } from "./supabase";


export const getDashboardSumary = async () =>{
    const {data :{user}, error: authError} = await supabase.auth.getUser();
    if(authError || !user){
        throw new Error("Usuario nao autenticado")
    }

    const [subjects, tasks, sessions] = await Promise.all([
        supabase
        .from("subjects")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id),

        supabase
        .from("tasks")
        .select("status")
        .eq("user_id", user.id),

        supabase
        .from("study_sessions")
        .select("duration_minutes")
        .eq("user_id", user.id),
    ]);

  if (subjects.error) throw subjects.error;
  if (tasks.error) throw tasks.error;
  if (sessions.error) throw sessions.error;

  return {
    totalSubjects: subjects.count ?? 0,

    pendingTasks: tasks.data.filter(
      (task) => task.status !== "completed"
    ).length,

    completedTasks: tasks.data.filter(
      (task) => task.status === "completed"
    ).length,

    studyMinutes: sessions.data.reduce(
      (total, session) => total + session.duration_minutes,
      0
    )
  };
}