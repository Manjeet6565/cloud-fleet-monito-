import { useState } from "react";
import "./App.css";
import T from "./Component/T/T";
import FleetManager from "./Pages/FleetManager";
import HealthMonitor from "./Pages/HealthMonitor";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import LogMonitor from "./Pages/LogMonitor";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<FleetManager />} />
          <Route path="/helathmonitor" element={<HealthMonitor />} />
          <Route path="/t" element={<T />} />
          <Route path="logmonitor" element={<LogMonitor />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
