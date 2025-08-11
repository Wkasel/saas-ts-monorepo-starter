import { Button } from '@app/ui/components/custom/button';
import { Input } from '@app/ui/components/ui/input';
import { Label } from '@app/ui/components/ui/label';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@app/ui/components/ui/sheet';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof Sheet> = {
  title: 'UI/Sheet',
  component: Sheet,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered', // Or 'fullscreen' if content demands more space
  },
  argTypes: {
    open: { control: 'boolean' },
    // onOpenChange: { action: "onOpenChange" },
    // modal: { control: "boolean" }, // default is true for Sheet
    // defaultOpen: { control: "boolean" },
  },
  // subcomponents are numerous, implied by usage
};

export default meta;

type Story = StoryObj<typeof Sheet>;

const SheetDemoContent = ({
  includeCloseButton = true,
}: { includeCloseButton?: boolean }) => (
  <>
    <SheetHeader>
      <SheetTitle>Edit profile</SheetTitle>
      <SheetDescription>
        Make changes to your profile here. Click save when you're done.
      </SheetDescription>
    </SheetHeader>
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="name" className="text-right">
          Name
        </Label>
        <Input id="name" value="Pedro Duarte" className="col-span-3" />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="username" className="text-right">
          Username
        </Label>
        <Input id="username" value="@peduarte" className="col-span-3" />
      </div>
    </div>
    <SheetFooter>
      {includeCloseButton && (
        <SheetClose asChild>
          <Button type="submit">Save changes</Button>
        </SheetClose>
      )}
      {!includeCloseButton && (
        <Button type="submit">Save changes (no auto-close)</Button>
      )}
    </SheetFooter>
  </>
);

export const Default: Story = {
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger asChild>
        <Button variant="outline">Open Sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetDemoContent />
      </SheetContent>
    </Sheet>
  ),
  args: {},
};

const SHEET_SIDES = ['top', 'bottom', 'left', 'right'] as const;
type SheetSide = (typeof SHEET_SIDES)[number];

export const SideVariants: Story = {
  render: (args) => (
    <div className="grid grid-cols-2 gap-2">
      {SHEET_SIDES.map((side) => (
        <Sheet key={side} {...args}>
          <SheetTrigger asChild>
            <Button variant="outline">Open {side}</Button>
          </SheetTrigger>
          <SheetContent side={side as SheetSide}>
            <SheetDemoContent />
          </SheetContent>
        </Sheet>
      ))}
    </div>
  ),
  args: {},
  parameters: {
    controls: { hideNoControlsWarning: true }, // Hide warning for no top-level controls for this story
  },
};

export const ControlledSheet: Story = {
  render: (argsFromStory) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const { open, onOpenChange, ...restArgs } = argsFromStory;
    return (
      <>
        <Button variant="ghost" onClick={() => setIsOpen(true)}>
          Open Controlled Sheet
        </Button>
        <Sheet open={isOpen} onOpenChange={setIsOpen} {...restArgs}>
          {/* SheetTrigger is not used here as it's controlled externally */}
          <SheetContent>
            <SheetDemoContent includeCloseButton={false} />
            <Button
              variant="link"
              onClick={() => setIsOpen(false)}
              className="mt-4"
            >
              Close Manually
            </Button>
          </SheetContent>
        </Sheet>
      </>
    );
  },
  args: {},
  argTypes: {
    open: { control: false }, // Disable control for open as it's state-managed
    defaultOpen: { control: false },
  },
};
