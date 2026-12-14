import React from 'react'
import { Link, useNavigate } from 'react-router'
import { KeyRound, ArrowLeft } from "lucide-react";
import { useState } from 'react';
import { forgotPassword } from '../../services/auth';

export const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate()
    
   async function handleSubmit(e){
    e.preventDefault();

    if(loading) return;
    setError("");
    setMessage("");
    setLoading(true);
    try{
        await forgotPassword(email.trim());
        navigate("/", {
            replace: true,
            state: {
                message: "Se o e-mail estiver cadastrado, você receberá um link de recuperação."
            }
        });
    }catch{
        setError("Não foi possível enviar o link. Tente novamente.");
    }finally{
        setLoading(false)
    }
   }

  return (
    <div className='flex flex-col text-center mt-20'>
        <div className="flex items-center justify-center w-16 h-16 bg-indigo-50 rounded-2xl m-auto">
        <KeyRound size={32} className="text-primary" />
        </div>
        <h1 className='text-2xl mt-2 mb-3 font-semibold'>Esqueceu sua senha?</h1>
        <p className='mb-2'>Informe seu e-mail e enviaremos um link para redefinir sua senha.</p>
        <form onSubmit={handleSubmit} className='flex flex-col text-start'>
            <label htmlFor="email" className='mb-2 font-bold'>E-mail</label>
            <input 
            type="email" 
            id='email'  
            name='email' 
            required  
            placeholder="Digite seu e-mail" 
            className="input" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}/>
            {error && (
                <div className="bg-red-50 text-red-600 border border-red-200 rounded-lg p-3 mt-3 text-sm">
                    {error}
                </div>
                )}
            <button disabled={loading} type='submit' className="cursor-pointer bg-primary text-white rounded-lg py-3 mt-4 font-medium hover:opacity-90 transition">{loading ? "Enviando..." : "Enviar link de recuperação"}</button>
            <Link to='/' className="flex items-center justify-center gap-2 text-primary mt-5 text-sm font-medium" >   <ArrowLeft size={16} />Voltar</Link>
        </form>
    </div>
  )
}
