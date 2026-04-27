'use client'

import { useEffect, useState } from 'react'

export function Loader() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Hide loader after 1.5 seconds or when page loads
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 1500)

    const handleLoad = () => {
      setIsVisible(false)
      clearTimeout(timer)
    }

    window.addEventListener('load', handleLoad)
    return () => {
      window.removeEventListener('load', handleLoad)
      clearTimeout(timer)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div className="loader">
      <div className="loader-content">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    </div>
  )
}
