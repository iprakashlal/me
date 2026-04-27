'use client'

import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'

interface NavbarProps {
  data: any
}

export function Navbar({ data }: NavbarProps) {
  const [isNavbarUpdated, setIsNavbarUpdated] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar')
      if (window.scrollY > 100) {
        navbar?.classList.add('update')
        setIsNavbarUpdated(true)
      } else {
        navbar?.classList.remove('update')
        setIsNavbarUpdated(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="navbar">
      <div className="container-fluid flex justify-between items-center">
        <div className="profile-bio-section hidden lg:block">
          <p className="text-sm leading-relaxed max-w-xs">
            {data.profile.bio}
          </p>
        </div>

        <div className="picture-zone" id="profilePic">
          <div className="image-holder"></div>
          <div className="active-nav-zone">
            <div className="active-nav">
              <div className="flex items-center justify-between px-4">
                <div className="resume-zone">
                  <a
                    href={data.profile.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-black transition-colors flex items-center gap-2"
                  >
                    <Download size={20} />
                    <span className="text-sm">Download Resume</span>
                  </a>
                </div>
                <div className="social-icons-zone flex gap-3" id="socialContentA">
                  {data.social.map((social: any) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.label}
                      className="text-primary hover:text-primary-dark transition-colors text-xl"
                    >
                      <i className={social.icon}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="navbar-translate flex justify-between items-center w-1/2">
          <span className="navbar-brand">
            ©powered by Prakash Lal
          </span>
          <div className="flex gap-4">
            <a
              href="/cms"
              className="text-primary hover:text-primary-dark transition-colors text-sm font-semibold hidden md:block"
            >
              CMS
            </a>
            <ul className="mobile-nav ml-auto">
              {data.navigation && data.navigation.map((nav: any) => (
                <li 
                  key={nav.id} 
                  className={`nav-item entity-${nav.id}-btn cursor-pointer`}
                  onClick={() => {
                    const section = document.getElementById(nav.sectionId)
                    if (section) {
                      section.click()
                    }
                  }}
                >
                  <p>{nav.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  )
}
