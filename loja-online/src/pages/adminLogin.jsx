
import { useState } from "react"
import {  useNavigate } from "react-router-dom";

export default function AdminLogin(){

    const [password,setPassword]=useState("");
    const navigate = useNavigate()

    const handleLogin = () =>{
        if(password ==="12345"){
            localStorage.setItem("adminAuth", "true")
            navigate("/admin/dashboard")
        }else{
            alert("Sennha icorreta tente novamente")
        }
    }

   return(
     <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-80">
        <h2 className="text-xl font-bold mb-4">Login Admin</h2>

        <input
          type="password"
          placeholder="Digite a senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Entrar
        </button>
      </div>
    </div>

   )
}