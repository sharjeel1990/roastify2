
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import LandingPage from './pages/LandingPage'
import RoastResults from './pages/RoastResults'
import History from './pages/History'
import Navbar from './components/Navbar'

function App() {
  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: { 
            background: '#1a1a1a', 
            color: '#fff',
            border: '1px solid #ff10f0',
            borderRadius: '12px'
          },
          success: { 
            style: { 
              background: 'linear-gradient(135deg, #ff10f0, #7c3aed)',
              color: '#fff'
            } 
          },
          error: { 
            style: { 
              background: 'linear-gradient(135deg, #ef4444, #dc2626)',
              color: '#fff'
            } 
          }
        }}
      />
      
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/roast/:topic" element={<RoastResults />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </div>
      </Router>
    </>
  )
}

export default App
