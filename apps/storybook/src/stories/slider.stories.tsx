import { Slider } from '@app/ui/components/ui/slider';
import { cn } from '@app/ui/lib/utils';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof Slider> = {
  title: 'UI/Slider',
  component: Slider,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    defaultValue: { control: 'object' }, // Array of numbers e.g. [50]
    value: { control: 'object' }, // Array of numbers, for controlled state
    // onValueChange: { action: "onValueChange" },
    disabled: { control: 'boolean' },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    orientation: { control: 'radio', options: ['horizontal', 'vertical'] },
    dir: { control: 'radio', options: ['ltr', 'rtl'] },
    inverted: { control: 'boolean' },
    minStepsBetweenThumbs: { control: 'number' },
  },
};

export default meta;

type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  render: (args) => (
    <Slider
      defaultValue={[50]}
      max={100}
      step={1}
      className={cn('w-[60%]', args.className)}
      {...args}
    />
  ),
  args: {
    className: 'w-[60%]',
  },
};

export const VerticalSlider: Story = {
  render: (args) => (
    <Slider
      defaultValue={[25]}
      max={100}
      step={1}
      orientation="vertical"
      className={cn('h-32', args.className)} // Ensure height for vertical
      {...args}
    />
  ),
  args: {
    orientation: 'vertical',
    className: 'h-32',
  },
};

export const RangeSlider: Story = {
  render: (args) => (
    <Slider
      defaultValue={[25, 75]}
      max={100}
      step={1}
      minStepsBetweenThumbs={10}
      className={cn('w-[80%]', args.className)}
      {...args}
    />
  ),
  args: {
    defaultValue: [25, 75],
    minStepsBetweenThumbs: 10,
    className: 'w-[80%]',
  },
};

export const DisabledSlider: Story = {
  render: (args) => (
    <Slider
      defaultValue={[60]}
      max={100}
      step={1}
      disabled
      className={cn('w-[60%]', args.className)}
      {...args}
    />
  ),
  args: {
    disabled: true,
    defaultValue: [60],
    className: 'w-[60%]',
  },
};

export const SteppedSlider: Story = {
  render: (args) => (
    <Slider
      defaultValue={[20]}
      max={100}
      step={10} // Custom step
      className={cn('w-[60%]', args.className)}
      {...args}
    />
  ),
  args: {
    defaultValue: [20],
    step: 10,
    className: 'w-[60%]',
  },
};

export const ControlledSlider: Story = {
  render: (argsFromStory) => {
    const [sliderValue, setSliderValue] = React.useState([40]);
    const { value, onValueChange, defaultValue, ...restArgs } = argsFromStory;

    return (
      <div className="w-[70%] flex flex-col items-center space-y-4">
        <Slider
          value={sliderValue}
          onValueChange={setSliderValue}
          max={100}
          step={1}
          {...restArgs} // Spread other controllable args
        />
        <p className="text-sm text-muted-foreground">
          Current Value: {sliderValue.join(', ')}
        </p>
      </div>
    );
  },
  args: {
    // defaultValue is not used for controlled
    // value is controlled by state
  },
  argTypes: {
    value: { control: false },
    defaultValue: { control: false },
    onValueChange: { action: 'onValueChange' },
  },
};
