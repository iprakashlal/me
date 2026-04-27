'use client'

import { useEffect, useState } from 'react'
import { Plus, Trash2, Edit2, Save, X, AlertCircle } from 'lucide-react'

interface Skill {
  id: number
  score: number
  label: string
}

interface SkillsManagerProps {
  type: 'skills' | 'subskills'
}

export function SkillsManager({ type }: SkillsManagerProps) {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editForm, setEditForm] = useState<Skill | null>(null)
  const [showNewForm, setShowNewForm] = useState(false)
  const [newSkill, setNewSkill] = useState<Partial<Skill>>({ label: '', score: 50 })
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  useEffect(() => {
    fetchSkills()
  }, [type])

  const fetchSkills = async () => {
    try {
      const response = await fetch('/api/content')
      const data = await response.json()
      const skillsData = type === 'skills' ? data.skills : data.subSkills
      setSkills(skillsData)
      setLoading(false)
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to load skills' })
      setLoading(false)
    }
  }

  const handleSaveEdit = async () => {
    if (!editForm) return
    try {
      const updatedSkills = skills.map(s => s.id === editForm.id ? editForm : s)
      const fieldName = type === 'skills' ? 'skills' : 'subSkills'
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [fieldName]: updatedSkills }),
      })
      if (response.ok) {
        setSkills(updatedSkills)
        setEditingId(null)
        setEditForm(null)
        setMessage({ type: 'success', text: 'Skill updated!' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update skill' })
    }
  }

  const handleAddSkill = async () => {
    if (!newSkill.label) {
      setMessage({ type: 'error', text: 'Skill label is required' })
      return
    }
    try {
      const newId = Math.max(...skills.map(s => s.id), 0) + 1
      const skillToAdd: Skill = {
        id: newId,
        label: newSkill.label || '',
        score: newSkill.score || 50,
      }
      const updatedSkills = [...skills, skillToAdd]
      const fieldName = type === 'skills' ? 'skills' : 'subSkills'
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [fieldName]: updatedSkills }),
      })
      if (response.ok) {
        setSkills(updatedSkills)
        setShowNewForm(false)
        setNewSkill({ label: '', score: 50 })
        setMessage({ type: 'success', text: 'Skill added!' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add skill' })
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure?')) return
    try {
      const updatedSkills = skills.filter(s => s.id !== id)
      const fieldName = type === 'skills' ? 'skills' : 'subSkills'
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [fieldName]: updatedSkills }),
      })
      if (response.ok) {
        setSkills(updatedSkills)
        setMessage({ type: 'success', text: 'Skill deleted!' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete skill' })
    }
  }

  if (loading) return <div className="text-center py-8">Loading...</div>

  const title = type === 'skills' ? 'Main Skills' : 'Sub Skills'

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        <button
          onClick={() => setShowNewForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-semibold"
        >
          <Plus size={20} />
          Add {title}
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
        <SkillForm
          skill={newSkill as Skill}
          setSkill={setNewSkill}
          onSave={handleAddSkill}
          onCancel={() => setShowNewForm(false)}
          isNew
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skills.map(skill => (
          <div key={skill.id} className="border border-gray-200 rounded-lg p-4">
            {editingId === skill.id ? (
              <SkillForm
                skill={editForm!}
                setSkill={setEditForm}
                onSave={handleSaveEdit}
                onCancel={() => {
                  setEditingId(null)
                  setEditForm(null)
                }}
              />
            ) : (
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{skill.label}</h3>
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Score</span>
                    <span className="text-lg font-bold text-primary">{skill.score}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${skill.score}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingId(skill.id)
                      setEditForm(skill)
                    }}
                    className="flex items-center gap-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm"
                  >
                    <Edit2 size={16} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(skill.id)}
                    className="flex items-center gap-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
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

function SkillForm({
  skill,
  setSkill,
  onSave,
  onCancel,
  isNew = false,
}: {
  skill: Skill
  setSkill: React.Dispatch<React.SetStateAction<any>>
  onSave: () => void
  onCancel: () => void
  isNew?: boolean
}) {
  return (
    <div className="border-t pt-4 space-y-3">
      <input
        type="text"
        placeholder="Skill Label"
        value={skill.label}
        onChange={(e) => setSkill((prev: any) => ({ ...prev, label: e.target.value }))}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
      />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Score: {skill.score}%
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={skill.score}
          onChange={(e) => setSkill((prev: any) => ({ ...prev, score: parseInt(e.target.value) }))}
          className="w-full"
        />
      </div>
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
