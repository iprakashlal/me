'use client'

import { useEffect } from 'react'

interface HeroSectionProps {
  data: any
}

export function HeroSection({ data }: HeroSectionProps) {
  useEffect(() => {
    const frame = document.querySelector('.hero-section')
    const tileSlice = document.getElementById('profilePic')
    const portfolioPic = document.querySelector('.image-holder')
    const quickInfo = document.querySelector('.active-nav-zone')

    if (!frame || !tileSlice || !portfolioPic || !quickInfo) return

    const handleMouseMove = (e: Event) => {
      const mouseEvent = e as MouseEvent
      const xAxis = ((window.innerWidth / 2) - mouseEvent.pageX) / 50
      const yAxis = ((window.innerHeight / 2) - mouseEvent.pageY) / 50
      ;(tileSlice as HTMLElement).style.transform = `rotateX(${yAxis}deg) rotateY(${xAxis}deg)`
      ;(portfolioPic as HTMLElement).style.transform = `translateZ(100px)`
      ;(quickInfo as HTMLElement).style.transform = `translateZ(15px)`
    }

    const handleMouseLeave = (e: Event) => {
      ;(tileSlice as HTMLElement).style.transform = `rotateX(0deg) rotateY(0deg)`
      ;(portfolioPic as HTMLElement).style.transform = `translateZ(0px)`
      ;(quickInfo as HTMLElement).style.transform = `translateZ(0px)`
    }

    frame.addEventListener('mousemove', handleMouseMove)
    frame.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      frame.removeEventListener('mousemove', handleMouseMove)
      frame.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div className="hero-section">
      <div className="sky-zone absolute w-full h-full -z-10"></div>
      <div className="absolute w-full h-full z-20 opacity-20" style={{ backgroundImage: `url('/images/codeGraphic.png')`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'top', top: '25%' }}></div>
      <div className="name-zone" id="titleName">
        {data.profile.title}
      </div>
    </div>
  )
}
