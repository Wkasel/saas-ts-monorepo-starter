import { Progress } from '@app/ui/components/ui/progress';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof Progress> = {
  title: 'UI/Progress',
  component: Progress,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    value: {
      control: { type: 'number', min: 0, max: 100, step: 1 },
      description: 'The current progress value (0-100).',
    },
    max: {
      control: { type: 'number', min: 1 },
      description: 'The maximum progress value. Defaults to 100.',
    },
    // className to customize styling if needed
  },
};

export default meta;

type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  args: {
    value: 33,
  },
  render: (args) => <Progress {...args} className="w-[60%]" />,
};

export const LoadingState: Story = {
  args: {
    value: undefined, // Or null, depending on how your Progress handles indeterminate state
  },
  render: (args) => (
    <div className="w-[60%]">
      <p className="text-sm text-muted-foreground mb-2">
        Simulating loading state (value: undefined)
      </p>
      <Progress {...args} />
    </div>
  ),
};

export const Complete: Story = {
  args: {
    value: 100,
  },
  render: (args) => <Progress {...args} className="w-[60%]" />,
};

export const FiftyPercent: Story = {
  args: {
    value: 50,
  },
  render: (args) => <Progress {...args} className="w-[60%]" />,
};

export const WithCustomMax: Story = {
  args: {
    value: 150,
    max: 200,
  },
  render: (args) => (
    <div className="w-[60%]">
      <p className="text-sm text-muted-foreground mb-2">
        Value: {args.value}, Max: {args.max}
      </p>
      <Progress {...args} />
    </div>
  ),
};

// Example of a dynamic progress bar
export const DynamicProgress: Story = {
  render: (args) => {
    const [progress, setProgress] = React.useState(10);

    React.useEffect(() => {
      const timer = setTimeout(() => setProgress(66), 1000);
      return () => clearTimeout(timer);
    }, []);

    return <Progress value={progress} {...args} className="w-[60%]" />;
  },
  args: {
    // value prop is controlled by state in this story
  },
  argTypes: {
    value: { control: false }, // Disable control for value as it's dynamic
  },
};
