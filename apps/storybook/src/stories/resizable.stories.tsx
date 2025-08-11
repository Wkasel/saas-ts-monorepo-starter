import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@app/ui/components/ui/resizable';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof ResizablePanelGroup> = {
  title: 'UI/Resizable',
  component: ResizablePanelGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded', // Or 'fullscreen' for more space
  },
  argTypes: {
    direction: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description:
        'The direction of the resizable panel group. Note: Story examples hardcode their primary direction.',
    },
    // autoSaveId: { control: "text" }, // If you want to demo auto-save
    // onLayout: { action: "onLayout" },
  },
  // subcomponents: { ResizablePanel, ResizableHandle }, // Removed to avoid potential type issues
};

export default meta;

type Story = StoryObj<typeof ResizablePanelGroup>;

export const Horizontal: Story = {
  render: (args) => {
    const { direction, ...otherArgs } = args; // Destructure to prevent spreading 'direction'
    return (
      <ResizablePanelGroup
        direction="horizontal" // Story's explicit direction
        className="max-w-md rounded-lg border"
        style={{ height: '200px' }} // Added fixed height for better visualization
        {...otherArgs} // Spread other args from controls
      >
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">One</span>
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Two</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    );
  },
  args: {
    // direction: "horizontal", // Removed: Set explicitly in render, controlled by argTypes
  },
};

export const Vertical: Story = {
  render: (args) => {
    const { direction, ...otherArgs } = args;
    return (
      <ResizablePanelGroup
        direction="vertical"
        className="min-h-[200px] max-w-md rounded-lg border"
        style={{ height: '300px' }} // Added fixed height for better visualization
        {...otherArgs}
      >
        <ResizablePanel defaultSize={25}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">One</span>
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={75}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Two</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    );
  },
  args: {
    // direction: "vertical", // Removed
  },
};

export const WithHandle: Story = {
  render: (args) => {
    const { direction, ...otherArgs } = args;
    return (
      <ResizablePanelGroup
        direction="horizontal"
        className="max-w-md rounded-lg border"
        style={{ height: '200px' }}
        {...otherArgs}
      >
        <ResizablePanel defaultSize={25}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Sidebar</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={75}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Content</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    );
  },
  args: {
    // direction: "horizontal", // Removed
  },
};

export const ComplexLayout: Story = {
  render: (args) => {
    const { direction, ...otherArgs } = args;
    return (
      <ResizablePanelGroup
        direction="horizontal"
        className="max-w-4xl rounded-lg border"
        style={{ height: '400px' }}
        {...otherArgs}
      >
        <ResizablePanel defaultSize={25}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Left Pane</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={75}>
          {/* Nested group will use its own direction or default, not from top-level controls directly */}
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={25}>
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">Top Right</span>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={75}>
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">Bottom Right</span>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    );
  },
  args: {
    // direction: "horizontal", // Removed
  },
};
