import { Route, Routes } from "react-router-dom"
import Page404 from "@/components/404Page"
import Login from "./Login"
import Register from "./Register"

const Auth = () => {
  return (
    <Routes>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="*" element={<Page404 />} />
    </Routes>
  )
}

export default Auth