import Link from 'next/link';
import {
  Bell,
  Home,
  LogOut,
  Users,
  Settings,
} from 'lucide-react';

import { getSessionUser, destroySession } from '@/lib/auth';
import type { User } from '@/lib/definitions';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CertiTrackLogo } from './icons';
import { redirect } from 'next/navigation';

export default async function DashboardLayout({ children, active }: { children: React.ReactNode, active: 'dashboard' | 'students' }) {
  const user = await getSessionUser();
  if (!user) {
    redirect('/');
  }

  const getAvatarFallback = (name: string) => {
    const parts = name.split(' ');
    if (parts.length > 1) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };
  
  const dashboardLink = user.role === 'student' ? '/student/dashboard' : '/staff/dashboard';

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <CertiTrackLogo className="w-8 h-8 text-primary" />
            <h2 className="font-bold text-xl font-headline group-data-[collapsible=icon]:hidden">
              CertiTrack
            </h2>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={active === 'dashboard'} tooltip="Dashboard">
                <Link href={dashboardLink}>
                  <Home />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            {user.role === 'staff' && (
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={active === 'students'} tooltip="Students">
                  <Link href="/staff/dashboard">
                    <Users />
                    <span>Students</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
           <form action={async () => {
              'use server';
              await destroySession();
              redirect('/');
            }}>
              <SidebarMenuButton type="submit" tooltip="Log Out">
                <LogOut />
                <span>Log Out</span>
              </SidebarMenuButton>
           </form>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 sm:pt-4">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="overflow-hidden rounded-full"
              >
                <Avatar>
                  <AvatarImage src={`https://picsum.photos/seed/${user.id}/40/40`} alt={user.name} />
                  <AvatarFallback>{getAvatarFallback(user.name)}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{user.name}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem disabled>
                <Settings className="mr-2" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
               <form action={async () => {
                  'use server';
                  await destroySession();
                  redirect('/');
                }}>
                 <DropdownMenuItem asChild>
                    <button type="submit" className="w-full">
                      <LogOut className="mr-2" />
                      Logout
                    </button>
                 </DropdownMenuItem>
               </form>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
