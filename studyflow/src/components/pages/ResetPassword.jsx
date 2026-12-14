import { Link, useNavigate } from "react-router";
import { LockKeyhole, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { resetPassword } from "../../services/auth";
import { supabase } from "../../services/supabase";

export const ResetPassword = () => {
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isRecovery, setIsRecovery] = useState(false);
    const [checkingSession, setCheckingSession] = useState(true);
    const navigate = useNavigate();
    

    async function handleSubmit(e) {
        e.preventDefault();
        if(loading) return;
        setError("");
        setMessage("");
        setLoading(true);
        if (password.length < 8) {
            setError("A senha deve possuir pelo menos 8 caracteres.");
            return;
        }

        if (password !== confirmPassword) {
            setError("As senhas não coincidem.");
            return;
        }
        try{
        await resetPassword(password);
        const { error } = await supabase.auth.signOut({
        scope: "local"
        });

        if (error) throw error;
        }catch(err){
            setError("Não foi possível redefinir sua senha. Tente novamente.");
        }finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        const { data: { subscription } } =
            supabase.auth.onAuthStateChange((event, session) => {

            if (event === "PASSWORD_RECOVERY" && session) {
                setIsRecovery(true);
                setCheckingSession(false);
            }

            if (event === "INITIAL_SESSION") {
                setCheckingSession(false);
            }

            if (event === "SIGNED_OUT") {
                setIsRecovery(false);
            }
            });

        return () => subscription.unsubscribe();

        }, []);

 if (checkingSession) {
  return (
    <p className="text-center mt-10 text-gray-500">
      Validando link de recuperação...
    </p>
  );
}

if (!isRecovery) {
  return (
    <div className="flex flex-col items-center gap-4 mt-10">

      <h1 className="text-xl font-semibold">
        Link inválido ou expirado
      </h1>

      <p className="text-sm text-gray-500 text-center">
        Solicite um novo link para redefinir sua senha.
      </p>

      <Link
        to="/forgot-password"
        className="text-primary font-medium"
      >
        Solicitar novo link
      </Link>

    </div>
  );
}
  return (
    <div className="flex flex-col text-center mt-10">

      <div className="flex items-center justify-center w-16 h-16 bg-indigo-50 rounded-2xl m-auto">
        <LockKeyhole size={32} className="text-primary" />
      </div>

      <h1 className="text-2xl mt-2 mb-3 font-semibold">
        Redefinir senha
      </h1>

      <p className="mb-5 text-gray-500">
        Crie uma nova senha para recuperar o acesso
        à sua conta.
      </p>

      <form className="flex flex-col text-start" onSubmit={handleSubmit}>

        <label htmlFor="password" className="mb-2 font-bold">
          Nova senha
        </label>

        <input
          type="password"
          id="password"
          placeholder="Digite sua nova senha"
          autoComplete="new-password"
          className="input"
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}      
          required
        />

        <p className="text-xs text-gray-500 mt-2">
          A senha deve possuir pelo menos 8 caracteres.
        </p>

        <label htmlFor="confirmPassword" className="mt-4 mb-2 font-bold">
          Confirmar nova senha
        </label>

        <input
          type="password"
          id="confirmPassword"
          placeholder="Confirme sua nova senha"
          autoComplete="new-password"
          className="input"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-primary text-white rounded-lg py-3 mt-4 font-medium"
        >
          Redefinir senha
        </button>

        <Link
          to="/"
          className="flex items-center justify-center gap-2 text-primary mt-5 text-sm font-medium"
        >
          <ArrowLeft size={16} />
          Voltar ao login
        </Link>

      </form>
    </div>
  );
};