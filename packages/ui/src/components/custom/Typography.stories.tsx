import type { Meta, StoryObj } from '@storybook/react';
import { Typography } from './typography';

const meta = {
  title: 'UI/Typography',
  component: Typography,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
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
        'display',
        'quote',
      ],
    },
    weight: {
      control: 'select',
      options: [
        'thin',
        'extralight',
        'light',
        'normal',
        'medium',
        'semibold',
        'bold',
        'extrabold',
        'black',
      ],
    },
    align: {
      control: 'select',
      options: ['left', 'center', 'right'],
    },
    transform: {
      control: 'select',
      options: ['uppercase', 'lowercase', 'capitalize', 'normal'],
    },
    wrap: {
      control: 'select',
      options: [
        'normal',
        'balance',
        'pretty',
        'truncate',
        'truncate-2',
        'truncate-3',
      ],
    },
    color: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'accent', 'muted', 'white'],
    },
    as: {
      control: 'text',
    },
  },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Heading1: Story = {
  args: {
    variant: 'h1',
    children: 'Empower the Future of Your Farm',
  },
};

export const Heading2: Story = {
  args: {
    variant: 'h2',
    children: 'Smart Financing Solutions',
  },
};

export const Heading3: Story = {
  args: {
    variant: 'h3',
    children: 'Tailored for Agricultural Success',
  },
};

export const Paragraph: Story = {
  args: {
    variant: 'p',
    children:
      'Get the funding you need—without the wait. National Ag Finance provides customized loans with fixed interest rates and flexible "Pick a Payment" options so you stay in control.',
  },
};

export const Lead: Story = {
  args: {
    variant: 'lead',
    children:
      'No long forms. No bank runaround. Just smart loans with fixed rates and fast approvals—so you can get back to what matters.',
  },
};

export const Display: Story = {
  args: {
    variant: 'display',
    children: "Financing America's Farms",
  },
};

export const Overline: Story = {
  args: {
    variant: 'overline',
    children: 'Your agricultural lending experts',
  },
};

export const Quote: Story = {
  args: {
    variant: 'quote',
    children:
      "National Ag Finance understood our needs and provided financing that worked with our seasonal cash flow. They're true partners in our operation's success.",
  },
};

export const CustomWeight: Story = {
  args: {
    variant: 'p',
    weight: 'semibold',
    children: 'This paragraph has a custom semibold weight applied to it.',
  },
};

export const CustomAlignment: Story = {
  args: {
    variant: 'h2',
    align: 'center',
    children: 'This heading is center aligned',
  },
};

export const CustomColor: Story = {
  args: {
    variant: 'h3',
    color: 'primary',
    children: 'This heading uses the primary color',
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
};

export const TextTransform: Story = {
  args: {
    variant: 'p',
    transform: 'uppercase',
    children: 'This text is transformed to uppercase',
  },
};

export const Truncated: Story = {
  args: {
    variant: 'p',
    wrap: 'truncate-2',
    children:
      'This is a very long paragraph that will be truncated after two lines. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor. Suspendisse dictum feugiat nisl ut dapibus. Mauris iaculis porttitor posuere. Praesent id metus massa, ut blandit odio.',
    className: 'max-w-md',
  },
};

export const TypographyShowcase: Story = {
  render: () => (
    <div className="space-y-8 max-w-3xl">
      <Typography variant="display">Display</Typography>
      <Typography variant="h1">Heading 1</Typography>
      <Typography variant="h2">Heading 2</Typography>
      <Typography variant="h3">Heading 3</Typography>
      <Typography variant="h4">Heading 4</Typography>
      <Typography variant="h5">Heading 5</Typography>
      <Typography variant="h6">Heading 6</Typography>
      <Typography variant="lead">
        Lead paragraph text is slightly larger than normal body text.
      </Typography>
      <Typography variant="p">
        Body text is used for most content on the website. It should be easy to
        read and have good contrast.
      </Typography>
      <Typography variant="large">
        Large body text can be used for important paragraphs.
      </Typography>
      <Typography variant="small">
        Small text is used for less important information.
      </Typography>
      <Typography variant="muted">
        Muted text is used for secondary information like helper text.
      </Typography>
      <Typography variant="caption">
        Caption text is the smallest size, used for image captions and
        footnotes.
      </Typography>
      <Typography variant="overline">
        Overline text is used for labels and categories
      </Typography>
      <Typography variant="quote">
        Quote text is used for testimonials and highlighted statements from
        customers.
      </Typography>
    </div>
  ),
};
