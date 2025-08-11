import { Button } from '@app/ui/components/custom/button';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@app/ui/components/ui/avatar';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@app/ui/components/ui/hover-card';
import type { Meta, StoryObj } from '@storybook/react';
import { CalendarDays } from 'lucide-react';
import * as React from 'react';

const meta: Meta<typeof HoverCard> = {
  title: 'UI/HoverCard',
  component: HoverCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof HoverCard>;

export const Default: Story = {
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <Button variant="link">@nextjs</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex justify-between space-x-4">
          <Avatar>
            <AvatarImage src="https://github.com/vercel.png" />
            <AvatarFallback>VC</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">@nextjs</h4>
            <p className="text-sm">
              The React Framework – created and maintained by @vercel.
            </p>
            <div className="flex items-center pt-2">
              <CalendarDays className="mr-2 h-4 w-4 opacity-70" />{' '}
              <span className="text-xs text-muted-foreground">
                Joined December 2021
              </span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
  args: {},
};

export const WithCustomTrigger: Story = {
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger>
        <span
          style={{
            border: '1px dashed gray',
            padding: '8px',
            cursor: 'default',
          }}
        >
          Hover over me!
        </span>
      </HoverCardTrigger>
      <HoverCardContent>
        <p>This is the hover card content.</p>
        <p>It can contain any React node.</p>
      </HoverCardContent>
    </HoverCard>
  ),
  args: {
    openDelay: 200,
    closeDelay: 100,
  },
};

export const WithDifferentPlacement: Story = {
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <Button variant="outline">Hover Me</Button>
      </HoverCardTrigger>
      <HoverCardContent side="top" className="w-auto">
        <p>Content shown on top.</p>
      </HoverCardContent>
    </HoverCard>
  ),
  args: {},
};
