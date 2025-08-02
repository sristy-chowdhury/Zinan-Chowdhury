'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Edit, Trash, Eye, EyeOff, Plus, Play, Video } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function VideoListPage() {
  const [videos, setVideos] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchVideos()
  }, [])

  const fetchVideos = async () => {
    try {
      const response = await fetch('/api/videos?limit=100')
      const data = await response.json()
      setVideos(data.videos || [])
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch videos',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this video?')) return

    try {
      const response = await fetch(`/api/videos/${id}`, { method: 'DELETE' })
      
      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Video deleted successfully'
        })
        fetchVideos()
      } else {
        toast({
          title: 'Error',
          description: 'Failed to delete video',
          variant: 'destructive'
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong',
        variant: 'destructive'
      })
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Video Management</h2>
          <p className="text-muted-foreground">Manage your YouTube video content</p>
        </div>
        <Link href="/XTpSdz9-CQcg-Sristy/dashboard/videos/new">
          <Button className="bg-brand-cta dark:bg-brand-cta hover:bg-brand-cta/80 dark:hover:bg-brand-cta/80 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Add Video
          </Button>
        </Link>
      </div>

      <Card className="bg-brand-card-bg dark:bg-brand-card-bg border-brand-secondary/20 dark:border-brand-secondary/30">
        <CardHeader>
          <CardTitle>All Videos</CardTitle>
        </CardHeader>
        <CardContent>
          {videos.length === 0 ? (
            <div className="text-center py-12">
              <Video className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
              <p className="mt-4 text-muted-foreground">No videos found</p>
              <p className="text-sm text-muted-foreground opacity-70">Add your first video to get started</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Thumbnail</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {videos.map((video) => (
                    <TableRow key={video.id}>
                      <TableCell>
                        <div className="relative w-24 h-14 bg-muted rounded overflow-hidden">
                          <img
                            src={video.thumbnailUrl || `https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                            alt={video.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                            <Play className="h-6 w-6 text-white opacity-80" />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{video.title}</TableCell>
                      <TableCell className="text-muted-foreground">{video.category || '-'}</TableCell>
                      <TableCell className="text-muted-foreground">{video.duration || '-'}</TableCell>
                      <TableCell>
                        {video.published ? (
                          <Badge className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/50">
                            <Eye className="mr-1 h-3 w-3" />
                            Published
                          </Badge>
                        ) : (
                          <Badge className="bg-gray-100 dark:bg-brand-neutral-light/10 text-gray-600 dark:text-brand-text-secondary border-gray-300 dark:border-brand-neutral-light">
                            <EyeOff className="mr-1 h-3 w-3" />
                            Draft
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(video.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Link href={`/XTpSdz9-CQcg-Sristy/dashboard/videos/${video.id}/edit`}>
                            <Button 
                              size="sm" 
                              variant="outline"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(video.id)}
                          >
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}