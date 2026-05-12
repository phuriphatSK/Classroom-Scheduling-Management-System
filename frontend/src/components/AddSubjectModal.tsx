import { useState } from 'react'
import { api } from '../api/subjectApi'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus } from 'lucide-react'

interface Props {
  onSuccess: () => void
}

const defaultForm = {
  subjectKey: '',
  subjectCode: '',
  subjectName: '',
  section: '',
  room: '',
  dayOfWeek: 'Monday',
  startTime: '08:00',
  endTime: '10:00',
  instructors: '',
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

export default function AddSubjectModal({ onSuccess }: Props) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState(defaultForm)

  const set = (key: keyof typeof defaultForm) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/subjects', {
        ...form,
        instructors: form.instructors
          .split('|')
          .map((s) => s.trim())
          .filter(Boolean),
      })
      setOpen(false)
      setForm(defaultForm)
      onSuccess()
    } catch {
      alert('Failed to create subject')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="w-4 h-4" />
        Add subject
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Add subject</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Subject key</Label>
                <Input required placeholder="CS101" value={form.subjectKey} onChange={set('subjectKey')} />
              </div>
              <div className="space-y-1.5">
                <Label>Subject code</Label>
                <Input required placeholder="240-101" value={form.subjectCode} onChange={set('subjectCode')} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Subject name</Label>
              <Input required placeholder="e.g. Programming Fundamentals" value={form.subjectName} onChange={set('subjectName')} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Section</Label>
                <Input placeholder="1" value={form.section} onChange={set('section')} />
              </div>
              <div className="space-y-1.5">
                <Label>Room</Label>
                <Input placeholder="LAB1" value={form.room} onChange={set('room')} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Day</Label>
              <Select value={form.dayOfWeek} onValueChange={(v) => setForm((p) => ({ ...p, dayOfWeek: v }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DAYS.map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Start time</Label>
                <Input type="time" value={form.startTime} onChange={set('startTime')} />
              </div>
              <div className="space-y-1.5">
                <Label>End time</Label>
                <Input type="time" value={form.endTime} onChange={set('endTime')} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Instructors</Label>
              <Input placeholder="John Doe | Jane Doe" value={form.instructors} onChange={set('instructors')} />
              <p className="text-xs text-muted-foreground">Separate multiple instructors with |</p>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Saving…' : 'Save subject'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
