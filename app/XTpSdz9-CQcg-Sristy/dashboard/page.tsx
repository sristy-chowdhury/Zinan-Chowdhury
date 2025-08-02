'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Video, Eye, EyeOff, TrendingUp, Activity } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalContent: 0,
    publishedContent: 0,
    totalVideos: 0,
    publishedVideos: 0
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [contentRes, videosRes] = await Promise.all([
        fetch('/api/content'),
        fetch('/api/videos')
      ])

      const contentData = await contentRes.json()
      const videosData = await videosRes.json()

      const publishedContent = contentData.content?.filter((c: any) => c.published).length || 0
      const publishedVideos = videosData.videos?.filter((v: any) => v.published).length || 0

      setStats({
        totalContent: contentData.total || 0,
        publishedContent,
        totalVideos: videosData.total || 0,
        publishedVideos
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const statCards = [
    {
      title: 'Total Content',
      value: stats.totalContent,
      description: 'Blog posts and documentation',
      icon: <FileText className="h-4 w-4" />,
      color: 'text-blue-500'
    },
    {
      title: 'Published Content',
      value: stats.publishedContent,
      description: 'Live on website',
      icon: <Eye className="h-4 w-4" />,
      color: 'text-green-500'
    },
    {
      title: 'Total Videos',
      value: stats.totalVideos,
      description: 'YouTube videos',
      icon: <Video className="h-4 w-4" />,
      color: 'text-purple-500'
    },
    {
      title: 'Published Videos',
      value: stats.publishedVideos,
      description: 'Live on website',
      icon: <Activity className="h-4 w-4" />,
      color: 'text-orange-500'
    }
  ]

  const quickActions = [
    {
      title: 'Create new blog post',
      href: '/XTpSdz9-CQcg-Sristy/dashboard/content/new?type=blog',
      icon: <FileText className="h-4 w-4" />
    },
    {
      title: 'Create new documentation',
      href: '/XTpSdz9-CQcg-Sristy/dashboard/content/new?type=documentation',
      icon: <FileText className="h-4 w-4" />
    },
    {
      title: 'Add new video',
      href: '/XTpSdz9-CQcg-Sristy/dashboard/videos/new',
      icon: <Video className="h-4 w-4" />
    }
  ]

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">Overview</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={stat.color}>
                  {stat.icon}
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">Quick Actions</h2>
        <Card className="bg-brand-card-bg dark:bg-brand-card-bg border-brand-secondary/20 dark:border-brand-secondary/30">
          <CardHeader>
            <CardTitle>Get Started</CardTitle>
            <CardDescription>
              Common tasks you can perform
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            {quickActions.map((action, index) => (
              <Link key={index} href={action.href}>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                >
                  {action.icon}
                  <span className="ml-2">{action.title}</span>
                </Button>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">Activity</h2>
        <Card className="bg-brand-card-bg dark:bg-brand-card-bg border-brand-secondary/20 dark:border-brand-secondary/30">
          <CardHeader>
            <CardTitle>Recent Updates</CardTitle>
            <CardDescription>
              Your latest content changes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-primary/10 rounded-full">
                  <TrendingUp className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    Content performance is improving
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Your published content is getting more engagement
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}