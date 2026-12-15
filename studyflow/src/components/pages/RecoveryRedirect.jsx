import { useEffect } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../services/supabase";

export const RecoveryRedirect = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((event, session) => {

        if (event === "PASSWORD_RECOVERY" && session) {
          navigate("/reset-password", {
            replace: true,
            state: { recovery: true }
          });
        }

      });

    return () => subscription.unsubscribe();

  }, [navigate]);

  return null;
};