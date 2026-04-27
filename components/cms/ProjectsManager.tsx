'use client'

import { useEffect, useState } from 'react'
import { Plus, Trash2, Edit2, Save, X, AlertCircle } from 'lucide-react'

interface Project {
  id: number
  label: string
  keyTechs: string[]
  techSkills: string[]
  description: string
  projectLink: string
  ctaButton: string
}

export function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editForm, setEditForm] = useState<Project | null>(null)
  const [showNewForm, setShowNewForm] = useState(false)
  const [newProject, setNewProject] = useState<Partial<Project>>({
    label: '',
    keyTechs: [],
    techSkills: [],
    description: '',
    projectLink: '',
    ctaButton: 'Coming soon',
  })
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/content')
      const data = await response.json()
      setProjects(data.projects)
      setLoading(false)
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to load projects' })
      setLoading(false)
    }
  }

  const handleEdit = (project: Project) => {
    setEditingId(project.id)
    setEditForm({ ...project })
  }

  const handleSaveEdit = async () => {
    if (!editForm) return
    try {
      const updatedProjects = projects.map(p => p.id === editForm.id ? editForm : p)
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projects: updatedProjects }),
      })
      if (response.ok) {
        setProjects(updatedProjects)
        setEditingId(null)
        setEditForm(null)
        setMessage({ type: 'success', text: 'Project updated!' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update project' })
    }
  }

  const handleAddProject = async () => {
    if (!newProject.label) {
      setMessage({ type: 'error', text: 'Project label is required' })
      return
    }
    try {
      const newId = Math.max(...projects.map(p => p.id), 0) + 1
      const projectToAdd: Project = {
        id: newId,
        label: newProject.label || '',
        keyTechs: newProject.keyTechs || [],
        techSkills: newProject.techSkills || [],
        description: newProject.description || '',
        projectLink: newProject.projectLink || '#',
        ctaButton: newProject.ctaButton || 'Coming soon',
      }
      const updatedProjects = [...projects, projectToAdd]
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projects: updatedProjects }),
      })
      if (response.ok) {
        setProjects(updatedProjects)
        setShowNewForm(false)
        setNewProject({
          label: '',
          keyTechs: [],
          techSkills: [],
          description: '',
          projectLink: '',
          ctaButton: 'Coming soon',
        })
        setMessage({ type: 'success', text: 'Project added!' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add project' })
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure?')) return
    try {
      const updatedProjects = projects.filter(p => p.id !== id)
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projects: updatedProjects }),
      })
      if (response.ok) {
        setProjects(updatedProjects)
        setMessage({ type: 'success', text: 'Project deleted!' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete project' })
    }
  }

  if (loading) return <div className="text-center py-8">Loading...</div>

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Projects</h2>
        <button
          onClick={() => setShowNewForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-semibold"
        >
          <Plus size={20} />
          Add Project
        </button>
      </div>

      {message && (
        <div className={`mb-4 p-4 rounded-lg flex items-center gap-2 ${
          message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          <AlertCircle size={20} />
          {message.text}
        </div>
      )}

      {showNewForm && (
        <ProjectForm
          project={newProject as Project}
          setProject={setNewProject}
          onSave={handleAddProject}
          onCancel={() => setShowNewForm(false)}
          isNew
        />
      )}

      <div className="space-y-4">
        {projects.map(project => (
          <div key={project.id} className="border border-gray-200 rounded-lg p-4">
            {editingId === project.id ? (
              <ProjectForm
                project={editForm!}
                setProject={setEditForm}
                onSave={handleSaveEdit}
                onCancel={() => {
                  setEditingId(null)
                  setEditForm(null)
                }}
              />
            ) : (
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{project.label}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(project)}
                    className="flex items-center gap-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                  >
                    <Edit2 size={16} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="flex items-center gap-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectForm({
  project,
  setProject,
  onSave,
  onCancel,
  isNew = false,
}: {
  project: Project
  setProject: React.Dispatch<React.SetStateAction<any>>
  onSave: () => void
  onCancel: () => void
  isNew?: boolean
}) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setProject((prev: any) => ({ ...prev, [name]: value }))
  }

  const handleArrayChange = (field: 'keyTechs' | 'techSkills', value: string) => {
    const arr = value.split(',').map(s => s.trim()).filter(s => s)
    setProject((prev: any) => ({ ...prev, [field]: arr }))
  }

  return (
    <div className="border-t pt-4 space-y-3">
      <input
        type="text"
        name="label"
        placeholder="Project Label"
        value={project.label}
        onChange={handleChange}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
      />
      <textarea
        name="description"
        placeholder="Description"
        value={project.description}
        onChange={handleChange}
        rows={2}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
      />
      <input
        type="text"
        placeholder="Key Technologies (comma separated)"
        value={project.keyTechs?.join(', ') || ''}
        onChange={(e) => handleArrayChange('keyTechs', e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
      />
      <input
        type="text"
        placeholder="Tech Skills (comma separated)"
        value={project.techSkills?.join(', ') || ''}
        onChange={(e) => handleArrayChange('techSkills', e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
      />
      <input
        type="text"
        name="projectLink"
        placeholder="Project Link"
        value={project.projectLink}
        onChange={handleChange}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
      />
      <input
        type="text"
        name="ctaButton"
        placeholder="CTA Button Text"
        value={project.ctaButton}
        onChange={handleChange}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
      />
      <div className="flex gap-2">
        <button
          onClick={onSave}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          <Save size={16} />
          Save
        </button>
        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors"
        >
          <X size={16} />
          Cancel
        </button>
      </div>
    </div>
  )
}
