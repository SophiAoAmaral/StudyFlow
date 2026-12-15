import React from 'react'
import { UserRound } from "lucide-react";

export const PerfilHeader = () => {
  return (
    <div  className="flex flex-col items-center gap-4 text-center mb-5">
        <div className="flex items-center justify-center w-12 h-12 bg-indigo-50 rounded-xl">
            <UserRound size={30} className="text-primary"/>
        </div>

        <div>
            <h1 className="text-2xl font-bold text-gray-800">
            Meu perfil
            </h1>

            <p className="text-sm text-gray-500">
            Gerencie suas informações pessoais e preferências.
            </p>
      </div>
    </div>
  )
}
