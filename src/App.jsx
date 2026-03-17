import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/Login";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Admin from "./pages/Admin";
import Appointment from "./pages/Appointment";
import Doctor from "./pages/Doctor"
import Queue from "./pages/Queue"
import Prescription from "./pages/Prescription";
import Reports from "./pages/Reports";
import Health from "./pages/Health";
import { AuthProvider } from "./context/AuthProvider";


function App() {
  return (
    <>
      <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/health" element={<Health />}></Route>
          <Route path="/auth/login" element={<LoginPage />}></Route>
          <Route
            path="/"
            element={
              <Layout />
            }
          >
            <Route index element={<Dashboard />}></Route>
            <Route path="/appointments" element={<ProtectedRoute allowedRoles={["patient"]}><Appointment /></ProtectedRoute>}></Route>
            <Route path="/doctor/queue" element={<ProtectedRoute allowedRoles={["doctor"]}><Doctor /></ProtectedRoute>}></Route>
            <Route path="/queue" element={<ProtectedRoute allowedRoles={["receptionist"]}><Queue /></ProtectedRoute>}></Route>
            <Route path="/prescriptions" element={<ProtectedRoute allowedRoles={["doctor","patient"]}><Prescription /></ProtectedRoute>}></Route>
            <Route path="/reports" element={<ProtectedRoute allowedRoles={["doctor","patient"]}><Reports /></ProtectedRoute>}></Route>
            <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]}><Admin /></ProtectedRoute>}></Route>

          </Route>
        </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
