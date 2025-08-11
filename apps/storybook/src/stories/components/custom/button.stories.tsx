import { Button } from '@app/ui';
import type { Meta, StoryObj } from '@storybook/react';
import { ArrowRight, Mail } from 'lucide-react';

const meta: Meta<typeof Button> = {
  title: 'Components/Custom/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'destructive',
        'outline',
        'secondary',
        'ghost',
        'link',
        'accent',
        'primary-outline',
        'accent-outline',
        'secondary-outline',
      ],
    },
    size: {
      control: 'select',
      options: [
        'default',
        'xs',
        'sm',
        'lg',
        'xl',
        '2xl',
        'icon',
        'icon-sm',
        'icon-lg',
      ],
    },
    rounded: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'xl', 'full', 'none'],
    },
    width: {
      control: 'select',
      options: ['default', 'full', 'auto'],
    },
    elevation: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
    },
    isLoading: { control: 'boolean' },
    loadingText: { control: 'text' },
    leftIcon: { control: false }, // Control via args in stories
    rightIcon: { control: false }, // Control via args in stories
    asChild: { control: 'boolean' },
  },
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: 'Default Button',
    variant: 'default',
    size: 'default',
  },
};

export const DestructiveLarge: Story = {
  args: {
    children: 'Delete',
    variant: 'destructive',
    size: 'lg',
  },
};

export const AccentWithLeftIcon: Story = {
  args: {
    variant: 'accent',
    size: 'default',
    leftIcon: <Mail className="h-4 w-4" />,
    children: 'Login with Email',
  },
};

export const OutlineWithRightIcon: Story = {
  args: {
    variant: 'outline',
    size: 'default',
    rightIcon: <ArrowRight className="h-4 w-4" />,
    children: 'Learn More',
  },
};

export const Loading: Story = {
  args: {
    children: 'Submit',
    variant: 'default',
    isLoading: true,
  },
};

export const LoadingWithCustomText: Story = {
  args: {
    variant: 'secondary',
    isLoading: true,
    loadingText: 'Processing your request...',
    // Children are ignored when loadingText is present and isLoading is true
  },
};

export const SecondaryFullRounded: Story = {
  args: {
    children: 'Full Rounded Button',
    variant: 'secondary',
    size: 'lg',
    rounded: 'full',
  },
};

export const GhostIcon: Story = {
  args: {
    variant: 'ghost',
    size: 'icon',
    children: <Mail className="h-5 w-5" />,
  },
};
