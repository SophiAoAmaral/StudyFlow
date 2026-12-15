import { supabase } from "./supabase";


export async function register(name, email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name
      }
    }
  });

  if (error) throw error;

  return data;
}

export async function login(email,password) {
    const {data, error} = await supabase.auth.signInWithPassword({
       email,
       password
    });
    if(error) throw error;
    
    return data;
}


export const logout = async () => {
  const { error } = await supabase.auth.signOut({
    scope: "local"
  });

  if (error) {
    throw error;
  }
};


export const forgotPassword = async (email) => {
  const { data, error } = await supabase.auth.resetPasswordForEmail(
    email,
    {
      redirectTo: `${window.location.origin}/reset-password`
    }
  );

  if (error) {
    throw error;
  }

  return data;
};



export const resetPassword = async (password) => {
  const { data, error } = await supabase.auth.updateUser({
    password: password
  });

  if (error) {
    throw error;
  }

  return data;
};