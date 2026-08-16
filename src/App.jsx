import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import { LoginPage } from "./pages/auth/LoginPage";
import { SignUp } from "./pages/auth/SignUp";
import { StudentDashboard } from "./pages/home/StudentDashboard";
import { News } from "./pages/socials/News";
import { Events } from "./pages/socials/Events";

export default function App() {
  const [showSidebar, setShowSidebar] = useState(true);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/Account/Register" element={<SignUp />} />
        <Route
          path="/Home/StudentDashboard"
          element={
            <StudentDashboard
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />
        <Route
          path="/Socials/news"
          element={
            <News
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />
        <Route
          path="/Socials/Events"
          element={
            <Events
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
