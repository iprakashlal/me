'use client'

import { useEffect } from 'react'

export function SectionNavigationHandler() {
  useEffect(() => {
    let currentSection: string | null = null

    const openSection = (sectionId: string) => {
      if (currentSection === sectionId) return

      const navbar = document.getElementById('navbar')
      const profilePic = document.getElementById('profilePic')
      const titleName = document.getElementById('titleName')
      const masterID = document.getElementById('masterID')
      const section = document.getElementById(sectionId)

      if (!navbar || !profilePic || !titleName || !masterID || !section) return

      // Add classes for opening section
      profilePic.classList.add('locate')
      navbar.classList.add('update')
      ;(titleName as HTMLElement).style.transform = 'translate3d(0px, 300px, 0px)'

      section.classList.add('visible')
      masterID.classList.add('open-files')

      // Hide other sections
      const allSections = document.querySelectorAll('.section')
      allSections.forEach(s => {
        if (s.id !== sectionId) {
          s.classList.remove('visible')
        }
      })

      currentSection = sectionId
    }

    const closeSection = () => {
      const navbar = document.getElementById('navbar')
      const profilePic = document.getElementById('profilePic')
      const titleName = document.getElementById('titleName')
      const masterID = document.getElementById('masterID')

      if (!navbar || !profilePic || !titleName || !masterID) return

      profilePic.classList.remove('locate')
      navbar.classList.remove('update')
      ;(titleName as HTMLElement).style.transform = 'translate3d(0px, 0px, 0px)'

      const sections = document.querySelectorAll('.section')
      sections.forEach(s => {
        s.classList.remove('visible')
      })
      masterID.classList.remove('open-files')

      currentSection = null
    }

    // Attach click handlers to project buttons
    const projectBtns = document.querySelectorAll('.entity-project-btn')
    const projectHandler = () => openSection('entityProject')
    projectBtns.forEach(btn => {
      btn.addEventListener('click', projectHandler)
    })

    // Attach click handlers to skill buttons
    const skillBtns = document.querySelectorAll('.entity-skill-btn')
    const skillHandler = () => openSection('entitySkill')
    skillBtns.forEach(btn => {
      btn.addEventListener('click', skillHandler)
    })

    // Attach click handlers to contact buttons
    const contactBtns = document.querySelectorAll('.entity-contact-btn')
    const contactHandler = () => openSection('entityContact')
    contactBtns.forEach(btn => {
      btn.addEventListener('click', contactHandler)
    })

    // Attach click handler to close button
    const closeBtn = document.querySelector('.close-btn')
    if (closeBtn) {
      closeBtn.addEventListener('click', closeSection)
    }

    return () => {
      projectBtns.forEach(btn => {
        btn.removeEventListener('click', projectHandler)
      })
      skillBtns.forEach(btn => {
        btn.removeEventListener('click', skillHandler)
      })
      contactBtns.forEach(btn => {
        btn.removeEventListener('click', contactHandler)
      })
      closeBtn?.removeEventListener('click', closeSection)
    }
  }, [])

  return null
}
