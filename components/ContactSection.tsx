'use client'

import { useEffect } from 'react'

interface ContactSectionProps {
  data: any
}

export function ContactSection({ data }: ContactSectionProps) {
  useEffect(() => {
    const contactFrame = document.querySelector('.contact-section')
    const contactCard = document.querySelector('.contact-card')
    const socialSlice = document.querySelector('.social-icons-zone-contact')

    if (!contactFrame || !contactCard || !socialSlice) return

    const handleMouseMove = (e: Event) => {
      const mouseEvent = e as MouseEvent
      const xAxis = ((window.innerWidth / 2) - mouseEvent.pageX) / 40
      const yAxis = ((window.innerHeight / 2) - mouseEvent.pageY) / 40
      ;(contactCard as HTMLElement).style.transform = `rotateX(${yAxis}deg) rotateY(${xAxis}deg)`
      ;(socialSlice as HTMLElement).style.transform = `translateZ(100px)`
    }

    const handleMouseLeave = (e: Event) => {
      ;(contactCard as HTMLElement).style.transform = `rotateX(0deg) rotateY(0deg)`
      ;(socialSlice as HTMLElement).style.transform = `translateZ(0px)`
    }

    contactFrame.addEventListener('mousemove', handleMouseMove)
    contactFrame.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      contactFrame.removeEventListener('mousemove', handleMouseMove)
      contactFrame.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <section className="section entity-contact-btn contact-section" id="entityContact">
      <div className="section-content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12">
              <h1 className="text-left text-5xl custom-title text-white opacity-20 font-bold">
                Contact me
              </h1>
            </div>
          </div>
          <div className="row">
            <div className="card-zone mx-auto py-32">
              <div className="contact-card">
                <div className="card-name-zone">
                  <h6 className="text-sm text-white mb-2">
                    *Click/Scan below QR to save my card
                  </h6>
                  <a href={data.profile.vcfFile} className="block">
                    <img
                      src="/images/prakash_lal.svg"
                      alt="QR Code"
                      className="w-24 mx-auto"
                    />
                  </a>
                </div>
                <div className="card-content-zone">
                  <h5 className="mb-4 text-white font-light">
                    <a
                      href={`mailto:${data.profile.email}`}
                      className="hover:text-primary transition-colors"
                    >
                      {data.profile.email}
                    </a>
                  </h5>
                  <div className="col-lg-12 social-icons-zone social-icons-zone-contact flex justify-center gap-4">
                    {data.social.map((social: any) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={social.label}
                        className="text-primary hover:text-primary-dark transition-colors text-2xl"
                      >
                        <i className={social.icon}></i>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
