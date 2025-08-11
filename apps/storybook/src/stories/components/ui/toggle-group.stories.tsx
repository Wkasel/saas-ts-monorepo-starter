import {
  ToggleGroup,
  ToggleGroupItem,
} from '@app/ui/components/ui/toggle-group';
import type { Meta, StoryObj } from '@storybook/react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from 'lucide-react';

const meta = {
  title: 'UI/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    type: { control: 'radio', options: ['single', 'multiple'] },
    variant: { control: 'radio', options: ['default', 'outline'] },
    size: { control: 'radio', options: ['default', 'sm', 'lg'] },
    disabled: { control: 'boolean' },
    // onValueChange: { action: "onValueChange" },
    // value: { control: "text" }, // For controlled single type
    // defaultValue: { control: "text" }, // For uncontrolled single type
  },
  // subcomponents: { ToggleGroupItem }, // Ensure this line is fully removed or correctly handled
} as Meta<typeof ToggleGroup>;

export default meta;

type Story = StoryObj<typeof ToggleGroup>;

export const Single: Story = {
  render: (args) => (
    <ToggleGroup type="single" {...args}>
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <Bold className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <Italic className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Toggle underline">
        <Underline className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  args: {
    type: 'single',
    variant: 'default',
    size: 'default',
    defaultValue: 'italic',
  },
};

export const Multiple: Story = {
  render: (args) => (
    <ToggleGroup type="multiple" {...args}>
      <ToggleGroupItem value="align-left" aria-label="Align left">
        <AlignLeft className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="align-center" aria-label="Align center">
        <AlignCenter className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="align-right" aria-label="Align right">
        <AlignRight className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  args: {
    type: 'multiple',
    variant: 'outline',
    defaultValue: ['align-left', 'align-center'], // For multiple type, value is string[]
  },
};

export const SmallSize: Story = {
  render: (args) => (
    <ToggleGroup type="single" {...args}>
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <Bold className="h-3 w-3" />{' '}
        {/* Adjusted icon size for sm ToggleGroup */}
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <Italic className="h-3 w-3" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  args: {
    type: 'single',
    size: 'sm',
  },
};

export const LargeSize: Story = {
  render: (args) => (
    <ToggleGroup type="multiple" {...args}>
      <ToggleGroupItem value="align-left" aria-label="Align left">
        <AlignLeft className="h-5 w-5" />{' '}
        {/* Adjusted icon size for lg ToggleGroup */}
      </ToggleGroupItem>
      <ToggleGroupItem value="align-center" aria-label="Align center">
        <AlignCenter className="h-5 w-5" />
      </ToggleGroupItem>
      <ToggleGroupItem value="align-right" aria-label="Align right">
        <AlignRight className="h-5 w-5" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  args: {
    type: 'multiple',
    size: 'lg',
    variant: 'outline',
  },
};

export const DisabledGroup: Story = {
  render: (args) => (
    <ToggleGroup type="single" {...args}>
      <ToggleGroupItem value="A">A</ToggleGroupItem>
      <ToggleGroupItem value="B">B</ToggleGroupItem>
      <ToggleGroupItem value="C">C</ToggleGroupItem>
    </ToggleGroup>
  ),
  args: {
    disabled: true,
    defaultValue: 'B',
  },
};
