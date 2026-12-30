import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Car, MapPin, Clock, TrendingUp, AlertCircle, CheckCircle, ParkingCircle, Navigation, Calendar, DollarSign } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [parkingData, setParkingData] = useState([])
  const [zones, setZones] = useState([])

  useEffect(() => {
    const generateParkingData = () => {
      const data = []
      for (let i = 0; i < 24; i++) {
        data.push({
          time: `${i}:00`,
          occupancy: Math.floor(Math.random() * 40 + 60),
          prediction: Math.floor(Math.random() * 40 + 60),
          capacity: 100
        })
      }
      setParkingData(data)
    }

    const generateZones = () => {
      const zoneData = [
        { id: 'Z1', name: 'Downtown', occupancy: 87, capacity: 450, rate: 3.50, prediction: 'high' },
        { id: 'Z2', name: 'Shopping Mall', occupancy: 72, capacity: 600, rate: 2.00, prediction: 'medium' },
        { id: 'Z3', name: 'Airport', occupancy: 94, capacity: 1200, rate: 5.00, prediction: 'critical' },
        { id: 'Z4', name: 'Residential', occupancy: 45, capacity: 300, rate: 1.50, prediction: 'low' },
        { id: 'Z5', name: 'Stadium', occupancy: 23, capacity: 800, rate: 4.00, prediction: 'low' }
      ]
      setZones(zoneData)
    }

    generateParkingData()
    generateZones()
  }, [])

  const glassCard = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px'
  }

  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="flex flex-wrap gap-4 items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600">
              <Car className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                SmartPark
              </h1>
              <p className="text-gray-400 text-sm">AI-Driven Urban Parking Prediction</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 min-w-0">{['dashboard', 'zones', 'analytics'].map(tab => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Spots', value: '3,350', icon: ParkingCircle, color: 'blue' },
                  { label: 'Current Occupancy', value: '68.4%', icon: Car, color: 'indigo' },
                  { label: 'Avg Find Time', value: '4.2 min', icon: Clock, color: 'purple' },
                  { label: 'Revenue Today', value: '$12,450', icon: DollarSign, color: 'green' }
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05 }}
                    style={glassCard}
                    className="p-6"
                  >
                    <stat.icon className={`w-6 h-6 text-${stat.color}-400 mb-3`} />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-400" />
                    Occupancy Prediction (24h)
                  </h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={parkingData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="time" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Area type="monotone" dataKey="occupancy" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} name="Actual" />
                      <Line type="monotone" dataKey="prediction" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 5" name="Predicted" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-400" />
                    Zone Status
                  </h2>
                  <div className="space-y-3">
                    {zones.map((zone, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        className={`p-4 rounded-xl border ${
                          zone.prediction === 'critical' ? 'bg-red-500/10 border-red-500/30' :
                          zone.prediction === 'high' ? 'bg-orange-500/10 border-orange-500/30' :
                          zone.prediction === 'medium' ? 'bg-yellow-500/10 border-yellow-500/30' :
                          'bg-green-500/10 border-green-500/30'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <ParkingCircle className="w-5 h-5" />
                            <span className="font-semibold">{zone.name}</span>
                          </div>
                          <span className={`text-sm font-medium ${
                            zone.prediction === 'critical' ? 'text-red-400' :
                            zone.prediction === 'high' ? 'text-orange-400' :
                            zone.prediction === 'medium' ? 'text-yellow-400' :
                            'text-green-400'
                          }`}>
                            {zone.prediction.toUpperCase()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">{zone.occupancy}/{zone.capacity} spots</span>
                          <span className="text-gray-400">${zone.rate}/hr</span>
                        </div>
                        <div className="mt-2 h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${
                              zone.occupancy > 90 ? 'bg-red-500' :
                              zone.occupancy > 70 ? 'bg-orange-500' :
                              zone.occupancy > 50 ? 'bg-yellow-500' :
                              'bg-green-500'
                            }`}
                            style={{ width: `${zone.occupancy}%` }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={glassCard} className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-blue-400" />
                  Smart Recommendations
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { title: 'Best Time to Park', value: '2:00 PM - 4:00 PM', icon: Clock, color: 'green' },
                    { title: 'Cheapest Zone', value: 'Residential (Z4)', icon: DollarSign, color: 'blue' },
                    { title: 'Shortest Wait', value: 'Stadium (Z5)', icon: Car, color: 'purple' }
                  ].map((rec, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      className="p-4 rounded-xl bg-white/5 border border-white/10"
                    >
                      <rec.icon className={`w-6 h-6 text-${rec.color}-400 mb-2`} />
                      <p className="text-gray-400 text-sm mb-1">{rec.title}</p>
                      <p className="font-semibold">{rec.value}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'zones' && (
            <motion.div
              key="zones"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-400" />
                Parking Zone Management
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {zones.map((zone, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="p-6 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <ParkingCircle className="w-6 h-6 text-blue-400" />
                        <span className="font-semibold">{zone.name}</span>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-400">
                        {zone.id}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Occupancy</span>
                        <span className="font-semibold">{zone.occupancy}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Capacity</span>
                        <span className="font-semibold">{zone.capacity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Rate</span>
                        <span className="font-semibold">${zone.rate}/hr</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Prediction</span>
                        <span className={`font-medium ${
                          zone.prediction === 'critical' ? 'text-red-400' :
                          zone.prediction === 'high' ? 'text-orange-400' :
                          zone.prediction === 'medium' ? 'text-yellow-400' :
                          'text-green-400'
                        }`}>
                          {zone.prediction}
                        </span>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full mt-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 font-semibold"
                    >
                      View Details
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                Parking Analytics
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Peak Hours Analysis</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={parkingData.slice(0, 12)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="time" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Bar dataKey="occupancy" fill="#3b82f6" name="Occupancy %" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-4">Revenue Trend</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={parkingData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="time" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Line type="monotone" dataKey="prediction" stroke="#8b5cf6" strokeWidth={2} name="Revenue ($)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Avg Duration', value: '2.4 hrs' },
                  { label: 'Turnover Rate', value: '4.2/day' },
                  { label: 'Peak Hour', value: '5:00 PM' },
                  { label: 'Efficiency', value: '89.3%' }
                ].map((metric, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                    <p className="text-2xl font-bold text-blue-400">{metric.value}</p>
                    <p className="text-gray-400 text-sm">{metric.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default App
