"use client";

import { useRouter, usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Video,
  LogOut,
  Plus,
  ChevronRight,
  Settings,
  User,
  Search,
  Home,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast({
        title: "Success",
        description: "Logged out successfully",
      });
      router.push("/");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout",
        variant: "destructive",
      });
    }
  };

  const mainNavItems = [
    {
      title: "Dashboard",
      href: "/XTpSdz9-CQcg-Sristy/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Content",
      href: "/XTpSdz9-CQcg-Sristy/dashboard/content",
      icon: FileText,
      items: [
        {
          title: "All Content",
          href: "/XTpSdz9-CQcg-Sristy/dashboard/content",
        },
        {
          title: "New Content",
          href: "/XTpSdz9-CQcg-Sristy/dashboard/content/new",
        },
      ],
    },
    {
      title: "Videos",
      href: "/XTpSdz9-CQcg-Sristy/dashboard/videos",
      icon: Video,
      items: [
        {
          title: "All Videos",
          href: "/XTpSdz9-CQcg-Sristy/dashboard/videos",
        },
        {
          title: "New Video",
          href: "/XTpSdz9-CQcg-Sristy/dashboard/videos/new",
        },
      ],
    },
  ];

  const getBreadcrumbs = () => {
    const segments = pathname.split("/").filter(Boolean);
    const breadcrumbs = [];

    if (segments.length > 2) {
      breadcrumbs.push({
        title: "Dashboard",
        href: "/XTpSdz9-CQcg-Sristy/dashboard",
      });

      if (segments[2] === "content") {
        breadcrumbs.push({
          title: "Content",
          href: "/XTpSdz9-CQcg-Sristy/dashboard/content",
        });
        if (segments[3] === "new") {
          breadcrumbs.push({ title: "New", href: null });
        }
      } else if (segments[2] === "videos") {
        breadcrumbs.push({
          title: "Videos",
          href: "/XTpSdz9-CQcg-Sristy/dashboard/videos",
        });
        if (segments[3] === "new") {
          breadcrumbs.push({ title: "New", href: null });
        }
      }
    }

    return breadcrumbs;
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar className="border-r bg-brand-primary dark:bg-brand-primary border-brand-secondary/20 dark:border-brand-secondary/30">
          <SidebarHeader className="flex items-left border-b border-brand-secondary/20 dark:border-brand-secondary/30 px-2 py-[15px] bg-brand-card-bg dark:bg-brand-card-bg">
            <div className="flex items-center gap-2 px-2">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-brand-secondary text-white">
                <LayoutDashboard className="size-4" />
              </div>
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="font-semibold text-brand-text-primary">
                  Admin Panel
                </span>
                <span className="text-xs text-brand-text-secondary">
                  Portfolio CMS
                </span>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-brand-text-secondary">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {mainNavItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        onClick={() => !item.items && router.push(item.href)}
                        isActive={pathname === item.href}
                        className="w-full"
                      >
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                        {item.items && (
                          <ChevronRight className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                        )}
                      </SidebarMenuButton>
                      {item.items && (
                        <SidebarMenuSub>
                          {item.items.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.href}>
                              <SidebarMenuSubButton
                                onClick={() => router.push(subItem.href)}
                                isActive={pathname === subItem.href}
                              >
                                <span>{subItem.title}</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="text-brand-text-secondary">
                Quick Actions
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      onClick={() =>
                        router.push(
                          "/XTpSdz9-CQcg-Sristy/dashboard/content/new"
                        )
                      }
                    >
                      <Plus className="size-4" />
                      <span>New Blog Post</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      onClick={() =>
                        router.push("/XTpSdz9-CQcg-Sristy/dashboard/videos/new")
                      }
                    >
                      <Plus className="size-4" />
                      <span>Add Video</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-brand-secondary/20 dark:border-brand-secondary/30 p-4">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => router.push("/")}
                  className="w-full"
                >
                  <Home className="size-4" />
                  <span>Back to Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <SidebarMenuButton className="w-full">
                      <Avatar className="size-6">
                        <AvatarFallback>A</AvatarFallback>
                      </Avatar>
                      <span className="ml-2">Admin</span>
                      <ChevronRight className="ml-auto size-4" />
                    </SidebarMenuButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    <DropdownMenuItem
                      onClick={() =>
                        router.push("/XTpSdz9-CQcg-Sristy/dashboard")
                      }
                    >
                      <User className="mr-2 size-4" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="mr-2 size-4" />
                      Settings
                    </DropdownMenuItem>
                    <Separator className="my-1" />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 size-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex flex-col">
          <header className="sticky top-0 z-10 flex items-center gap-4 border-b border-brand-secondary/20 dark:border-brand-secondary/30 bg-brand-card-bg dark:bg-brand-card-bg px-6 py-3">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-6" />
            <Breadcrumb>
              <BreadcrumbList>
                {getBreadcrumbs().map((crumb, index) => (
                  <BreadcrumbItem key={index}>
                    {crumb.href ? (
                      <>
                        <BreadcrumbLink onClick={() => router.push(crumb.href)}>
                          {crumb.title}
                        </BreadcrumbLink>
                        {index < getBreadcrumbs().length - 1 && (
                          <BreadcrumbSeparator />
                        )}
                      </>
                    ) : (
                      <BreadcrumbPage>{crumb.title}</BreadcrumbPage>
                    )}
                  </BreadcrumbItem>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
            <div className="ml-auto flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search..."
                  className="w-[200px] pl-8 lg:w-[300px]"
                />
              </div>
              <ThemeToggle />
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
