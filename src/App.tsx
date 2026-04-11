import { Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Furni from "./pages/furni";
import About from "./pages/about";
import Services from "./pages/services";
import Blogs from "./pages/blogs";
import Blog from "./pages/blog";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Furni />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blogs />} />
        <Route path="/blog/:id" element={<Blog />} />
        <Route path="/login" element={<Login />}/>
        <Route path="/signup" element={<Signup />}  />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
