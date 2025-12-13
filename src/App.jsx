import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Learn from "./pages/Learn";
import LearnDetail from "./pages/LearnDetail";
import Practice from "./pages/Practice";
import PracticeDetail from "./pages/PracticeDetail";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-[#0a0a0a]">
          <Navbar />
          <div className="lg:ml-64">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/learn/:id" element={<LearnDetail />} />
              <Route path="/practice" element={<Practice />} />
              <Route path="/practice/:id" element={<PracticeDetail />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
