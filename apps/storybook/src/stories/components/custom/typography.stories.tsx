import { Typography } from '@app/ui';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Typography> = {
  title: 'Components/Custom/Typography',
  component: Typography,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'display',
        'h1',
        'h2',
        'h3',
        'h4',
        'h5',
        'h6',
        'p',
        'lead',
        'large',
        'small',
        'muted',
        'caption',
        'overline',
        'quote',
      ],
    },
    weight: {
      control: 'select',
      options: ['light', 'normal', 'medium', 'semibold', 'bold', 'extrabold'],
    },
    align: {
      control: 'select',
      options: ['left', 'center', 'right', 'justify'],
    },
    color: {
      control: 'select',
      options: [
        'default',
        'primary',
        'secondary',
        'accent',
        'destructive',
        'muted',
        'white',
        'black',
      ],
    },
    transform: {
      control: 'select',
      options: ['none', 'capitalize', 'uppercase', 'lowercase'],
    },
    wrap: {
      control: 'select',
      options: ['balance', 'nowrap', 'truncate', 'truncate-2', 'truncate-3'],
    },
    as: { control: 'text' }, // e.g., 'span', 'div'
    className: { control: 'text' },
  },
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof Typography>;

export const Heading1: Story = {
  args: {
    variant: 'h1',
    children: 'This is an H1 Heading',
  },
};

export const Paragraph: Story = {
  args: {
    variant: 'p',
    children:
      'This is a paragraph of text. It can be styled with different weights, colors, and alignments. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
};

export const LeadText: Story = {
  args: {
    variant: 'lead',
    children: 'This is lead text, often used for an introductory paragraph.',
  },
};

export const MutedSmall: Story = {
  args: {
    variant: 'small',
    color: 'muted',
    children:
      'This is small, muted text, good for captions or less important details.',
  },
};

export const QuoteWithPrimaryColor: Story = {
  args: {
    variant: 'quote',
    color: 'primary',
    children: 'A witty quote often makes a point more memorable.',
  },
};

export const OverlineUppercaseBold: Story = {
  args: {
    variant: 'overline',
    transform: 'uppercase',
    weight: 'bold',
    children: 'Special Section',
  },
};

export const TruncatedText: Story = {
  name: 'Truncated Text (3 lines)',
  args: {
    variant: 'p',
    wrap: 'truncate-3',
    className: 'max-w-md', // So truncation is visible
    children:
      'This is a long piece of text that is intended to demonstrate the truncation capabilities of the Typography component. It should wrap to a maximum of three lines, and then an ellipsis should appear to indicate that there is more content that is not currently visible. This is useful for card descriptions or other places where space is limited.',
  },
};
