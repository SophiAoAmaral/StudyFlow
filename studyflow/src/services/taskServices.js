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
}