import { useState } from "react";
import Register from "./Pages/Register";
import Loading from "./Pages/Loading";
import { Toaster } from "react-hot-toast";
function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Register />

      {loading && (
        <Loading onComplete={() => setLoading(false)} />
      )}

      <Toaster />
    </>
  );
}

export default App;