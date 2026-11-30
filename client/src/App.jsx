import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Training from "./pages/Training";
import Campus from "./pages/Campus";
import Gallery from "./pages/Gallery";
import Testimonials from "./pages/Testimonials";
import Blog from "./pages/Blog";
import Faqs from "./pages/Faqs";
import Contact from "./pages/Contact";
import Vision from "./pages/Vision";
import Leadership from "./pages/Leadership";
import Investors from "./pages/Investors";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="training" element={<Training />} />
        <Route path="campus" element={<Campus />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="blog" element={<Blog />} />
        <Route path="faqs" element={<Faqs />} />
        <Route path="contact" element={<Contact />} />
        <Route path="vision" element={<Vision />} />
        <Route path="leadership" element={<Leadership detailed />} />
        <Route path="management" element={<Leadership />} />
        <Route path="investors" element={<Investors />} />
      </Route>
    </Routes>
  );
}
