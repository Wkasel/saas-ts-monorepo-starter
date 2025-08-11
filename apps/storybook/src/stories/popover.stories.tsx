import { Button } from '@app/ui/components/custom/button';
import { Input } from '@app/ui/components/ui/input';
import { Label } from '@app/ui/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  // PopoverAnchor, // Not exported from the component
} from '@app/ui/components/ui/popover';
import type { Meta, StoryObj } from '@storybook/react';
import { SlidersHorizontal } from 'lucide-react'; // Replaced @radix-ui/react-icons
import * as React from 'react';

const meta: Meta<typeof Popover> = {
  title: 'UI/Popover',
  component: Popover,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    open: { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
    modal: { control: 'boolean' },
    // onOpenChange: { action: "onOpenChange" },
  },
  // subcomponents: { PopoverTrigger, PopoverContent }, // Removed to avoid type errors
};

export default meta;

type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Dimensions</h4>
            <p className="text-sm text-muted-foreground">
              Set the dimensions for the layer.
            </p>
          </div>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="width">Width</Label>
              <Input
                id="width"
                defaultValue="100%"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="maxWidth">Max. width</Label>
              <Input
                id="maxWidth"
                defaultValue="300px"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="height">Height</Label>
              <Input
                id="height"
                defaultValue="25px"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="maxHeight">Max. height</Label>
              <Input
                id="maxHeight"
                defaultValue="none"
                className="col-span-2 h-8"
              />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
  args: {},
};

export const WithCustomTriggerAndIcon: Story = {
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" className="h-10 w-10">
          <SlidersHorizontal className="h-5 w-5" />
          <span className="sr-only">Open popover with settings</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-4">
        <p>Simple popover content here.</p>
        <p>Can be anything you want.</p>
      </PopoverContent>
    </Popover>
  ),
  args: {},
};

export const ControlledPopover: Story = {
  render: (argsFromStory) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const { onOpenChange, ...restArgs } = argsFromStory;

    return (
      <Popover open={isOpen} onOpenChange={setIsOpen} {...restArgs}>
        <PopoverTrigger asChild>
          <Button variant="secondary">
            {isOpen ? 'Close' : 'Open (Controlled)'}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[250px]">
          <div className="grid gap-2 p-2">
            <p className="text-sm">
              This popover is controlled by component state.
            </p>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setIsOpen(false)}
            >
              Close from inside
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    );
  },
  args: {},
  argTypes: {
    open: { control: false },
    defaultOpen: { control: false },
  },
};
