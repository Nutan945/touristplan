import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./components/home.component";
import Samp from "./components/samp";
import SignUp from "./components/register.component";
import Login from "./components/login.component";
import Dashboard from "./components/dashboard.component";
import Demopage from "./components/demo.component";
import Travel from "./components/travel.component";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />   {/* Home page */}
        <Route path="/sign-in" element={<Samp />} />
        <Route path="/sign-up" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
           <Route path="/dashboard" element={<Dashboard />} />
             <Route path="/demopage" element={<Demopage />} />
             <Route path="/travel" element={<Travel />} />

      </Routes>
    </Router>
  );
}

export default App;
