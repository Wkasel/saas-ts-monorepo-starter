import { Label } from '@app/ui/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@app/ui/components/ui/radio-group';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof RadioGroup> = {
  title: 'UI/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    defaultValue: {
      control: 'text',
      description: 'The initial value of the radio group.',
    },
    // value: { control: "text" }, // For controlled component
    // onValueChange: { action: "onValueChange" },
    disabled: { control: 'boolean' },
    orientation: { control: 'radio', options: ['horizontal', 'vertical'] },
    loop: { control: 'boolean' },
  },
  // subcomponents: { RadioGroupItem }, // Removed due to type errors
};

export default meta;

type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  render: (args) => (
    <RadioGroup defaultValue="comfortable" {...args}>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="default" id="r1" />
        <Label htmlFor="r1">Default</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="comfortable" id="r2" />
        <Label htmlFor="r2">Comfortable</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="compact" id="r3" />
        <Label htmlFor="r3">Compact</Label>
      </div>
    </RadioGroup>
  ),
  args: {},
};

export const Horizontal: Story = {
  render: (args) => (
    <RadioGroup defaultValue="card" {...args}>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="card" id="h-r1" />
        <Label htmlFor="h-r1">Card</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="paypal" id="h-r2" />
        <Label htmlFor="h-r2">Paypal</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="apple" id="h-r3" />
        <Label htmlFor="h-r3">Apple Pay</Label>
      </div>
    </RadioGroup>
  ),
  args: {
    orientation: 'horizontal',
  },
};

export const DisabledOption: Story = {
  render: (args) => (
    <RadioGroup defaultValue="option1" {...args}>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option1" id="d-r1" />
        <Label htmlFor="d-r1">Option 1 (Enabled)</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option2" id="d-r2" disabled />
        <Label htmlFor="d-r2">Option 2 (Disabled Item)</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option3" id="d-r3" />
        <Label htmlFor="d-r3">Option 3 (Enabled)</Label>
      </div>
    </RadioGroup>
  ),
  args: {},
};

export const AllDisabled: Story = {
  render: (args) => (
    <RadioGroup defaultValue="optionA" {...args}>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="optionA" id="ad-r1" />
        <Label htmlFor="ad-r1">Option A</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="optionB" id="ad-r2" />
        <Label htmlFor="ad-r2">Option B</Label>
      </div>
    </RadioGroup>
  ),
  args: {
    disabled: true,
  },
};

export const Controlled: Story = {
  render: (argsFromStory) => {
    const [value, setValue] = React.useState('apple');
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { defaultValue, onValueChange, ...restArgs } = argsFromStory;

    return (
      <RadioGroup
        value={value}
        onValueChange={(val) => {
          setValue(val);
          if (argsFromStory.onValueChange) {
            (argsFromStory.onValueChange as (value: string) => void)(val);
          }
        }}
        {...restArgs}
      >
        <p className="text-sm text-muted-foreground mb-2">
          Selected: {value || 'None'}
        </p>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="apple" id="c-r1" />
          <Label htmlFor="c-r1">Apple</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="banana" id="c-r2" />
          <Label htmlFor="c-r2">Banana</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="orange" id="c-r3" />
          <Label htmlFor="c-r3">Orange</Label>
        </div>
      </RadioGroup>
    );
  },
  args: {
    // No defaultValue for controlled component
  },
  argTypes: {
    defaultValue: { control: false },
    value: { control: 'text' },
    onValueChange: { action: 'onValueChange' },
  },
};
