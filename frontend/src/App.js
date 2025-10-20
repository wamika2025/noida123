import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@/App.css";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Registration from "@/pages/Registration";
import Committee from "@/pages/Committee";
import Team from "@/pages/Team";
import SecretariatForm from "@/pages/SecretariatForm";
import AdminPanel from "@/pages/AdminPanel";
import FormClosed from "@/pages/FormClosed";
import Matrix from "@/pages/Matrix";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/committee" element={<Committee />} />
          <Route path="/team" element={<Team />} />
          <Route path="/secretariat" element={<SecretariatForm />} />
          <Route path="/matrix" element={<Matrix />} />
          <Route path="/adminapsdk1010" element={<AdminPanel />} />
          <Route path="/form-closed" element={<FormClosed />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;