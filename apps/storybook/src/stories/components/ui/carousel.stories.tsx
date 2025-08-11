import { Card, CardContent } from '@app/ui/components/custom/card'; // Using custom card for item content
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@app/ui/components/ui/carousel';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Carousel> = {
  title: 'UI/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;

type Story = StoryObj<typeof Carousel>;

const items = Array.from({ length: 5 }, (_, i) => i + 1);

export const Default: Story = {
  args: {
    className: 'w-full max-w-xs',
  },
  render: (args) => (
    <Carousel {...args}>
      <CarouselContent>
        {items.map((item) => (
          <CarouselItem key={item}>
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{item}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

export const Vertical: Story = {
  args: {
    opts: {
      align: 'start',
    },
    orientation: 'vertical',
    className: 'w-full max-w-md',
  },
  render: (args) => (
    <Carousel {...args}>
      <CarouselContent className="-mt-1 h-[200px]">
        {items.map((item) => (
          <CarouselItem key={item} className="pt-1 md:basis-1/2">
            <div className="p-1">
              <Card>
                <CardContent className="flex items-center justify-center p-6">
                  <span className="text-3xl font-semibold">{item}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

export const DifferentSizes: Story = {
  args: {
    opts: {
      align: 'start',
    },
    className: 'w-full max-w-sm',
  },
  render: (args) => (
    <Carousel {...args}>
      <CarouselContent>
        {items.map((item) => (
          <CarouselItem key={item} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-3xl font-semibold">{item}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};
