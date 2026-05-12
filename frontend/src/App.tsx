import { useEffect, useState } from 'react'

import { api } from './api/subjectApi'

import SchedulePage from './pages/SchedulePage'
import AddSubjectModal from './components/AddSubjectModal'
import ImportCSVButton from './components/ImportCSVButton'
import SubjectTable from './components/SubjectTable'

import type { Subject } from './types/subject.ts'

function App() {
  const [subjects, setSubjects] = useState<Subject[]>([])

  const fetchSubjects = async () => {
    try {
      const res = await api.get('/subjects')
      setSubjects(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    api.get('/subjects')
      .then(res => setSubjects(res.data))
      .catch(console.error)
  }, [])

  const handleDelete = async (id: string) => {
    const confirmDelete = confirm('Delete this subject?')
    if (!confirmDelete) return

    try {
      await api.delete(`/subjects/${id}`)
      fetchSubjects()
    } catch (error) {
      console.error(error)
    }
  }

  const rooms = [...new Set(subjects.map((s) => s.room).filter(Boolean))]
  const instructors = [
    ...new Set(
      subjects.flatMap((s) => s.instructors.map((i) => i.instructor.name))
    ),
  ]

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-screen-xl mx-auto px-6 py-8 space-y-8">

        {/* Top bar */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              Classroom Scheduling System
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Faculty of Computer Science · 2024
            </p>
          </div>

          <div className="flex gap-2 shrink-0">
            <ImportCSVButton onSuccess={fetchSubjects} />
            <AddSubjectModal onSuccess={fetchSubjects} />
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total subjects', value: subjects.length },
            { label: 'Rooms used', value: rooms.length },
            { label: 'Instructors', value: instructors.length },
            { label: 'Days scheduled', value: 5 },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-gray-100 rounded-xl px-4 py-3"
            >
              <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
              <p className="text-2xl font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Subject table */}
        <SubjectTable subjects={subjects} onDelete={handleDelete} />

        {/* Schedule grid */}
        <SchedulePage />
      </div>
    </div>
  )
}

export default App