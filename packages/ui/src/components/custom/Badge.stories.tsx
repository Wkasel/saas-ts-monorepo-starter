import type { Meta, StoryObj } from '@storybook/react';
import { Check, Clock, Star, X } from 'lucide-react';
import { Badge } from './badge';

const meta = {
  title: 'UI/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'accent'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Badge',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary',
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Destructive',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline',
  },
};

export const Accent: Story = {
  args: {
    variant: 'accent',
    children: 'Accent',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large',
  },
};

export const WithIcon: Story = {
  args: {
    icon: <Check className="h-3 w-3" />,
    children: 'Approved',
  },
};

export const StatusBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default" icon={<Check className="h-3 w-3" />}>
        Approved
      </Badge>
      <Badge variant="secondary" icon={<Clock className="h-3 w-3" />}>
        Pending
      </Badge>
      <Badge variant="destructive" icon={<X className="h-3 w-3" />}>
        Rejected
      </Badge>
      <Badge variant="outline" icon={<Star className="h-3 w-3" />}>
        Featured
      </Badge>
      <Badge variant="accent">New</Badge>
    </div>
  ),
};

export const BadgeShowcase: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-medium">Badge Variants</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default">Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="accent">Accent</Badge>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Badge Sizes</h3>
        <div className="flex flex-wrap gap-2 items-center">
          <Badge size="sm">Small</Badge>
          <Badge size="default">Default</Badge>
          <Badge size="lg">Large</Badge>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Badges with Icons</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default" icon={<Check className="h-3 w-3" />}>
            Approved
          </Badge>
          <Badge variant="secondary" icon={<Clock className="h-3 w-3" />}>
            Pending
          </Badge>
          <Badge variant="destructive" icon={<X className="h-3 w-3" />}>
            Rejected
          </Badge>
          <Badge variant="outline" icon={<Star className="h-3 w-3" />}>
            Featured
          </Badge>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Use Cases</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="bg-primary/10">
            Pre-Qualified
          </Badge>
          <Badge variant="outline" className="bg-secondary/10">
            Low Rate
          </Badge>
          <Badge variant="outline" className="bg-accent/10">
            Limited Time
          </Badge>
          <Badge variant="outline" className="bg-green-500/10 text-green-600">
            Approved
          </Badge>
          <Badge variant="outline" className="bg-amber-500/10 text-amber-600">
            In Review
          </Badge>
          <Badge variant="outline" className="bg-red-500/10 text-red-600">
            Action Required
          </Badge>
        </div>
      </div>
    </div>
  ),
};
