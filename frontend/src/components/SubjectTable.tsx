import type { Subject } from '../types/subject'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Trash2 } from 'lucide-react'

interface Props {
  subjects: Subject[]
  onDelete: (id: string) => void
}

const dayVariant: Record<string, 'default' | 'secondary' | 'outline' | 'destructive'> = {
  Monday: 'default',
  Tuesday: 'secondary',
  Wednesday: 'outline',
  Thursday: 'secondary',
  Friday: 'default',
}

export default function SubjectTable({ subjects, onDelete }: Props) {
  if (subjects.length === 0) {
    return (
      <div className="rounded-xl border bg-card px-6 py-16 text-center">
        <p className="text-sm text-muted-foreground">
          No subjects yet. Add one or import a CSV file.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border bg-card overflow-hidden">
      <div className="px-5 py-3.5 border-b flex items-center justify-between">
        <span className="text-sm font-medium">Subject list</span>
        <span className="text-xs text-muted-foreground">{subjects.length} subjects</span>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            {['Code', 'Subject', 'Section', 'Room', 'Day', 'Time', 'Instructors', ''].map((col) => (
              <TableHead key={col}>{col}</TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {subjects.map((subject) => (
            <TableRow key={subject.id}>
              <TableCell>
                <Badge variant="secondary">{subject.subjectCode}</Badge>
              </TableCell>
              <TableCell className="font-medium">{subject.subjectName}</TableCell>
              <TableCell className="text-muted-foreground">{subject.section ?? '—'}</TableCell>
              <TableCell>{subject.room ?? '—'}</TableCell>
              <TableCell>
                <Badge variant={dayVariant[subject.dayOfWeek] ?? 'outline'}>
                  {subject.dayOfWeek}
                </Badge>
              </TableCell>
              <TableCell className="text-muted-foreground whitespace-nowrap">
                {subject.startTime} – {subject.endTime}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {subject.instructors.map((i) => i.instructor.name).join(', ') || '—'}
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(subject.id)}
                  className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
