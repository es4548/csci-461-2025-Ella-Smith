import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import sidebar from './components/sidebar';
import footer from './components/footer';
import home from './pages/home';
import contact from './pages/contact';
import name1 from './pages/name1';
import name2 from './pages/name2';
import name3 from './pages/name3';
import name4 from './pages/name4';
import signup from './pages/signup';

function App() {
  return (
    <Router>
      <Box sx={{ display: 'flex', flexDirection: 'row', minHeight: '100vh' }}>
        <Sidebar />
        <Box sx={{ flexGrow: 1, p: 3, backgroundColor: '#fafafa' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/name1" element={<Name1 />} />
            <Route path="/name2" element={<Name2 />} />
            <Route path="/name3" element={<Name3 />} />
            <Route path="/name4" element={<Name4 />} />
            <Route path="/Sign-up" element={<signup />} />
          </Routes>
          <Footer />
        </Box>
      </Box>
    </Router>
  );
}

export default App;
