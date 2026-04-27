'use client'

import { useState, useEffect } from 'react'
import { Plus, Trash2, Edit2 } from 'lucide-react'

interface MenuItem {
  id: string
  label: string
  sectionId: string
}

export function MenuManager() {
  const [menus, setMenus] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newMenu, setNewMenu] = useState<MenuItem>({
    id: '',
    label: '',
    sectionId: ''
  })

  // Available sections for menu items
  const availableSections = [
    { id: 'entityProject', label: 'Projects Section' },
    { id: 'entitySkill', label: 'Skills Section' },
    { id: 'entityContact', label: 'Contact Section' },
    { id: 'custom', label: 'Custom URL' }
  ]

  useEffect(() => {
    fetchMenus()
  }, [])

  const fetchMenus = async () => {
    try {
      const response = await fetch('/api/content')
      const data = await response.json()
      setMenus(data.navigation || [])
      setLoading(false)
    } catch (error) {
      console.error('Error fetching menus:', error)
      setLoading(false)
    }
  }

  const handleAddMenu = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newMenu.label || !newMenu.sectionId) {
      alert('Please fill in all fields')
      return
    }

    const updatedMenus = editingId
      ? menus.map(m => m.id === editingId ? newMenu : m)
      : [...menus, { ...newMenu, id: newMenu.id || Date.now().toString() }]

    try {
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ navigation: updatedMenus })
      })

      if (response.ok) {
        setMenus(updatedMenus)
        setNewMenu({ id: '', label: '', sectionId: '' })
        setEditingId(null)
      }
    } catch (error) {
      console.error('Error saving menu:', error)
      alert('Error saving menu item')
    }
  }

  const handleDeleteMenu = async (id: string) => {
    if (!confirm('Are you sure you want to delete this menu item?')) return

    const updatedMenus = menus.filter(m => m.id !== id)

    try {
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ navigation: updatedMenus })
      })

      if (response.ok) {
        setMenus(updatedMenus)
      }
    } catch (error) {
      console.error('Error deleting menu:', error)
      alert('Error deleting menu item')
    }
  }

  const handleEdit = (menu: MenuItem) => {
    setEditingId(menu.id)
    setNewMenu(menu)
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setNewMenu({ id: '', label: '', sectionId: '' })
  }

  if (loading) {
    return <div className="text-center text-gray-500">Loading menus...</div>
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6">Menu Items Manager</h2>

        {/* Add/Edit Form */}
        <form onSubmit={handleAddMenu} className="mb-8 border-b pb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              placeholder="Menu Label (e.g., 'Projects')"
              value={newMenu.label}
              onChange={(e) => setNewMenu({ ...newMenu, label: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={newMenu.sectionId}
              onChange={(e) => setNewMenu({ ...newMenu, sectionId: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Section</option>
              {availableSections.map(section => (
                <option key={section.id} value={section.id}>
                  {section.label}
                </option>
              ))}
            </select>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Plus size={18} />
                {editingId ? 'Update' : 'Add Menu'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>

        {/* Menus List */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold mb-4">Current Menu Items ({menus.length})</h3>
          {menus.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No menu items yet. Create one above.</p>
          ) : (
            menus.map((menu) => (
              <div
                key={menu.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{menu.label}</p>
                  <p className="text-sm text-gray-500">
                    Section: {availableSections.find(s => s.id === menu.sectionId)?.label || menu.sectionId}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(menu)}
                    className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDeleteMenu(menu.id)}
                    className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
