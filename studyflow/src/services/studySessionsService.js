import { supabase } from "./supabase";

export const getStudySessions = async () =>{
    const {data: {user}, error: authEttot} = await supabase.auth.getUser();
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