'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Edit, Trash, Eye, EyeOff, Plus, FileText, BookOpen } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function ContentListPage() {
  const [content, setContent] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const response = await fetch('/api/content?limit=100')
      const data = await response.json()
      setContent(data.content || [])
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch content',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this content?')) return

    try {
      const response = await fetch(`/api/content/${id}`, { method: 'DELETE' })
      
      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Content deleted successfully'
        })
        fetchContent()
      } else {
        toast({
          title: 'Error',
          description: 'Failed to delete content',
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
          <h2 className="text-2xl font-bold tracking-tight">Content Management</h2>
          <p className="text-muted-foreground">Manage your blog posts and documentation</p>
        </div>
        <Link href="/XTpSdz9-CQcg-Sristy/dashboard/content/new">
          <Button className="bg-brand-cta dark:bg-brand-cta hover:bg-brand-cta/80 dark:hover:bg-brand-cta/80 text-white">
            <Plus className="mr-2 h-4 w-4" />
            New Content
          </Button>
        </Link>
      </div>

      <Card className="bg-brand-card-bg dark:bg-brand-card-bg border-brand-secondary/20 dark:border-brand-secondary/30">
        <CardHeader>
          <CardTitle>All Content</CardTitle>
        </CardHeader>
        <CardContent>
          {content.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
              <p className="mt-4 text-muted-foreground">No content found</p>
              <p className="text-sm text-muted-foreground opacity-70">Create your first content to get started</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {content.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.title}</TableCell>
                      <TableCell>
                        {item.type === 'BLOG' ? (
                          <Badge className="bg-brand-secondary/10 dark:bg-brand-secondary/20 text-brand-secondary dark:text-brand-highlight border-brand-secondary/50 dark:border-brand-secondary">
                            <FileText className="mr-1 h-3 w-3" />
                            Blog
                          </Badge>
                        ) : (
                          <Badge className="bg-brand-primary-light/10 dark:bg-brand-primary-light/20 text-brand-neutral-medium dark:text-brand-neutral-medium border-brand-primary-light/50 dark:border-brand-primary-light">
                            <BookOpen className="mr-1 h-3 w-3" />
                            Docs
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{item.category || '-'}</TableCell>
                      <TableCell>
                        {item.published ? (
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
                        {new Date(item.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Link href={`/XTpSdz9-CQcg-Sristy/dashboard/content/${item.id}/edit`}>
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
                            onClick={() => handleDelete(item.id)}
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