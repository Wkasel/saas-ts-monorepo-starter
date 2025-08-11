import { Label } from '@app/ui/components/ui/label';
import { Switch } from '@app/ui/components/ui/switch';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof Switch> = {
  title: 'UI/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    checked: { control: 'boolean' },
    defaultChecked: { control: 'boolean' },
    // onCheckedChange: { action: "onCheckedChange" },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    name: { control: 'text' },
    value: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" {...args} />
      <Label htmlFor="airplane-mode">Airplane Mode</Label>
    </div>
  ),
  args: {},
};

export const Checked: Story = {
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Switch id="notifications-on" {...args} />
      <Label htmlFor="notifications-on">Notifications On</Label>
    </div>
  ),
  args: {
    checked: true,
  },
};

export const Disabled: Story = {
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Switch id="bluetooth-disabled" {...args} />
      <Label
        htmlFor="bluetooth-disabled"
        className={args.disabled ? 'text-muted-foreground' : ''}
      >
        Bluetooth (disabled)
      </Label>
    </div>
  ),
  args: {
    disabled: true,
    checked: false, // Or true, to show disabled state in both states
  },
};

export const ControlledSwitch: Story = {
  render: (argsFromStory) => {
    const [isChecked, setIsChecked] = React.useState(false);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { checked, onCheckedChange, defaultChecked, ...restArgs } =
      argsFromStory;
    return (
      <div className="flex flex-col items-start space-y-2">
        <div className="flex items-center space-x-2">
          <Switch
            id="marketing-emails"
            checked={isChecked}
            onCheckedChange={(val) => {
              setIsChecked(val);
              if (argsFromStory.onCheckedChange) {
                (argsFromStory.onCheckedChange as (checked: boolean) => void)(
                  val,
                );
              }
            }}
            {...restArgs}
          />
          <Label htmlFor="marketing-emails">Marketing emails</Label>
        </div>
        <p className="text-sm text-muted-foreground">
          Switch is: {isChecked ? 'On' : 'Off'}
        </p>
      </div>
    );
  },
  args: {},
  argTypes: {
    checked: { control: false }, // Disable control for checked as it's state-managed
    defaultChecked: { control: false },
    onCheckedChange: { action: 'onCheckedChange' }, // Allow action to be logged
  },
};
