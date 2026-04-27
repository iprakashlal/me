'use client'

import { useEffect, useState } from 'react'

export function Loader() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const handleLoad = () => {
      setIsVisible(false)
    }

    window.addEventListener('load', handleLoad)
    return () => window.removeEventListener('load', handleLoad)
  }, [])

  if (!isVisible) return null

  return (
    <div className="loader">
      Loading...
    </div>
  )
}
