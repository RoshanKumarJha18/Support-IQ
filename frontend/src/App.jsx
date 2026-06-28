import { useState } from "react";
import Register from "./Pages/Register";
import Loading from "./Pages/Loading";
import { Toaster } from "react-hot-toast";
import {Route, Routes} from 'react-router-dom'
import Login from "./Pages/Login";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      

      {loading && (
        <Loading onComplete={() => setLoading(false)} />
      )}
      <Routes>
        <Route path="/" element={<Register />}></Route>
        <Route path="/login"element={<Login />}></Route>
      </Routes>
      

      <Toaster />
    </>
  );
}

export default App;