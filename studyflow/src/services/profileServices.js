import { supabase } from "./supabase";

export const getProfile = async () => {
    const {data:{user}, error} = await supabase.auth.getUser();
    if(error) throw error;

    if(!user){
         throw new Error("Usuário não autenticado.");
    }

    return user;;
};

export const updateProfile = async (profileData) => {
  const { data, error } = await supabase.auth.updateUser({
    data: profileData
  });

  if (error) throw error;

  return data.user;
};