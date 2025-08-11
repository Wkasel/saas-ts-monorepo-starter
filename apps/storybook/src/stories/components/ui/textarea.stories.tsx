import { Button } from '@app/ui/components/custom/button';
import { Label } from '@app/ui/components/ui/label';
import { Textarea } from '@app/ui/components/ui/textarea';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof Textarea> = {
  title: 'UI/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    value: { control: 'text' }, // For controlled component
    // onChange: { action: "onChange" },
    // rows: { control: "number" }, // native prop
  },
};

export default meta;

type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  render: (args) => <Textarea {...args} />,
  args: {
    placeholder: 'Type your message here.',
  },
};

export const WithLabel: Story = {
  render: (args) => (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="message">Your message</Label>
      <Textarea placeholder="Type your message here." id="message" {...args} />
    </div>
  ),
  args: {},
};

export const Disabled: Story = {
  render: (args) => <Textarea {...args} />,
  args: {
    placeholder: 'This textarea is disabled.',
    disabled: true,
    value: "You can't type here.",
  },
};

export const WithText: Story = {
  render: (args) => <Textarea {...args} />,
  args: {
    defaultValue:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
};

export const WithButton: Story = {
  render: (args) => (
    <div className="grid w-full gap-2 max-w-sm">
      <Textarea placeholder="Type your comment here." {...args} />
      <Button>Comment</Button>
    </div>
  ),
  args: {},
};

export const ControlledTextarea: Story = {
  render: (argsFromStory) => {
    const [text, setText] = React.useState('Initial controlled text');
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { value, onChange, ...restArgs } = argsFromStory;

    return (
      <div className="grid w-full gap-2 max-w-md">
        <Label htmlFor="controlled-message">Your Message</Label>
        <Textarea
          id="controlled-message"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (argsFromStory.onChange) {
              (
                argsFromStory.onChange as React.ChangeEventHandler<HTMLTextAreaElement>
              )(e);
            }
          }}
          placeholder="Type something..."
          {...restArgs}
        />
        <p className="text-sm text-muted-foreground">Current value: {text}</p>
      </div>
    );
  },
  args: {},
  argTypes: {
    value: { control: false },
    onChange: { action: 'onChange' },
  },
};
