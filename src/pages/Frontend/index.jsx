import Header from "@/components/Header"
import Home from "./Home"
import Footer from "@/components/Footer"
import { Route, Routes } from "react-router-dom"
import About from "./About"
import Contact from "./Contact"
import Page404 from "@/components/404Page"

const Frontend = () => {
  return (
    <>
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Page404 />} />
    </Routes>
    <Footer />
    </>
  )
}

export default Frontend