import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Statistic from './statistics/statistics.jsx'
import FriendList from './friends/FriendsList.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Statistic  />
    <FriendList />
  </StrictMode>,
)
