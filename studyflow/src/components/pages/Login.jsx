
import React, { useState, useEffect } from 'react'
import { login, register } from '../../services/auth';
import { useNavigate, Link, useLocation } from 'react-router';

export const Login = () => {
        const [email, setEmail] = useState("");
        const [error, setError] = useState("")
        const [password, setPassword] = useState("");
        const [message, setMessage] = useState("");
        const [loading, setLoading] = useState(false);
        const navigate = useNavigate();
        const [showPassword, setShowPassword] = useState(false);
        const location = useLocation();
        const [successMessage, setSuccessMessage] = useState(
            location.state?.message || ""
          );
    
        async function handleSubmit(e) {
          e.preventDefault();
          setMessage("");
          setLoading(true);

          try {
            const data = await login(email, password);
            navigate("/dashboard", { replace: true });
          } catch (err) {
            setError( "E-mail ou senha incorretos.");
            setTimeout(()=>{
              setError("")
            },3000)
           
          } finally {
            setLoading(false);
          }
        }

        useEffect(() => {
          if (!successMessage) return;

          const timer = setTimeout(() => {
            setSuccessMessage("");

            navigate(location.pathname, {
              replace: true,
              state: null
            });
          }, 5000);

          return () => clearTimeout(timer);

        }, [successMessage, navigate, location.pathname]);
    
  return (
    <main className="md:mt-20 md:ml-20 mt-5 flex flex-col gap-5  md:w-[400px]">
      <form onSubmit={handleSubmit}>
        <h1 className="md:text-4xl text-2xl text-center  md:text-start font-bold">Entrar no StudyFlow</h1>
        <p className="text-lg text-black/50 mt-3 text-center md:text-start">
          Que bom ter você de volta. Continue de onde parou.
        </p>
        {successMessage && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 my-4 text-sm">
            {successMessage}
          </div>
        )}
        <div className="flex flex-col gap-3 md:mt-8">
          <div className="flex flex-col">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
            />
          </div>
          <div>
            <div className="flex justify-between">
              <label htmlFor="password">Senha</label>
              <Link
                to="/esquecisenha"
                className="text-xs font-bold text-primary hover:text-primary/60 transition"
              >
                Esqueci minha senha
              </Link>
            </div>
            <div className="flex items-center border border-line-strong py-2 px-4 rounded-lg focus-within:border-primary">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-[100%] w-full outline-0"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-xs font-semibold"
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              >
                {showPassword ? "Ocultar" : "Mostrar"}
              </button>
            </div>
          </div>
          <p>{message}</p>
          {error && <p className='text-center text-red-600 font-bold'>{error}</p> }
          
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
            />
            <span className="text-gray-600">
              Manter conectado neste dispositivo
            </span>
          </label>
          <button
            type="submit"
            className="button mt-5"
          >
            Entrar
          </button>
        </div>
      </form>

      <span className="text-center relative detail1 mt-6">Novo por aqui?</span>

      <Link
        to="/cadastro"
        className="mt-6 border  border-line-strong font-semibold py-2 px-4 rounded-lg text-center w-full"
      >
        Criar uma conta gratuita
      </Link>

      <p className="text-center text-black/50 mt-5">
        Ao continuar, você concorda com os Termos de Uso e a Política de
        Privacidade.
      </p>
    </main>
  );
}
