import { useState } from "react";
import Register from "./Pages/Register";
import Loading from "./Pages/Loading";
import { Toaster } from "react-hot-toast";
import {Route, Routes} from 'react-router-dom'
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      

      {loading && (
        <Loading onComplete={() => setLoading(false)} />
      )}
      <Routes>
        <Route path="/"element={<Home />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/login"element={<Login />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
      </Routes>
      

      <Toaster />
    </>
  );
}

export default App;