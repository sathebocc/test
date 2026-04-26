import React from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./Layout";
import Details from "./Detail";
import Demo from "./Demo";
import AuthorizationPage from "./screens/Authorizationsummary";
import BillsSummary from "./screens/Billingsummary";
import MeterSummary from "./screens/Metersummary";
import LoadDuration from "./components/Test";
import Login from "./routes/login";
import ProtectedRoute from "./components/ProtectedRoute";
import Register from "./routes/register";

function App() {
  return (
    <Routes>

      {/* 🔓 Public route — outside Layout, no TopBar */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* 🔐 Protected routes — inside Layout, has TopBar */}
      <Route path="/" element={<Layout />}>
        <Route index element={<ProtectedRoute><AuthorizationPage /></ProtectedRoute>} />
        <Route path="bar" element={<Demo />} />
        <Route path="detail" element={<Details />} />
        <Route path="auth-summary" element={<AuthorizationPage />} />
        <Route path="bills-summary/:uid" element={<ProtectedRoute><BillsSummary /></ProtectedRoute>} />
        <Route path="bills-summary/:uid/meter-summary/:meter_uid" element={<ProtectedRoute><MeterSummary /></ProtectedRoute>} />
        <Route path="load" element={<LoadDuration />} />
      </Route>

    </Routes>
  );
}

export default App;