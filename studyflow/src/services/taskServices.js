import { supabase } from "./supabase";

export const getTasks = async () => {
    const {data: {user}, error: authError} = await supabase.auth.getUser();

    if(authError || !user){
        throw new Error("Usuário não autenticado");
    }

    const {data, error} = await supabase
    .from("tasks")
    .select(`
        *,
        subjects(
        id,
        name,
        color
        )
    `)

    .eq("user_id", user.id)
    .order("created_at", {ascending: false});

     if (error) throw error;

    return data;
};


export const createTask = async (task) =>{
    const {data: {user}, error: authError} = await supabase.auth.getUser();

    if(authError || !user) {
        throw new Error("Usuário não autenticado");
    }

     const { data, error } = await supabase
    .from("tasks")
    .insert({
      user_id: user.id,
      subject_id: task.subject_id,
      title: task.title,
      description: task.description,
      status: task.status || "pending",
      due_date: task.due_date || null,
      completed_at: task.status === "completed"
        ? new Date().toISOString()
        : null
    })
    .select()
    .single();

    if (error) throw error;

    return data;
};


export const updateTask = async (id, task) => {

  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Usuário não autenticado");
  }

  const { data, error } = await supabase
    .from("tasks")
    .update({
      subject_id: task.subject_id,
      title: task.title,
      description: task.description,
      due_date: task.due_date || null
    })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) throw error;

  return data;
};

export const deleteTask = async (id) => {

  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Usuário não autenticado");
  }

  const { error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)
    .select("id")
    .single();

  if (error) throw error;

  return true;
};

export const updateTaskStatus = async (id, status) => {

  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Usuário não autenticado");
  }

  const { data, error } = await supabase
    .from("tasks")
    .update({
      status: status,
      completed_at: status === "completed"
        ? new Date().toISOString()
        : null
    })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) throw error;

  return data;
};