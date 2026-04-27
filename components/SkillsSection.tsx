'use client'

import { useEffect, useState } from 'react'

interface Skill {
  id: number
  score: number
  label: string
}

interface SkillsSectionProps {
  skills: Skill[]
  subSkills: Skill[]
}

export function SkillsSection({ skills, subSkills }: SkillsSectionProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = document.getElementById('entitySkill')
    if (!section) return

    const handleClick = () => {
      setIsVisible(true)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  const calculateStrokeDashOffset = (score: number) => {
    return 251 - ((score / 100) * 251)
  }

  return (
    <section className="section entity-skill-btn skill-section" id="entitySkill">
      <div className="section-content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12">
              <h1 className="text-left text-5xl custom-title text-white opacity-20 font-bold">
                My skills
              </h1>
            </div>
          </div>

          {/* Main Skills */}
          <div className="row container" id="skillContentZone">
            {skills.map((skill) => (
              <div key={skill.id} className="col-lg-2 col-sm-6 col-xs-12 skill-stack">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="circle-meter w-full h-32"
                  viewBox="0 0 90 92"
                >
                  <circle cx="45" cy="46" r="39" className="back" />
                  <circle
                    cx="45"
                    cy="46"
                    r="41"
                    className="front"
                    style={{ strokeDashoffset: calculateStrokeDashOffset(skill.score) }}
                  />
                </svg>
                <div className="percent-zone text-4xl font-black text-white absolute inset-0 flex items-center justify-center">
                  {skill.score}
                  <span className="text-xl font-light">%</span>
                </div>
                <div className="custom-label text-center border-t border-cyan-500 py-1 mt-2 mb-3">
                  <h5 className="text-white font-light text-sm tracking-wider">
                    {skill.label}
                  </h5>
                </div>
              </div>
            ))}
          </div>

          {/* Sub Skills */}
          <div className="row container mt-8" id="subSkillContentZone">
            {subSkills.map((skill) => (
              <div key={skill.id} className="col-lg-6 sub-skill-zone mb-6">
                <h6 className="text-white font-light text-sm mb-2">
                  {skill.label}
                </h6>
                <svg
                  className="rect-meter w-full h-3"
                  viewBox="0 0 100 10"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    className="back"
                    height="100%"
                    rx="1%"
                    width="100%"
                    x="0"
                    y="0"
                  />
                  <rect
                    className="front"
                    height="100%"
                    rx="1%"
                    width={`${skill.score}%`}
                    x="0"
                    y="0"
                  />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
