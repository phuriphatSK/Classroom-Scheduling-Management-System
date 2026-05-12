import { useEffect, useMemo, useState } from 'react'

import { api } from '../api/subjectApi'
import type { Subject } from '../types/subject'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

// Color per slot — rotates by subjectKey hash for visual variety
const SLOT_COLORS = [
  'bg-blue-50 border-blue-400',
  'bg-teal-50 border-teal-400',
  'bg-amber-50 border-amber-400',
  'bg-purple-50 border-purple-400',
  'bg-pink-50 border-pink-400',
  'bg-green-50 border-green-400',
]

function slotColor(subjectKey: string) {
  let hash = 0
  for (const ch of subjectKey) hash = (hash * 31 + ch.charCodeAt(0)) & 0xff
  return SLOT_COLORS[hash % SLOT_COLORS.length]
}

export default function SchedulePage() {
  const [subjects, setSubjects] = useState<Subject[]>([])

  useEffect(() => {
    api.get('/subjects')
      .then(res => setSubjects(res.data))
      .catch(console.error)
  }, [])

  const rooms = useMemo(
    () => [...new Set(subjects.map((s) => s.room).filter(Boolean))] as string[],
    [subjects]
  )

  const timeSlots = useMemo(
    () => [...new Set(subjects.map((s) => s.startTime))].sort(),
    [subjects]
  )

  if (subjects.length === 0) return null

  return (
    <div className="space-y-6">
      {rooms.map((room) => (
        <div
          key={room}
          className="bg-white border border-gray-100 rounded-xl overflow-hidden"
        >
          {/* Card header */}
          <div className="px-5 py-3.5 border-b border-gray-100 flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm font-medium text-gray-500">
              Schedule grid
            </span>
            <span className="ml-1 px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-xs font-medium">
              {room}
            </span>
          </div>

          <div className="overflow-x-auto p-4">
            <table className="border-collapse w-full min-w-[540px]">
              <thead>
                <tr>
                  <th className="w-24 px-3 py-2 text-left text-xs font-medium text-gray-500 bg-gray-50 border border-gray-100 rounded-tl-lg">
                    Day
                  </th>
                  {timeSlots.map((time) => (
                    <th
                      key={time}
                      className="px-3 py-2 text-center text-xs font-medium text-gray-500 bg-gray-50 border border-gray-100 whitespace-nowrap"
                    >
                      {time}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {DAYS.map((day, dayIdx) => (
                  <tr key={day}>
                    <td
                      className={`px-3 py-2 text-xs font-medium text-gray-500 bg-gray-50 border border-gray-100 whitespace-nowrap ${dayIdx === DAYS.length - 1 ? 'rounded-bl-lg' : ''
                        }`}
                    >
                      {day}
                    </td>

                    {timeSlots.map((time) => {
                      const items = subjects.filter(
                        (s) =>
                          s.room === room &&
                          s.dayOfWeek === day &&
                          s.startTime === time
                      )

                      return (
                        <td
                          key={time}
                          className="border border-gray-100 p-1.5 align-top min-w-[150px]"
                        >
                          <div className="space-y-1.5">
                            {items.map((item) => (
                              <div
                                key={item.id}
                                className={`border-l-2 rounded-md px-2.5 py-2 ${slotColor(
                                  item.subjectKey
                                )}`}
                              >
                                <p className="text-[10px] font-medium text-gray-500 mb-0.5">
                                  {item.subjectCode}
                                </p>
                                <p className="text-xs font-semibold leading-snug">
                                  {item.subjectName}
                                </p>
                                <p className="text-[11px] text-gray-500 mt-1">
                                  {item.instructors
                                    .map((i) => i.instructor.name)
                                    .join(', ')}
                                </p>
                                <p className="text-[10px] text-gray-400 mt-0.5">
                                  {item.startTime} – {item.endTime}
                                </p>
                              </div>
                            ))}
                          </div>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}