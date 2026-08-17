import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import { LoginPage } from "./pages/auth/LoginPage";
import { SignUp } from "./pages/auth/SignUp";
import { StudentDashboard } from "./pages/home/StudentDashboard";
import { News } from "./pages/socials/News";
import { Events } from "./pages/socials/Events";
import { Message } from "./pages/message/Message";
import { Clearance } from "./pages/admission/Clearance";
import { Deferment } from "./pages/admission/Deferment";
import { HostelBooking } from "./pages/admission/HostelBooking";
import { Reporting } from "./pages/admission/Reporting";

export default function App() {
  const [showSidebar, setShowSidebar] = useState(false);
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
            <News showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
          }
        />
        <Route
          path="/Socials/Events"
          element={
            <Events showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
          }
        />
        <Route
          path="/Message"
          element={
            <Message
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />

        {/* admission */}
        <Route
          path="/Admission/Reporting"
          element={
            <Reporting
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />
        <Route
          path="/Admission/Hostelbooking"
          element={
            <HostelBooking
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />
        <Route
          path="/Admission/Clearance"
          element={
            <Clearance
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />
        <Route
          path="/Admission/Deferment"
          element={
            <Deferment
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
