import { useState, useEffect } from 'react'
import WelcomeMessage from './components/WelcomeMessage'
import generateMessage from './utilities/generateMessage'
import './styles.css'
export default function App() {
  const [userData, setUserData] = useState({
    hasEntered: false,
    pageLoadTime: new Date(),
    entranceTime: undefined,
    clickCoordinates: { offsetX: undefined, offsetY: undefined },
  })

  const handleClick = (e) => {
    setUserData((p) => ({
      ...p,
      hasEntered: true,
      entranceTime: new Date(),
      clickCoordinates: {
        offsetX: e.clientX,
        offsetY: e.clientY,
      },
    }))
  }

  if (userData.hasEntered) {
    generateMessage(userData)
  }

  return (
    <div>
      <button
        disabled={userData.hasEntered}
        className={userData.hasEntered ? 'activated' : 'unactivated'}
        onClick={handleClick}
      >
        {userData.hasEntered ? 'Bağlanıyor...' : 'Enter'}
      </button>

      <WelcomeMessage userData={userData} />
    </div>
  )
}
