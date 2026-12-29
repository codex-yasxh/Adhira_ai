import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ChatPage from './pages/ChatPage'
import Dashboard from './pages/Dashboard'
import Medicines from './pages/Medicines'
import Reminders from './pages/Reminders'
import SOS from './pages/SOS'
import FoodConflictPage from './pages/FoodConflictPage'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<ChatPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/medicines" element={<Medicines />} />
          <Route path="/food-conflicts" element={<FoodConflictPage />} />
          <Route path="/reminders" element={<Reminders />} />
          <Route path="/sos" element={<SOS />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

