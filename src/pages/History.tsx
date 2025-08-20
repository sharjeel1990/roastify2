
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Clock, Heart, Trash2, Search } from 'lucide-react'
import { getHistory, getFavorites, clearHistory } from '../utils/storage'
import type { HistoryEntry, Roast } from '../types'
import RoastCard from '../components/RoastCard'
import toast from 'react-hot-toast'

const History: React.FC = () => {
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [favorites, setFavorites] = useState<Roast[]>([])
  const [activeTab, setActiveTab] = useState<'history' | 'favorites'>('history')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    setHistory(getHistory())
    setFavorites(getFavorites())
  }

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      clearHistory()
      setHistory([])
      toast.success('History cleared!')
    }
  }

  const filteredHistory = history.filter(entry =>
    entry.topic.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredFavorites = favorites.filter(roast =>
    roast.text.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent text-center mb-8">
            Your Roast Collection
          </h1>

          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-black/40 rounded-xl p-1 backdrop-blur-sm">
              <button
                onClick={() => setActiveTab('history')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'history'
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Clock className="h-5 w-5 inline mr-2" />
                History ({history.length})
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'favorites'
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Heart className="h-5 w-5 inline mr-2" />
                Favorites ({favorites.length})
              </button>
            </div>
          </div>

          {/* Search and Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Search ${activeTab}...`}
                className="w-full pl-10 pr-4 py-3 bg-black/40 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
              />
            </div>
            
            {activeTab === 'history' && history.length > 0 && (
              <button
                onClick={handleClearHistory}
                className="px-4 py-3 bg-red-600/20 border border-red-500/30 text-red-400 rounded-xl hover:bg-red-600/30 transition-all"
              >
                <Trash2 className="h-5 w-5 inline mr-2" />
                Clear History
              </button>
            )}
          </div>
        </motion.div>

        {/* Content */}
        {activeTab === 'history' ? (
          <div className="space-y-8">
            {filteredHistory.length === 0 ? (
              <motion.div
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Clock className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <p className="text-xl text-gray-400">
                  {searchTerm ? 'No history found matching your search' : 'No roasts in history yet'}
                </p>
                <p className="text-gray-500 mt-2">
                  {!searchTerm && 'Start roasting to see your history here!'}
                </p>
              </motion.div>
            ) : (
              filteredHistory.map((entry, index) => (
                <motion.div
                  key={entry.timestamp}
                  className="bg-black/20 rounded-2xl p-6 backdrop-blur-sm border border-gray-700"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-2">"{entry.topic}"</h3>
                    <p className="text-gray-400 text-sm">
                      {new Date(entry.timestamp).toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-4">
                    {entry.roasts.map((roast) => (
                      <RoastCard
                        key={roast.id}
                        roast={roast}
                        onFavorite={() => loadData()}
                        onShare={() => {}}
                        onCreateMeme={() => {}}
                        compact
                      />
                    ))}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFavorites.length === 0 ? (
              <motion.div
                className="col-span-full text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Heart className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <p className="text-xl text-gray-400">
                  {searchTerm ? 'No favorites found matching your search' : 'No favorite roasts yet'}
                </p>
                <p className="text-gray-500 mt-2">
                  {!searchTerm && 'Heart your favorite roasts to see them here!'}
                </p>
              </motion.div>
            ) : (
              filteredFavorites.map((roast, index) => (
                <motion.div
                  key={roast.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <RoastCard
                    roast={roast}
                    onFavorite={() => loadData()}
                    onShare={() => {}}
                    onCreateMeme={() => {}}
                  />
                </motion.div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default History
