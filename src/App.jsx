import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

import { Route, Routes } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import LandingPage from "./pages/LandingPage";
import ResumeGeneratorPage from "./pages/ResumeGeneratorPage";
import PageNotFound from "./pages/PageNotFound";
import Form from "./components/Form";
import "./App.css";
import History from "./pages/History";
function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/history" element={<History/>} />
        <Route path="/form" element={<Form/>} />

        <Route path="/resume-generator" element={<ResumeGeneratorPage />} />
        <Route path="*" element={<PageNotFound/>} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
