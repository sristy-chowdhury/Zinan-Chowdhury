'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { useToast } from '@/hooks/use-toast'

interface VideoFormProps {
  initialData?: {
    id?: string
    title: string
    description: string
    youtubeId: string
    thumbnailUrl: string
    duration: string
    category: string
    tags: string[]
    published: boolean
  }
  isEdit?: boolean
}

export function VideoForm({ initialData, isEdit = false }: VideoFormProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    youtubeId: initialData?.youtubeId || '',
    thumbnailUrl: initialData?.thumbnailUrl || '',
    duration: initialData?.duration || '',
    category: initialData?.category || '',
    tags: initialData?.tags?.join(', ') || '',
    published: initialData?.published || false
  })

  const extractYoutubeId = (url: string) => {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/
    const match = url.match(regex)
    return match ? match[1] : url
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const url = isEdit 
        ? `/api/videos/${initialData?.id}`
        : '/api/videos'
      
      const method = isEdit ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          youtubeId: extractYoutubeId(formData.youtubeId),
          tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean)
        })
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: `Video ${isEdit ? 'updated' : 'added'} successfully`
        })
        router.push('/XTpSdz9-CQcg-Sristy/dashboard/videos')
      } else {
        const error = await response.json()
        toast({
          title: 'Error',
          description: error.error || 'Failed to save video',
          variant: 'destructive'
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="youtubeId">YouTube URL or Video ID</Label>
          <Input
            id="youtubeId"
            value={formData.youtubeId}
            onChange={(e) => setFormData({ ...formData, youtubeId: e.target.value })}
            placeholder="https://youtube.com/watch?v=... or video ID"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="duration">Duration</Label>
          <Input
            id="duration"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            placeholder="e.g., 10:30"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="thumbnailUrl">Thumbnail URL (optional)</Label>
        <Input
          id="thumbnailUrl"
          value={formData.thumbnailUrl}
          onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
          placeholder="Leave empty to use YouTube thumbnail"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="tags">Tags (comma separated)</Label>
        <Input
          id="tags"
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          placeholder="tutorial, coding, javascript"
        />
      </div>

      {formData.youtubeId && (
        <div className="space-y-2">
          <Label>Preview</Label>
          <div className="aspect-video max-w-2xl">
            <iframe
              className="w-full h-full rounded-lg"
              src={`https://www.youtube.com/embed/${extractYoutubeId(formData.youtubeId)}`}
              title="YouTube video preview"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      <div className="flex items-center space-x-2">
        <Switch
          id="published"
          checked={formData.published}
          onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
        />
        <Label htmlFor="published">Published</Label>
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : (isEdit ? 'Update' : 'Add')}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push('/XTpSdz9-CQcg-Sristy/dashboard/videos')}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}