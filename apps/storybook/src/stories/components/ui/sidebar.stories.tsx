// import Link from "next/link"; // Removing as SidebarMenuButton doesn't seem to support asChild for Link integration directly
import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
} from '@app/ui/components/ui/sidebar';
import type { Meta, StoryObj } from '@storybook/react';
import {
  BarChart2,
  ChevronDown,
  ExternalLink,
  FileText,
  Home,
  LogOut,
  Settings,
  Shield,
  Users,
} from 'lucide-react';
import * as React from 'react';

const meta: Meta<typeof Sidebar> = {
  title: 'UI/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof Sidebar>;

export const Default: Story = {
  render: (args) => (
    <div className="flex h-screen bg-background">
      <Sidebar {...args} className="w-72 border-r">
        <SidebarHeader className="p-4">
          <h3 className="text-lg font-semibold">App Name</h3>
        </SidebarHeader>

        <div className="flex-grow overflow-y-auto px-4 py-2 space-y-1">
          <SidebarMenu>
            <SidebarMenuButton
              onClick={() =>
                console.log("Simulating navigation: router.push('/dashboard')")
              }
            >
              <Home size={18} className="mr-2" />
              Dashboard
            </SidebarMenuButton>

            <SidebarMenuButton
              onClick={() =>
                console.log("Simulating navigation: router.push('/users')")
              }
            >
              <Users size={18} className="mr-2" />
              User Management
            </SidebarMenuButton>
          </SidebarMenu>

          <SidebarMenu className="mt-4">
            <h4 className="px-2 py-1 text-xs text-muted-foreground font-semibold">
              Analytics
            </h4>
            <SidebarMenuButton
              onClick={() => console.log('Action: View Reports')}
            >
              <FileText size={18} className="mr-2" />
              Reports
            </SidebarMenuButton>
            <SidebarMenuButton
              onClick={() => console.log('Action: View Performance')}
            >
              <BarChart2 size={18} className="mr-2" />
              Performance
            </SidebarMenuButton>
          </SidebarMenu>

          <SidebarMenuSub>
            <SidebarMenuSubButton>
              <Settings size={18} className="mr-2" />
              Configuration
              <ChevronDown size={16} className="ml-auto" />
            </SidebarMenuSubButton>
            <div className="ml-4 pl-2 border-l border-muted space-y-1 py-1">
              <SidebarMenuButton
                onClick={() =>
                  console.log(
                    "Simulating navigation: router.push('/settings/security')",
                  )
                }
              >
                <Shield size={16} className="mr-2" />
                Security Settings
              </SidebarMenuButton>
              <SidebarMenuButton
                onClick={() => console.log('Action: Open Preferences Modal')}
              >
                User Preferences
              </SidebarMenuButton>
            </div>
          </SidebarMenuSub>

          <SidebarMenu className="mt-auto pt-2 border-t border-border/50">
            <SidebarMenuButton
              onClick={() => window.open('https://example.com', '_blank')}
            >
              <ExternalLink size={18} className="mr-2" />
              External Link
            </SidebarMenuButton>
          </SidebarMenu>
        </div>

        <SidebarFooter className="p-4 border-t">
          <SidebarMenuButton onClick={() => console.log('Action: Sign Out')}>
            <LogOut size={18} className="mr-2" />
            Sign Out
          </SidebarMenuButton>
        </SidebarFooter>
      </Sidebar>
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-semibold">Main Content Area</h1>
        <p>
          This area would display the content related to the selected sidebar
          item.
        </p>
        <p className="mt-4">
          Sidebar is in <strong>{String(args.collapsible)}</strong> mode.
        </p>
      </main>
    </div>
  ),
  args: {
    side: 'left',
    variant: 'sidebar',
    collapsible: 'icon',
  },
};

export const OffCanvas: Story = {
  ...Default,
  args: {
    ...Default.args,
    collapsible: 'offcanvas',
  },
};

export const NonCollapsible: Story = {
  ...Default,
  args: {
    ...Default.args,
    collapsible: 'none',
  },
};
