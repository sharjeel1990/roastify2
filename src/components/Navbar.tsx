
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Flame, History } from 'lucide-react'

const Navbar: React.FC = () => {
  const location = useLocation()

  return (
    <nav className="bg-black/20 backdrop-blur-md border-b border-pink-500/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link 
            to="/" 
            className="flex items-center space-x-2 text-white hover:text-pink-400 transition-colors"
          >
            <Flame className="h-8 w-8 text-pink-500" />
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              Roastify
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            <Link
              to="/history"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                location.pathname === '/history'
                  ? 'bg-pink-500/20 text-pink-400 border border-pink-500/30'
                  : 'text-gray-300 hover:text-pink-400 hover:bg-pink-500/10'
              }`}
            >
              <History className="h-5 w-5" />
              <span className="hidden sm:inline">History</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
