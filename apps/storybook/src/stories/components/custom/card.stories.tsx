import {
  Button, // For footer example
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Typography,
} from '@app/ui';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Card> = {
  title: 'Components/Custom/Card',
  component: Card,
  // subcomponents: { CardHeader, CardFooter, CardTitle, CardDescription, CardContent }, // Removed due to type issues
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'bordered',
        'elevated',
        'flat',
        'interactive',
        'gradient',
      ],
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl'],
    },
    radius: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
    },
    border: {
      control: 'select',
      options: ['none', 'default', 'thick', 'accent', 'primary', 'secondary'],
    },
    shadow: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl'],
    },
    isHoverable: { control: 'boolean' },
    isSelected: { control: 'boolean' },
  },
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    variant: 'default',
    padding: 'md',
    radius: 'md',
    border: 'default',
    shadow: 'none',
    children: (
      <>
        <CardHeader>
          <CardTitle>Default Card</CardTitle>
          <CardDescription>This is a basic card example.</CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="p">
            Card content goes here. You can put any elements you like.
          </Typography>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            View Details
          </Button>
        </CardFooter>
      </>
    ),
  },
};

export const ElevatedWithLargeShadow: Story = {
  args: {
    variant: 'elevated',
    shadow: 'xl',
    padding: 'lg',
    radius: 'lg',
    children: (
      <>
        <CardHeader>
          <CardTitle>Elevated Card</CardTitle>
          <CardDescription>
            This card has an extra large shadow.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="p">
            The shadow makes it appear lifted from the page.
          </Typography>
        </CardContent>
      </>
    ),
  },
};

export const InteractiveHoverable: Story = {
  args: {
    variant: 'interactive',
    isHoverable: true,
    padding: 'md',
    children: (
      <>
        <CardHeader>
          <CardTitle>Interactive & Hoverable</CardTitle>
        </CardHeader>
        <CardContent>
          <Typography variant="p">
            Hover over this card to see the effect.
          </Typography>
        </CardContent>
      </>
    ),
  },
};

export const BorderedSelected: Story = {
  args: {
    variant: 'bordered',
    border: 'primary',
    isSelected: true,
    radius: 'xl',
    className: 'max-w-md',
    children: (
      <>
        <CardHeader>
          <CardTitle>Bordered & Selected</CardTitle>
        </CardHeader>
        <CardContent>
          <Typography variant="p">
            This card has a primary border and is selected (ring effect).
          </Typography>
        </CardContent>
      </>
    ),
  },
};

export const GradientCardWithCustomPadding: Story = {
  args: {
    variant: 'gradient',
    padding: 'xl',
    radius: 'full',
    children: (
      <>
        <CardHeader>
          <CardTitle className="text-white">Gradient Card</CardTitle>
          <CardDescription className="text-gray-200">
            Custom padding and full radius.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="p" className="text-gray-100">
            Content on a gradient might need different text colors.
          </Typography>
        </CardContent>
      </>
    ),
  },
};
