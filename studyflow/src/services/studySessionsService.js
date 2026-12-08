import { supabase } from "./supabase";

export const getStudySessions = async () =>{
    const {data: {user}, error: authError} = await supabase.auth.getUser();
     if (authError) throw authError;

    if (!user) {
        throw new Error("Usuário não autenticado.");
    }
    const { data, error } = await supabase
        .from("study_sessions")
        .select(`
        *,
        subjects (
            id,
            name,
            color
        )
        `)
        .eq("user_id", user.id)
        .order("studied_at", { ascending: false });

    if (error) throw error;

    return data;
}


export const createStudySession = async (session) => {
  const {
    data: { user },
    error: authError
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("Usuário não autenticado.");
  }

  const { data, error } = await supabase
    .from("study_sessions")
    .insert({
      user_id: user.id,
      subject_id: session.subject_id,
      duration_minutes: session.duration_minutes,
      studied_at: session.studied_at,
      notes: session.notes || null
    })
    .select()
    .single();

  if (error) throw error;

  return data;
};