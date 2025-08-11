import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Input,
  Label,
} from '@app/ui';
import type { Meta, StoryObj } from '@storybook/react';
import { Minus, Plus } from 'lucide-react'; // For an example
import * as React from 'react';

const meta: Meta<typeof Drawer> = {
  title: 'Components/UI/Drawer',
  component: Drawer,
  // subcomponents: { /* ... */ }, // Removed for type safety
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

export const Default: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild>
        <Button variant="outline">Open Drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Move Goal</DrawerTitle>
            <DrawerDescription>Set your daily activity goal.</DrawerDescription>
          </DrawerHeader>
          <div className="p-4 pb-0">
            <div className="flex items-center justify-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 shrink-0 rounded-full"
                disabled
              >
                {' '}
                <Minus className="h-4 w-4" />{' '}
                <span className="sr-only">Decrease</span>{' '}
              </Button>
              <div className="flex-1 text-center">
                <div className="text-7xl font-bold tracking-tighter">150</div>
                <div className="text-[0.70rem] uppercase text-muted-foreground">
                  {' '}
                  Calories/day{' '}
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 shrink-0 rounded-full"
              >
                {' '}
                <Plus className="h-4 w-4" />{' '}
                <span className="sr-only">Increase</span>{' '}
              </Button>
            </div>
          </div>
          <DrawerFooter>
            <Button>Submit</Button>
            <DrawerClose asChild>
              {' '}
              <Button variant="outline">Cancel</Button>{' '}
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  ),
  args: {},
};

export const WithForm: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild>
        <Button variant="default">Open Drawer with Form</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Create New Item</DrawerTitle>
            <DrawerDescription>Fill in the details below.</DrawerDescription>
          </DrawerHeader>
          <div className="p-4 space-y-4">
            <div>
              <Label htmlFor="itemName">Item Name</Label>
              <Input id="itemName" placeholder="E.g., My Awesome Item" />
            </div>
            <div>
              <Label htmlFor="itemDescription">Description (Optional)</Label>
              <Input
                id="itemDescription"
                placeholder="Details about the item..."
              />
            </div>
          </div>
          <DrawerFooter>
            <Button type="submit">Create</Button>
            <DrawerClose asChild>
              {' '}
              <Button variant="outline">Cancel</Button>{' '}
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  ),
  args: {},
};
