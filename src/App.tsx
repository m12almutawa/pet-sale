import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MobileLayout from "./components/layout/MobileLayout";
import Home from "./pages/Home";
import AdDetails from "./pages/AdDetails";

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-gray-100 min-h-screen">
        <Routes>
          <Route path="/" element={<MobileLayout />}>
            <Route index element={<Home />} />
            <Route path="messages" element={<div className="p-6 text-center text-gray-500 mt-20">الرسائل (قريباً)</div>} />
            <Route path="favorites" element={<div className="p-6 text-center text-gray-500 mt-20">المفضلة (قريباً)</div>} />
            <Route path="profile" element={<div className="p-6 text-center text-gray-500 mt-20">حسابي (قريباً)</div>} />
          </Route>
          {/* Ad details typically hide the main bottom nav or have their own floating actions */}
          <Route path="/ad/:id" element={<AdDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
