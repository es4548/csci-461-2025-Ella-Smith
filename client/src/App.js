import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import Sidebar from './components/sidebar';
import Footer from './components/footer';
import Home from './pages/home';
import Contact from './pages/contact';
import Name1 from './pages/name1';
import Name2 from './pages/name2';
import Name3 from './pages/name3';
import Name4 from './pages/name4';
import Signup from './pages/signup'; 

function App() {
  return (
    <Router>
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <Box sx={{ flexGrow: 1, p: 3, backgroundColor: '#f5f5f5' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/name1" element={<Name1 />} />
            <Route path="/name2" element={<Name2 />} />
            <Route path="/name3" element={<Name3 />} />
            <Route path="/name4" element={<Name4 />} />
            <Route path="/signup" element={<Signup />} /> 
          </Routes>
          <Footer />
        </Box>
      </Box>
    </Router>
  );
}

export default App;
