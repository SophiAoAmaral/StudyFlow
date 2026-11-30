import React from 'react';
import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router';
import { supabase } from '../services/supabase';
export const ProtectedRoute = () => {
    const [session, setSession] = useState(null);
    const[loading, setLoading] = useState(true);

    useEffect(()=> {
        let active = true;


        async function checkSession() {
            const {data, error} = await supabase.auth.getUser();

            if(!active) return;


            setSession(error ? null : data.user);

            setLoading(false);
        }
        checkSession();
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
          if (!active) return;

          setSession(session?.user ?? null);
          setLoading(false);
        });

        return () => {
          active = false;
          subscription.unsubscribe();
        };
    },[])
  if (loading) {
    return <p>Verificando autenticação...</p>;
  }

  if (!session) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
