import { Route, Routes } from "react-router-dom"
import Page404 from "@/components/404Page"
import Home from "./Home"
import About from "./About"
import Contact from "./Contact"

const Dashboard = () => {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Page404 />} />        
    </Routes>
  )
}

export default Dashboard