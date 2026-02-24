import { Routes, Route } from "react-router-dom"
import AdminLogin from "./pages/adminLogin"
import AdminDashBoard from "./pages/admiDashboard"
import Home from "./components/Home"

function App() {



  return (
    <>
     <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashBoard/>} />
    </Routes>
    </>
  )
}

export default App
