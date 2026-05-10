import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landingpage from "./pages/Landingpage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page Route */}
        <Route path="/" element={<Landingpage />} />

        {/* Future routes (safe structure for scaling) */}
        <Route path="*" element={<Landingpage />} />
      </Routes>
    </BrowserRouter>
  );
}
