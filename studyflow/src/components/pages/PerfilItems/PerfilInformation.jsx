import React, { useEffect, useState } from "react";
import {
  UserRound,
  Save,
  CircleCheck,
  CircleAlert,
  LoaderCircle
} from "lucide-react";

import { updateProfile } from "../../../services/profileServices";

export const PerfilInformation = ({ profile }) => {
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [course, setCourse] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (profile) {
      setName(profile.user_metadata?.full_name || "");
      setInstitution(profile.user_metadata?.institution || "");
      setCourse(profile.user_metadata?.course || "");
    }
  }, [profile]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving || !profile) return;

    setError("");
    setMessage("");

    if (!name.trim()) {
      setError("Informe seu nome.");
      return;
    }

    setSaving(true);

    try {
      await updateProfile({
        full_name: name.trim(),
        institution: institution.trim(),
        course: course.trim(),
      });

      setMessage("Perfil atualizado com sucesso!");

    } catch (err) {
      console.error(err);
      setError("Não foi possível atualizar o perfil.");
    } finally {
      setSaving(false);
    }
  };

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">

      <div className="flex items-center gap-3 pb-5 border-b border-gray-100">

        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-indigo-50">
          <UserRound size={22} className="text-primary" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Informações pessoais
          </h2>

          <p className="text-sm text-gray-500">
            Atualize seus dados pessoais e acadêmicos.
          </p>
        </div>

      </div>

      {/* Avatar e informações do usuário */}

      <div className="flex items-center gap-4 py-6 border-b border-gray-100">

        <div className="w-20 h-20 shrink-0 rounded-full bg-indigo-50 flex items-center justify-center">

          <span className="text-2xl font-semibold text-primary">
            {initials || "ES"}
          </span>

        </div>

        <div className="min-w-0">

          <h3 className="text-lg font-semibold text-gray-800 break-words">
            {name || "Estudante"}
          </h3>

          <p className="text-sm text-gray-500 break-all">
            {profile?.email}
          </p>

          <span className="text-xs font-medium text-primary">
            Conta pessoal
          </span>

        </div>

      </div>


      <form onSubmit={handleSubmit} className="pt-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div className="flex flex-col gap-2">

            <label
              htmlFor="nome"
              className="text-sm font-medium text-gray-700"
            >
              Nome completo
            </label>

            <input
              type="text"
              id="nome"
              name="nome"
              className="input w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Informe seu nome"
              required
            />

          </div>

          <div className="flex flex-col gap-2">

            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-700"
            >
              E-mail
            </label>

            <input
              type="email"
              id="email"
              name="email"
              className="input w-full bg-gray-50 text-gray-400 cursor-not-allowed"
              value={profile?.email || ""}
              disabled
            />

            <span className="text-xs text-gray-400">
              O e-mail não pode ser alterado.
            </span>

          </div>


          <div className="flex flex-col gap-2">

            <label
              htmlFor="institution"
              className="text-sm font-medium text-gray-700"
            >
              Instituição de ensino
            </label>

            <input
              type="text"
              id="institution"
              name="institution"
              className="input w-full"
              placeholder="Ex: PUCRS"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
            />

          </div>

  

          <div className="flex flex-col gap-2">

            <label
              htmlFor="course"
              className="text-sm font-medium text-gray-700"
            >
              Curso
            </label>

            <input
              type="text"
              id="course"
              name="course"
              className="input w-full"
              placeholder="Ex: Análise e Desenvolvimento de Sistemas"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />

          </div>

        </div>



        {error && (
          <div role="alert" className="mt-5 flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl text-sm">
            <CircleAlert size={18} className="shrink-0" />
            {error}
          </div>
        )}

  

        {message && (
          <div role="status" className="mt-5 flex items-center gap-2 bg-green-50 border border-green-100 text-green-700 p-3 rounded-xl text-sm">
            <CircleCheck size={18} className="shrink-0" />
            {message}
          </div>
        )}



        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6 pt-5 border-t border-gray-100">

          <p className="text-xs text-gray-400">
            Mantenha suas informações atualizadas.
          </p>

          <button
            type="submit"
            disabled={saving || !profile}
            className="flex items-center justify-center gap-2 bg-primary text-white px-5 py-3 rounded-xl text-sm font-medium hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >

            {saving ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <Save size={18} />
            )}

            {saving ? "Salvando..." : "Salvar alterações"}

          </button>

        </div>

      </form>

    </div>
  );
};