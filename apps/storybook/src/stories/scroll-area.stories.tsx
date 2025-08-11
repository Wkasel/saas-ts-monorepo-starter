import { ScrollArea, ScrollBar } from '@app/ui/components/ui/scroll-area';
import { Separator } from '@app/ui/components/ui/separator';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof ScrollArea> = {
  title: 'UI/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    // className for ScrollArea styling if needed.
    // The orientation is controlled by the ScrollBar component and its props.
  },
  // subcomponents: { ScrollBar }, // Removed due to type errors
};

export default meta;

type Story = StoryObj<typeof ScrollArea>;

const tags = Array.from({ length: 50 }).map(
  (_, i, a) => `v1.2.0-beta.${a.length - i}`,
);

export const Default: Story = {
  render: (args) => (
    // Default includes a vertical scrollbar by default if content overflows
    <ScrollArea className="h-72 w-48 rounded-md border" {...args}>
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium leading-none">Tags</h4>
        {tags.map((tag) => (
          <React.Fragment key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </React.Fragment>
        ))}
      </div>
      <ScrollBar orientation="vertical" />
    </ScrollArea>
  ),
  args: {},
};

export const HorizontalScrolling: Story = {
  render: (args) => (
    <ScrollArea className="w-96 whitespace-nowrap rounded-md border" {...args}>
      <div className="flex w-max space-x-4 p-4">
        {Array.from({ length: 10 }, (_, index) => ({
          id: `h-scroll-item-${index}`,
        })).map((item) => (
          <figure key={item.id} className="shrink-0">
            <div className="overflow-hidden rounded-md">
              <div className="h-40 w-40 bg-secondary flex items-center justify-center">
                <span className="text-sm text-muted-foreground">
                  Item {item.id.split('-').pop()}
                </span>
              </div>
            </div>
            <figcaption className="pt-2 text-xs text-muted-foreground">
              Photo by{' '}
              <span className="font-semibold text-foreground">Someone</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
  args: {},
};

export const WithCustomVerticalScrollbar: Story = {
  render: (args) => (
    <ScrollArea className="h-[200px] w-[350px] rounded-md border p-4" {...args}>
      Jokester began sneaking into the castle in the middle of the night and
      leaving jokes all over the place: under the king's pillow, in his soup,
      even in the royal toilet. The king was furious, but he couldn't seem to
      stop Jokester. And then, one day, the king gathered all the funniest
      people in the kingdom and held a contest. The person who could make the
      king laugh the hardest would be named the new court jester. Jokester, of
      course, entered the contest. When it was his turn, he told a joke that was
      so funny, the king laughed for a full hour! Jokester was named the new
      court jester, and he and the king lived happily ever after. Or did they?
      Some say that to this day, Jokester still sneaks into the castle and
      leaves jokes in unexpected places.
      <ScrollBar
        orientation="vertical"
        className="w-3 bg-primary/10 border-primary/30 border-l p-px"
      />
    </ScrollArea>
  ),
  args: {},
};

export const WithCustomHorizontalScrollbar: Story = {
  render: (args) => (
    <ScrollArea className="w-96 whitespace-nowrap rounded-md border" {...args}>
      <div className="flex w-max space-x-4 p-4">
        {Array.from({ length: 10 }, (_, index) => ({
          id: `custom-h-scroll-item-${index}`,
        })).map((item) => (
          <figure key={item.id} className="shrink-0">
            <div className="overflow-hidden rounded-md">
              <div className="h-40 w-40 bg-accent flex items-center justify-center">
                <span className="text-sm text-accent-foreground">
                  Artwork {item.id.split('-').pop()}
                </span>
              </div>
            </div>
            <figcaption className="pt-2 text-xs text-muted-foreground">
              Artist{' '}
              <span className="font-semibold text-foreground">Unknown</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar
        orientation="horizontal"
        className="h-3 bg-secondary/50 border-secondary/80 border-t p-px"
      />
    </ScrollArea>
  ),
  args: {},
};
