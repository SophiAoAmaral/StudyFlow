import { Cadastro } from "./components/pages/Cadastro"
import { Login } from "./components/pages/Login"
import {HashRouter, Route, Routes} from 'react-router'
import {AuthLayout} from './components/Layouts/AuthLayout'
import { ProtectedRoute } from "./components/ProtectedRoute"
import { MainLayout } from "./components/Layouts/MainLayout"
import { Dashboard } from "./components/pages/Dashboard"
import { Materias } from "./components/pages/Materias"
import { Tarefas } from "./components/pages/Tarefas"
import { Calendario } from "./components/pages/Calendario"
import { Estatisticas } from "./components/pages/Estatisticas"
import { Cronometro } from "./components/pages/Cronometro"
import { ForgotPassword } from "./components/pages/ForgotPassword"
import { ResetPassword } from "./components/pages/ResetPassword"
import { Perfil } from "./components/pages/Perfil"
import { RecoveryRedirect } from "./components/pages/RecoveryRedirect"


function App() {
  

  return (
    <HashRouter>

    <RecoveryRedirect/>
    <Routes>
      <Route element={<AuthLayout/>}>
        <Route path="/" element={<Login/>}/>
        <Route path="/cadastro" element={<Cadastro/>}/>
        <Route path="/esquecisenha" element={<ForgotPassword/>} />
        <Route path="/reset-password" element={<ResetPassword />} />
        
      </Route>

      <Route element={<ProtectedRoute/>}>
      <Route element={<MainLayout/>}>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path="/materias" element={<Materias/>}/>
        <Route path="/tarefas" element={<Tarefas/>}/>
        <Route path="/calendario" element={<Calendario/>}/>
        <Route path="/estatisticas" element={<Estatisticas/>}/>
        <Route path="/cronometro" element={<Cronometro/>} />
        <Route path="/perfil" element={<Perfil/>} />
      </Route>
      </Route>

    </Routes>

  
      
    </HashRouter>
  )
}

export default App
