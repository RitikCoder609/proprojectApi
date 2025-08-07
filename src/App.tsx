import React from 'react'
import Form from './Form'
import Dashboard from './Dashboard'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 
function App() {
  return (
    <div>
      <Router>
        <Routes>
         <Route path="/" element={<Form />} />
         <Route path="/dashboard" element={<Dashboard />} />
         <Route path="/Form" element={<Form />} />
        </Routes>
      </Router>
    </div>
  ) 
}

export default App
 