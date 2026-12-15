import React, { useEffect, useState } from 'react'
import { PerfilHeader } from './PerfilItems/PerfilHeader'
import { getProfile } from '../../services/profileServices';
import { PerfilInformation } from './PerfilItems/PerfilInformation';

export const Perfil = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProfile = async () =>{
    try{
      setLoading(true);
      setError("");
      const data = await getProfile();
      setProfile(data)
    }catch(err){
      setError("Não foi possível carregar o perfil.");
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{
    loadProfile()
  },[])

  return (
    <div>
        <PerfilHeader/>
        <PerfilInformation profile={profile}/>
    </div>
  )
}
