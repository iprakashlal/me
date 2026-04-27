'use client'

import { useState } from 'react'
import { ProjectsManager } from './ProjectsManager'
import { SkillsManager } from './SkillsManager'
import { ProfileManager } from './ProfileManager'
import { MenuManager } from './MenuManager'
import { Menu, X } from 'lucide-react'

type TabType = 'profile' | 'projects' | 'skills' | 'subskills' | 'menus'

export function CMSDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('profile')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary text-white shadow-lg">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Portfolio CMS</h1>
          <a 
            href="/"
            className="px-4 py-2 bg-white text-primary rounded-lg hover:bg-gray-100 transition-colors font-semibold"
          >
            View Portfolio
          </a>
        </div>
      </header>

      <div className="flex h-full">
        {/* Sidebar Navigation */}
        <nav className={`${mobileMenuOpen ? 'block' : 'hidden'} md:block fixed md:static w-full md:w-64 bg-white border-r border-gray-200 transition-all duration-300 z-40`}>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden absolute top-4 right-4 text-gray-600"
          >
            <X size={24} />
          </button>
          <ul className="p-4 space-y-2 mt-12 md:mt-0">
            <li>
              <button
                onClick={() => {
                  setActiveTab('profile')
                  setMobileMenuOpen(false)
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors font-medium ${
                  activeTab === 'profile'
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Profile Settings
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setActiveTab('projects')
                  setMobileMenuOpen(false)
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors font-medium ${
                  activeTab === 'projects'
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Projects
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setActiveTab('skills')
                  setMobileMenuOpen(false)
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors font-medium ${
                  activeTab === 'skills'
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Main Skills
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setActiveTab('subskills')
                  setMobileMenuOpen(false)
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors font-medium ${
                  activeTab === 'subskills'
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Sub Skills
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setActiveTab('menus')
                  setMobileMenuOpen(false)
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors font-medium ${
                  activeTab === 'menus'
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Navigation Menu
              </button>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden fixed bottom-6 right-6 bg-primary text-white p-4 rounded-full shadow-lg z-30"
        >
          <Menu size={24} />
        </button>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 w-full">
          {activeTab === 'profile' && <ProfileManager />}
          {activeTab === 'projects' && <ProjectsManager />}
          {activeTab === 'skills' && <SkillsManager type="skills" />}
          {activeTab === 'subskills' && <SkillsManager type="subskills" />}
          {activeTab === 'menus' && <MenuManager />}
        </main>
      </div>
    </div>
  )
}
