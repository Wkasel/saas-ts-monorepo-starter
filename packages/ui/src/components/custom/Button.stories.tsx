import type { Meta, StoryObj } from '@storybook/react';
import { ArrowRight, Download, Mail, Plus, Send } from 'lucide-react';
import { Button } from './button';

const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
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
        'xs',
        'sm',
        'default',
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
    isLoading: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'default',
    children: 'Apply Now!',
    size: 'default',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Get Pre-Qualified',
    size: 'default',
  },
};

export const Accent: Story = {
  args: {
    variant: 'accent',
    children: 'Schedule a Call',
    size: 'default',
  },
};

export const PrimaryOutline: Story = {
  args: {
    variant: 'primary-outline',
    children: 'My Account',
    size: 'default',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Apply Now!',
  },
};

export const ExtraLarge: Story = {
  args: {
    size: '2xl',
    children: 'Get Started Today',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Learn More',
  },
};

export const ExtraSmall: Story = {
  args: {
    size: 'xs',
    children: 'View Details',
  },
};

export const Rounded: Story = {
  args: {
    rounded: 'full',
    children: 'Get Started',
  },
};

export const FullWidth: Story = {
  args: {
    width: 'full',
    children: 'Submit Application',
  },
};

export const WithLeftIcon: Story = {
  args: {
    children: 'Download Guide',
    leftIcon: <Download className="h-4 w-4" />,
  },
};

export const WithRightIcon: Story = {
  args: {
    children: 'Next Step',
    rightIcon: <ArrowRight className="h-4 w-4" />,
  },
};

export const Loading: Story = {
  args: {
    children: 'Submit',
    isLoading: true,
  },
};

export const LoadingWithText: Story = {
  args: {
    children: 'Submit',
    isLoading: true,
    loadingText: 'Submitting...',
  },
};

export const Disabled: Story = {
  args: {
    children: 'Cannot Click',
    disabled: true,
  },
};

export const WithElevation: Story = {
  args: {
    children: 'Elevated Button',
    elevation: 'md',
  },
};

export const IconButton: Story = {
  args: {
    size: 'icon',
    children: <Plus className="h-4 w-4" />,
    'aria-label': 'Add item',
  },
};

export const ButtonShowcase: Story = {
  render: () => (
    <div className="flex flex-col gap-8 max-w-3xl">
      <div className="grid grid-cols-3 gap-4">
        <Button variant="default">Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="accent">Accent</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="primary-outline">Primary Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive">Destructive</Button>
      </div>

      <div className="grid grid-cols-5 gap-4">
        <Button size="xs">XS</Button>
        <Button size="sm">SM</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
        <Button size="xl">XL</Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Button rounded="none">Square</Button>
        <Button rounded="sm">Small Radius</Button>
        <Button rounded="lg">Large Radius</Button>
        <Button rounded="full">Pill</Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button leftIcon={<Mail className="h-4 w-4" />}>With Left Icon</Button>
        <Button rightIcon={<Send className="h-4 w-4" />}>
          With Right Icon
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Button isLoading>Loading</Button>
        <Button isLoading loadingText="Submitting...">
          Submit
        </Button>
        <Button disabled>Disabled</Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Button size="icon">
          <Plus className="h-4 w-4" />
        </Button>
        <Button size="icon-sm">
          <Plus className="h-4 w-4" />
        </Button>
        <Button size="icon-lg">
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  ),
};
