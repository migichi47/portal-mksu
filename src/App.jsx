import { BrowserRouter, Routes, Route } from "react-router-dom";

import { LoginPage } from "./pages/auth/LoginPage";
import { SignUp } from "./pages/auth/SignUp";
import { StudentDashboard } from "./pages/home/StudentDashboard";
import { useState } from "react";

export default function App() {
  const [showSidebar, setShowSidebar] = useState(false);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/Account/Register" element={<SignUp />}></Route>
        <Route
          path="/Home/StudentDashboard"
          element={
            <StudentDashboard
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}
