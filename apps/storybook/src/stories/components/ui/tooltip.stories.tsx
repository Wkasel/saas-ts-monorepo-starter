import { Button } from '@app/ui/components/custom/button'; // Or standard button from @app/ui if preferred
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@app/ui/components/ui/tooltip';
import type { Meta, StoryObj } from '@storybook/react';
import { Plus } from 'lucide-react';

const meta: Meta<typeof Tooltip> = {
  title: 'UI/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      // TooltipProvider is often needed globally or at a higher level
      <TooltipProvider>
        <div className="p-10">
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
  argTypes: {
    open: { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
    // onOpenChange: { action: "onOpenChange" },
    delayDuration: { control: 'number' },
    disableHoverableContent: { control: 'boolean' },
  },
  // subcomponents: { TooltipTrigger, TooltipContent } // Can lead to type issues, removed
};

export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="outline" className="w-10 h-10 p-0">
          <Plus className="h-4 w-4" />
          <span className="sr-only">Add to library</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Add to library</p>
      </TooltipContent>
    </Tooltip>
  ),
  args: {
    delayDuration: 200,
  },
};

export const LongContent: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="secondary">Hover for more info</Button>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-xs">
        <p className="font-bold mb-1">Important Information</p>
        <p>
          This tooltip contains a bit more information than the default one. It
          can be useful for providing context or extended details.
        </p>
      </TooltipContent>
    </Tooltip>
  ),
  args: {
    delayDuration: 0, // Show immediately for this story
  },
};

export const DifferentSides: Story = {
  render: (args) => (
    <div className="grid grid-cols-2 gap-10">
      {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
        <Tooltip key={side} {...args}>
          <TooltipTrigger asChild>
            <Button variant="outline">{`Tooltip on ${side}`}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>
            <p>{`Content on ${side}`}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
  args: {
    delayDuration: 100,
  },
};
