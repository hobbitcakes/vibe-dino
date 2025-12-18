import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DinoDetail from './pages/DinoDetail';
import AddDino from './pages/AddDino';
import EditDino from './pages/EditDino';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="add" element={<AddDino />} />
        <Route path="dinos/:id" element={<DinoDetail />} />
        <Route path="dinos/:id/edit" element={<EditDino />} />
      </Route>
    </Routes>
  );
}

export default App;
