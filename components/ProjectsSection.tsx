'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

interface Project {
  id: number
  label: string
  keyTechs: string[]
  techSkills: string[]
  description: string
  projectLink: string
  ctaButton: string
}

interface ProjectsSectionProps {
  projects: Project[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [expandedCard, setExpandedCard] = useState<number | null>(null)
  const [showOverlay, setShowOverlay] = useState(false)

  useEffect(() => {
    const handleSectionClick = () => {
      // Section visibility is handled by SectionNavigationHandler
    }
    return () => {}
  }, [])

  const handleCardClick = (id: number) => {
    if (window.innerWidth >= 768) {
      setExpandedCard(id)
      setShowOverlay(true)
    }
  }

  const handleMinimize = () => {
    setExpandedCard(null)
    setShowOverlay(false)
  }

  return (
    <section className="section entity-project-btn project-section" id="entityProject">
      <div className="section-content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12">
              <h1 className="text-left text-5xl custom-title text-white opacity-20 font-bold">
                My projects & experiences
              </h1>
            </div>
          </div>
          <div className="row project-zone container" id="projectContentZone">
            {showOverlay && (
              <div className="overlay-blur" onClick={handleMinimize}></div>
            )}
            {projects.map((project) => (
              <div
                key={project.id}
                className={`col-lg-3 col-md-6 card-stack transition-all duration-300 cursor-pointer ${
                  expandedCard === project.id ? 'expanded' : ''
                }`}
                onClick={() => handleCardClick(project.id)}
              >
                <div className="project-card">
                  {expandedCard === project.id && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleMinimize()
                      }}
                      className="absolute right-5 top-3 text-2xl z-10 hover:text-red-500 transition-colors"
                    >
                      <X size={24} />
                    </button>
                  )}
                  <h5 className="text-lg font-semibold text-black mb-3">
                    {project.label}
                  </h5>
                  <div className="key-points mb-4">
                    <div className="flex gap-4">
                      <div className="p-skills flex-1 text-black text-sm">
                        <ul className="list-disc list-inside">
                          {project.keyTechs.map((tech, idx) => (
                            <li key={idx}>{tech}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="tech-skills flex-1 text-black text-sm">
                        <ul className="list-disc list-inside">
                          {project.techSkills.map((skill, idx) => (
                            <li key={idx}>{skill}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <p className="project-description text-black text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="absolute bottom-4 right-4 flex gap-3">
                    <a
                      href={project.projectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link text-primary hover:text-primary-dark transition-colors font-semibold"
                    >
                      {project.ctaButton}
                    </a>
                    <span className="card-preview-cta text-gray-500 hover:text-black transition-colors cursor-pointer">
                      Read more
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
