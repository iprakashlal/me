'use client'

import { Loader } from '@/components/Loader'
import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { ProjectsSection } from '@/components/ProjectsSection'
import { SkillsSection } from '@/components/SkillsSection'
import { ContactSection } from '@/components/ContactSection'
import { CommentBox } from '@/components/CommentBox'
import { SectionNavigationHandler } from '@/components/SectionNavigationHandler'
import content from '@/data/content.json'

export default function Home() {
  return (
    <div id="masterID" className="w-full h-screen overflow-hidden">
      <Loader />
      <CommentBox />
      <Navbar data={content} />
      <HeroSection data={content} />
      <ProjectsSection projects={content.projects} />
      <SkillsSection skills={content.skills} subSkills={content.subSkills} />
      <ContactSection data={content} />
      <SectionNavigationHandler />
    </div>
  )
}
