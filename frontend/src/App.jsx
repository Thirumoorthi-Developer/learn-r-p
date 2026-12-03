import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Thirumoorthi from "./pages/Thirumoorthi";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/thirumoorthi" element={<Thirumoorthi />} />
    </Routes>
  );
}

export default App;