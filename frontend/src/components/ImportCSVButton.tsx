import { useRef, useState } from 'react'
import { api } from '../api/subjectApi'
import { Button } from '@/components/ui/button'
import { Upload } from 'lucide-react'

interface Props {
  onSuccess: () => void
}

export default function ImportCSVButton({ onSuccess }: Props) {
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append('file', file)
    setLoading(true)

    try {
      const res = await api.post('/subjects/import', formData)
      alert(`Imported ${res.data.count} subjects successfully`)
      onSuccess()
    } catch {
      alert('Import failed')
    } finally {
      setLoading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <Button
      variant="outline"
      disabled={loading}
      onClick={() => inputRef.current?.click()}
    >
      <Upload className="w-4 h-4" />
      {loading ? 'Importing…' : 'Import CSV'}
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleImport}
      />
    </Button>
  )
}
