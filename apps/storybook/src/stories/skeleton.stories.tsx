import { Skeleton } from '@app/ui/components/ui/skeleton';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof Skeleton> = {
  title: 'UI/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Custom CSS classes for the skeleton.',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  render: (args) => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" {...args} />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" {...args} />
        <Skeleton className="h-4 w-[200px]" {...args} />
      </div>
    </div>
  ),
  args: {},
};

export const CardSkeleton: Story = {
  render: (args) => (
    <div className="flex flex-col space-y-3 p-4 border rounded-md w-[300px]">
      <Skeleton className="h-[125px] w-full rounded-xl" {...args} />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" {...args} />
        <Skeleton className="h-4 w-[calc(100%-30px)]" {...args} />
      </div>
      <Skeleton className="h-10 w-[100px] self-end rounded-md mt-2" {...args} />
    </div>
  ),
  args: {},
};

export const TextBlockSkeleton: Story = {
  render: (args) => (
    <div className="space-y-2 w-[400px]">
      <Skeleton className="h-6 w-3/4" {...args} />
      <Skeleton className="h-4 w-full" {...args} />
      <Skeleton className="h-4 w-full" {...args} />
      <Skeleton className="h-4 w-5/6" {...args} />
      <Skeleton className="h-4 w-1/2" {...args} />
    </div>
  ),
  args: {},
};

export const AvatarSkeleton: Story = {
  render: (args) => <Skeleton className="h-16 w-16 rounded-full" {...args} />,
  args: {
    className: 'h-16 w-16 rounded-full', // Example to show className in controls
  },
};

export const CircleSkeleton: Story = {
  render: (args) => <Skeleton className="h-24 w-24 rounded-full" {...args} />,
  args: {},
};

export const RectangleSkeleton: Story = {
  render: (args) => <Skeleton className="h-24 w-48 rounded-md" {...args} />,
  args: {},
};
