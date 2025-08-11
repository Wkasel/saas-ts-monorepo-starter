import { Checkbox } from '@app/ui/components/ui/checkbox';
import { Input } from '@app/ui/components/ui/input';
import { Label } from '@app/ui/components/ui/label';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof Label> = {
  title: 'UI/Label',
  component: Label,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    htmlFor: {
      control: 'text',
      description: 'The id of the element the label is associated with.',
    },
    children: {
      control: 'text',
      description: 'The content of the label.',
    },
    // Add any other relevant props from the Label component if needed
  },
};

export default meta;

type Story = StoryObj<typeof Label>;

export const Default: Story = {
  render: (args) => (
    <div>
      <Label htmlFor="email-input" {...args}>
        Your email address
      </Label>
      <Input type="email" id="email-input" placeholder="name@example.com" />
    </div>
  ),
  args: {},
};

export const WithCheckbox: Story = {
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Checkbox id="terms-checkbox" />
      <Label htmlFor="terms-checkbox" {...args}>
        Accept terms and conditions
      </Label>
    </div>
  ),
  args: {
    // You can add specific args for the Label in this story if needed
    // For example, if Label had a 'required' prop: required: true
  },
};

export const CustomText: Story = {
  args: {
    htmlFor: 'custom-text-input',
    children: 'This is a custom label text!',
  },
  render: (args) => (
    <div>
      <Label {...args} />
      <Input
        type="text"
        id="custom-text-input"
        placeholder="Enter something..."
      />
    </div>
  ),
};
