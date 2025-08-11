import { Toggle } from '@app/ui/components/ui/toggle';
import type { Meta, StoryObj } from '@storybook/react';
import { Bold, Italic, Underline } from 'lucide-react';

const meta: Meta<typeof Toggle> = {
  title: 'UI/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    pressed: { control: 'boolean' },
    defaultPressed: { control: 'boolean' },
    // onPressedChange: { action: "onPressedChange" },
    disabled: { control: 'boolean' },
    variant: { control: 'radio', options: ['default', 'outline'] },
    size: { control: 'radio', options: ['default', 'sm', 'lg'] },
    'aria-label': { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
  render: (args) => (
    <Toggle {...args} aria-label="Toggle bold">
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
  args: {},
};

export const WithText: Story = {
  render: (args) => <Toggle {...args}>Enable Feature</Toggle>,
  args: {
    variant: 'outline',
  },
};

export const Small: Story = {
  render: (args) => (
    <Toggle {...args} aria-label="Toggle italic">
      <Italic className="h-4 w-4" />
    </Toggle>
  ),
  args: {
    size: 'sm',
  },
};

export const Large: Story = {
  render: (args) => (
    <Toggle {...args} aria-label="Toggle underline">
      <Underline className="h-4 w-4" />
    </Toggle>
  ),
  args: {
    size: 'lg',
    variant: 'outline',
    defaultPressed: true,
  },
};

export const Disabled: Story = {
  render: (args) => (
    <Toggle {...args} aria-label="Toggle disabled">
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
  args: {
    disabled: true,
    pressed: true, // Show pressed state while disabled
  },
};
