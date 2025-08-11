import { Calendar } from '@app/ui';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof Calendar> = {
  title: 'Components/UI/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  render: (args) => {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    return (
      <Calendar
        {...args}
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border"
      />
    );
  },
};

export default meta;
type Story = StoryObj<typeof Calendar>;

export const Default: Story = {
  args: {
    // Props are mostly handled by the render function for interactivity
  },
};

export const WithSpecificMonth: Story = {
  args: {
    defaultMonth: new Date(2024, 0), // January 2024
    // selected: new Date(2024, 0, 15), // Example of pre-selected date
  },
};
