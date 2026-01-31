import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BloodDonationForm from './pages/BloodDonationForm';
import OrganDonationForm from './pages/OrganDonationForm';
import SuccessPage from './pages/SuccessPage';
import DonorDashboard from './pages/DonorDashboard';
import EmergencyPage from './pages/EmergencyPage';
import HospitalPanel from './pages/HospitalPanel';
import MedicineStore from './pages/MedicineStore';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/donate-blood" element={<BloodDonationForm />} />
          <Route path="/donate-organ" element={<OrganDonationForm />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/dashboard" element={<DonorDashboard />} />
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="/hospital" element={<HospitalPanel />} />
          <Route path="/medicine-store" element={<MedicineStore />} />
        </Routes>
        <Footer />
        <Toaster position="top-right" richColors />
      </BrowserRouter>
    </div>
  );
}

export default App;
