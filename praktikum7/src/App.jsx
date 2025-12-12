import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './componens/navbar';
import { Footer } from './componens/footer';
import HomePage from './pages/home';
import AboutPage from './pages/about';
import ContactsPage from './pages/contacts';
import ProgramPage from './pages/program';
import ProjectsPage from './pages/projects';
import TestimonyPage from './pages/testimony';

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/program" element={<ProgramPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/testimony" element={<TestimonyPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;