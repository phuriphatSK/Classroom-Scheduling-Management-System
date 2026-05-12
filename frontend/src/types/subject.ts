export interface Subject {
  id: string

  subjectKey: string
  subjectCode: string
  subjectName: string

  section?: string
  room?: string

  dayOfWeek: string

  startTime: string
  endTime: string

  instructors: {
    instructor: {
      id: string
      name: string
    }
  }[]

  createdAt: string
  updatedAt: string
}