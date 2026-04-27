'use client'

import { useEffect, useState } from 'react'

export function useSectionNavigation() {
  const [openSection, setOpenSection] = useState<string | null>(null)

  useEffect(() => {
    // Project buttons
    const projectBtns = document.querySelectorAll('.entity-project-btn')
    projectBtns.forEach(btn => {
      btn.addEventListener('click', () => handleOpenSection('entityProject'))
    })

    // Skill buttons
    const skillBtns = document.querySelectorAll('.entity-skill-btn')
    skillBtns.forEach(btn => {
      btn.addEventListener('click', () => handleOpenSection('entitySkill'))
    })

    // Contact buttons
    const contactBtns = document.querySelectorAll('.entity-contact-btn')
    contactBtns.forEach(btn => {
      btn.addEventListener('click', () => handleOpenSection('entityContact'))
    })

    // Close button
    const closeBtn = document.querySelector('.close-btn')
    closeBtn?.addEventListener('click', () => handleCloseSection())

    return () => {
      projectBtns.forEach(btn => {
        btn.removeEventListener('click', () => {})
      })
      skillBtns.forEach(btn => {
        btn.removeEventListener('click', () => {})
      })
      contactBtns.forEach(btn => {
        btn.removeEventListener('click', () => {})
      })
      closeBtn?.removeEventListener('click', () => {})
    }
  }, [])

  const handleOpenSection = (sectionId: string) => {
    const navbar = document.getElementById('navbar')
    const profilePic = document.getElementById('profilePic')
    const titleName = document.getElementById('titleName')
    const masterID = document.getElementById('masterID')
    const section = document.getElementById(sectionId)

    if (!navbar || !profilePic || !titleName || !masterID || !section) return

    profilePic.classList.add('locate')
    navbar.classList.add('update')
    ;(titleName as HTMLElement).style.transform = 'translate3d(0px, 300px, 0px)'
    
    section.classList.add('visible')
    masterID.classList.add('open-files')

    // Hide other sections
    const otherSections = Array.from(
      document.querySelectorAll('.section:not(#' + sectionId + ')')
    ) as HTMLElement[]
    otherSections.forEach(s => {
      s.classList.remove('visible')
    })

    setOpenSection(sectionId)
  }

  const handleCloseSection = () => {
    const navbar = document.getElementById('navbar')
    const profilePic = document.getElementById('profilePic')
    const titleName = document.getElementById('titleName')
    const masterID = document.getElementById('masterID')
    const sections = document.querySelectorAll('.section')

    if (!navbar || !profilePic || !titleName || !masterID) return

    profilePic.classList.remove('locate')
    navbar.classList.remove('update')
    ;(titleName as HTMLElement).style.transform = 'translate3d(0px, 0px, 0px)'
    
    sections.forEach(s => {
      s.classList.remove('visible')
    })
    masterID.classList.remove('open-files')

    setOpenSection(null)
  }

  return { openSection, handleOpenSection, handleCloseSection }
}
