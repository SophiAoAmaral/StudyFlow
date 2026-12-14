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


export const getWeeklyStudyHours = async () =>{
  const {data:{user}, error: authError} = await supabase.auth.getUser();
  if(authError || !user){
    throw new Error("Usuário não autenticado");
  }

  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - 6)
  startDate.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
  .from("study_sessions")
  .select("studied_at, duration_minutes")
  .eq("user_id", user.id)
  .gte("studied_at", startDate.toISOString())
  .lte("studied_at", today.toISOString());

if (error) throw error;
console.log(data);



const days = [];
for(let i= 0; i< 7; i++){
  const date = new Date(startDate);
  date.setDate(startDate.getDate() + i);
  days.push({
    date:date.toDateString(),
    minutes: 0
  })
}
console.log(days);

data.forEach((session)=>{
  const sessionDate = new Date(session.studied_at).toDateString();

  const day = days.find(
    (item) => item.date === sessionDate
  );
  if(day){
    day.minutes += session.duration_minutes
  }
})

return days.map((item, index) =>({
  day: index === 6 
  ?"Hoje"
  :new Date(item.date).toLocaleDateString("pt-BR",{
     weekday: "short"
  }),
  hours: item.minutes / 60
}))

};

export const getWeeklyGoals = async () =>{
  const {data: {user}, error: authError} = await supabase.auth.getUser();

    if (authError || !user) {
    throw new Error("Usuário não autenticado");
  };

  const today = new Date();
  const startDate = new Date(today);
  const day = today.getDay();
  const diff = day === 0 ? 6 : day - 1;
  startDate.setDate(today.getDate() - diff);

  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);
  const start = startDate.toLocaleDateString("sv-SE");
  const end = endDate.toLocaleDateString("sv-SE");

  console.log(start);
  console.log(end);



  const { data, error } = await supabase
  .from("goals")
  .select("*")
  .eq("user_id", user.id)
  .lte("start_date", end)
  .gte("end_date", start);

if (error) throw error;

const goals = await Promise.all(
  data.map(async (goal) => {
    let currentValue = 0;

if (goal.type === "study_minutes") {
  currentValue = await getStudyMinutes(
    user.id,
    goal.start_date,
    goal.end_date
  );
} else if (goal.type === "study_sessions") {
  currentValue = await getStudySessions(
    user.id,
    goal.start_date,
    goal.end_date
  );
} else if (goal.type === "completed_tasks") {
  currentValue = await getCompletedTasks(
    user.id,
    goal.start_date,
    goal.end_date
  );
}
    const progress = Math.round(
  (currentValue / goal.target_value) * 100
);

    return {
  ...goal,
  currentValue,
  progress
};
  })
);

return goals;
}

const getStudyMinutes = async (userId, start, end) => {
  const startDate = new Date(`${start}T00:00:00`);

  const endDate = new Date(`${end}T00:00:00`);
  endDate.setDate(endDate.getDate() + 1);

  const { data, error } = await supabase
    .from("study_sessions")
    .select("duration_minutes")
    .eq("user_id", userId)
    .gte("studied_at", startDate.toISOString())
    .lt("studied_at", endDate.toISOString());

  if (error) throw error;

  return data.reduce(
  (total, session) => total + session.duration_minutes,
  0
);
};


const getStudySessions = async (userId, start, end) => {
  const startDate = new Date(`${start}T00:00:00`);

  const endDate = new Date(`${end}T00:00:00`);
  endDate.setDate(endDate.getDate() + 1);

  const { count, error } = await supabase
    .from("study_sessions")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .gte("studied_at", startDate.toISOString())
    .lt("studied_at", endDate.toISOString());

  if (error) throw error;

  return count ?? 0;
};

const getCompletedTasks = async (userId, start, end) => {
  const startDate = new Date(`${start}T00:00:00`);

  const endDate = new Date(`${end}T00:00:00`);
  endDate.setDate(endDate.getDate() + 1);

  const { count, error } = await supabase
    .from("tasks")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("status", "completed")
    .gte("completed_at", startDate.toISOString())
    .lt("completed_at", endDate.toISOString());

  if (error) throw error;

  return count ?? 0;
};


export const getUpcomingTasks = async () => {
  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Usuário não autenticado");
  }
  const tomorrow = new Date();

  tomorrow.setDate(tomorrow.getDate() + 1);

  const tomorrowKey = tomorrow.toLocaleDateString("sv-SE");

  const { data, error } = await supabase
    .from("tasks")
    .select(
      `*,
      subjects (name)`,
    )
    .eq("user_id", user.id)
    .neq("status", "completed")
    .gte("due_date", tomorrowKey)
    .order("due_date", { ascending: true })
    .limit(4);

  if (error) throw error;

  return data;
};

export const getLastStudySession = async () => {
  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Usuário não autenticado");
  }

  const { data, error } = await supabase
    .from("study_sessions")
    .select(`
      *,
      subjects (
        name
      )
    `)
    .eq("user_id", user.id)
    .order("studied_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;

  return data;
};