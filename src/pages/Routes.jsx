import { Route, Routes } from "react-router-dom"
import Page404 from "@/components/404Page"
import Frontend from "./Frontend"
import Dashboard from "./Dashboard"
import Auth from "./Auth"

const Index = () => {
  return (
    <Routes>
        <Route path="/*" element={<Frontend />} />
        <Route path="/dashboard/*" element={<Dashboard />} />
        <Route path="/auth/*" element={<Auth />} />
        <Route path="*" element={<Page404 />} />
    </Routes>
  )
}

export default Index