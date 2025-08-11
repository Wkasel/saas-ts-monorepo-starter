import { Button } from '@app/ui/components/custom/button';
import { SonnerToaster as Toaster } from '@app/ui/components/ui/sonner'; // Renamed to avoid conflict with internal 'toast' function
import type { Meta, StoryObj } from '@storybook/react';
import { toast } from 'sonner'; // The function to call toasts

const meta: Meta<typeof Toaster> = {
  title: 'UI/SonnerToaster',
  component: Toaster,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="flex flex-col items-center gap-4 p-4 min-h-[300px] w-full justify-center">
        <Story />
        <Toaster richColors closeButton />
      </div>
    ),
  ],
  argTypes: {
    position: {
      control: 'select',
      options: [
        'top-left',
        'top-center',
        'top-right',
        'bottom-left',
        'bottom-center',
        'bottom-right',
      ],
    },
    richColors: { control: 'boolean' },
    expand: { control: 'boolean' },
    closeButton: { control: 'boolean' },
    // other props can be added as needed
  },
};

export default meta;

type Story = StoryObj<typeof Toaster>;

export const Default: Story = {
  render: (args) => (
    // The Toaster component itself is rendered via the decorator
    // This story focuses on triggering toasts
    // The args for Toaster can be controlled via Storybook controls panel
    // We pass args to a dummy Toaster instance here just to make them available in the controls
    // but the actual Toaster is in the decorator.
    <>
      {/* Dummy Toaster to link args to controls. Actual Toaster in decorator. */}
      {/* <Toaster {...args} /> */}
      <div className="space-x-2">
        <Button
          variant="outline"
          onClick={() =>
            toast('Event has been created', {
              description: 'Monday, January 1st, 2024 at 10:00 AM',
            })
          }
        >
          Show Default Toast
        </Button>
        <Button
          variant="destructive"
          onClick={() =>
            toast.error('Event has failed to create', {
              description: 'Please try again later.',
            })
          }
        >
          Show Error Toast
        </Button>
      </div>
    </>
  ),
  args: {
    position: 'bottom-right',
    richColors: true,
    closeButton: true,
    expand: false,
  },
};

export const ToastTypes: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <Button
        variant="outline"
        onClick={() => toast('Default/Info Toast Triggered!')}
      >
        Info
      </Button>
      <Button
        className="bg-green-500 hover:bg-green-600 text-white"
        onClick={() => toast.success('Success! Profile updated.')}
      >
        Success
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast.warning('Warning: Low disk space.')}
      >
        Warning
      </Button>
      <Button
        variant="destructive"
        onClick={() => toast.error('Error: Failed to save changes.')}
      >
        Error
      </Button>
      <Button
        onClick={() =>
          toast.message('New Message', {
            description: 'You have a new message from Jane.',
          })
        }
      >
        Message
      </Button>
      <Button
        onClick={() =>
          toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
            loading: 'Loading...',
            success: 'Promise resolved!',
            error: 'Promise rejected!',
          })
        }
      >
        Promise Toast
      </Button>
    </div>
  ),
  args: {
    // Ensures the global Toaster has default settings for this story view
    position: 'bottom-right',
    richColors: true,
    closeButton: true,
  },
};
