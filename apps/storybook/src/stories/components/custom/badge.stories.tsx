import { Badge } from '@app/ui';
import type { Meta, StoryObj } from '@storybook/react';
import { CheckCircle } from 'lucide-react';

const meta: Meta<typeof Badge> = {
  title: 'Components/Custom/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'accent'],
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
    },
    icon: {
      control: { type: 'boolean' }, // Simple toggle for story, maps to icon presence
      mapping: {
        true: <CheckCircle className="h-3 w-3" />,
        false: undefined,
      },
    },
  },
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    children: 'Default Badge',
    variant: 'default',
    size: 'default',
  },
};

export const DestructiveWithIcon: Story = {
  args: {
    children: 'Error',
    variant: 'destructive',
    icon: <CheckCircle className="h-3 w-3" />,
  },
};

export const AccentLarge: Story = {
  args: {
    children: 'Accent Large',
    variant: 'accent',
    size: 'lg',
  },
};

export const OutlineSmall: Story = {
  args: {
    children: 'Outline Small',
    variant: 'outline',
    size: 'sm',
  },
};
