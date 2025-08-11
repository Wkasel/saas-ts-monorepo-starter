import { Button, Toaster, toast } from '@app/ui';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Toaster> = {
  title: 'UI/Toast (Shadcn)',
  component: Toaster,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="flex flex-col items-center gap-4 p-4 min-h-[300px] w-full justify-center">
        <Story />
        <Toaster />
      </div>
    ),
  ],
  argTypes: {
    // Props for Toaster itself, if any, can be added here
    // For example, if Toaster had a default_position prop
  },
};

export default meta;

export const Default: StoryObj<typeof Toaster> = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => {
        toast({
          title: 'Scheduled: Catch up ',
          description: 'Friday, February 10, 2023 at 5:57 PM',
          action: (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => console.log('Undo clicked')}
            >
              Undo
            </Button>
          ),
        });
      }}
    >
      Show Toast
    </Button>
  ),
  args: {},
};

export const WithTitle: StoryObj<typeof Toaster> = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => {
        toast({ title: 'Uh oh! Something went wrong.' });
      }}
    >
      Show Toast with Title Only
    </Button>
  ),
  args: {},
};

export const WithDescription: StoryObj<typeof Toaster> = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => {
        toast({ description: 'Your message has been sent.' });
      }}
    >
      Show Toast with Description Only
    </Button>
  ),
  args: {},
};

export const Destructive: StoryObj<typeof Toaster> = {
  render: () => (
    <Button
      variant="destructive"
      onClick={() => {
        toast({
          variant: 'destructive',
          title: 'Error: Payment Failed',
          description:
            'There was a problem processing your payment. Please try again.',
          action: (
            <Button
              variant="outline"
              size="sm"
              onClick={() => console.log('Try again')}
            >
              Try Again
            </Button>
          ),
        });
      }}
    >
      Show Destructive Toast
    </Button>
  ),
  args: {},
};
