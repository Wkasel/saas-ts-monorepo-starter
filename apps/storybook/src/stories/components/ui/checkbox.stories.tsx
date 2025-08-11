import { Checkbox } from '@app/ui';
import { Label } from '@app/ui'; // Assuming Label is exported or use native label
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/UI/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    checked: { control: 'boolean' }, // Can be 'indeterminate' too but boolean for simple control
  },
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms1" {...args} />
      <Label htmlFor="terms1">Accept terms and conditions</Label>
    </div>
  ),
  args: {},
};

export const Checked: Story = {
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms2" {...args} />
      <Label htmlFor="terms2">Subscribe to newsletter</Label>
    </div>
  ),
  args: {
    checked: true,
  },
};

export const Disabled: Story = {
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms3" {...args} />
      <Label htmlFor="terms3">Cannot uncheck this</Label>
    </div>
  ),
  args: {
    checked: true,
    disabled: true,
  },
};

export const WithText: Story = {
  render: (args) => (
    <div className="items-top flex space-x-2">
      <Checkbox id="terms4" {...args} />
      <div className="grid gap-1.5 leading-none">
        <Label htmlFor="terms4" className="font-medium">
          Accept terms and conditions
        </Label>
        <p className="text-sm text-muted-foreground">
          You agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  ),
  args: {},
};
