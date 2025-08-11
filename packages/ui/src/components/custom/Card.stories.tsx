import type { Meta, StoryObj } from '@storybook/react';
import { ArrowRight, Calendar, Clock, MapPin, Star } from 'lucide-react';
import { Badge } from './badge';
import { Button } from './button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardImage,
  CardTitle,
} from './card';
import { Typography } from './typography';

const meta = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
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
    isHoverable: {
      control: 'boolean',
    },
    isSelected: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'default',
    className: 'w-[350px]',
    children: (
      <>
        <CardHeader>
          <CardTitle>Mortgages</CardTitle>
          <CardDescription>
            Competitive rates for agricultural properties
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Offering competitive interest rates, fixed terms up to 30 years, no
            prepayment penalties, loan conversion options, and flexible payment
            schedules.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </>
    ),
  },
};

export const Bordered: Story = {
  args: {
    variant: 'bordered',
    className: 'w-[350px]',
    children: (
      <>
        <CardHeader>
          <CardTitle>Lines of Credit</CardTitle>
          <CardDescription>Flexible financing options</CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Leverage your land's equity with AgEquity, offering 5 or 10-year
            draw periods, competitive variable rates, flexible loan conversion
            options, and unlimited monthly draws.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </>
    ),
  },
};

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    className: 'w-[350px]',
    children: (
      <>
        <CardHeader>
          <CardTitle>Equipment Loans</CardTitle>
          <CardDescription>Finance your farm equipment</CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Get the equipment you need with competitive rates and flexible terms
            designed specifically for agricultural operations.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </>
    ),
  },
};

export const Flat: Story = {
  args: {
    variant: 'flat',
    className: 'w-[350px]',
    children: (
      <>
        <CardHeader>
          <CardTitle>Land Purchase</CardTitle>
          <CardDescription>Expand your agricultural operations</CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Finance land purchases with terms tailored to your farming operation
            and cash flow needs.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </>
    ),
  },
};

export const Interactive: Story = {
  args: {
    variant: 'interactive',
    className: 'w-[350px]',
    children: (
      <>
        <CardHeader>
          <CardTitle>Working Capital</CardTitle>
          <CardDescription>Short-term financing solutions</CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Access the working capital you need for seasonal expenses,
            inventory, or unexpected costs with flexible repayment options.
          </p>
        </CardContent>
        <CardFooter>
          <Button
            variant="ghost"
            size="sm"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            View Details
          </Button>
        </CardFooter>
      </>
    ),
  },
};

export const Gradient: Story = {
  args: {
    variant: 'gradient',
    className: 'w-[350px]',
    children: (
      <>
        <CardHeader>
          <CardTitle>Refinancing</CardTitle>
          <CardDescription>Lower your payments or get cash out</CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Refinance your existing agricultural loans to potentially lower your
            interest rate, reduce monthly payments, or access equity in your
            property.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </>
    ),
  },
};

export const WithImage: Story = {
  args: {
    className: 'w-[350px] p-0 overflow-hidden',
    children: (
      <>
        <CardImage
          src="/idyllic-farm.png"
          alt="Idyllic farm with barn and fields"
          aspectRatio="video"
        />
        <CardHeader padding="md">
          <CardTitle>Farm Mortgages</CardTitle>
          <CardDescription>
            Long-term financing for your property
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Our farm mortgage options provide stable, long-term financing with
            competitive fixed rates and flexible terms up to 30 years.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </>
    ),
  },
};

export const WithOverlayImage: Story = {
  args: {
    className: 'w-[350px] p-0 overflow-hidden',
    children: (
      <>
        <div className="relative">
          <CardImage
            src="/farmer-sunset-field.png"
            alt="Farmer in field at sunset"
            aspectRatio="video"
            overlayGradient
          />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <Typography variant="h3" className="mb-2">
              Agricultural Expertise
            </Typography>
            <Typography variant="p" className="text-white/80">
              Financing solutions from people who understand farming
            </Typography>
          </div>
        </div>
        <CardContent padding="md">
          <p>
            Our team has decades of experience in agricultural lending and
            understands the unique challenges and opportunities in farming.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Meet Our Team
          </Button>
        </CardFooter>
      </>
    ),
  },
};

export const Hoverable: Story = {
  args: {
    variant: 'default',
    className: 'w-[350px]',
    isHoverable: true,
    children: (
      <>
        <CardHeader>
          <CardTitle>Expansion Financing</CardTitle>
          <CardDescription>Grow your agricultural business</CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Fund your farm's growth with financing options designed specifically
            for agricultural expansion projects.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </>
    ),
  },
};

export const Selected: Story = {
  args: {
    variant: 'default',
    className: 'w-[350px]',
    isSelected: true,
    children: (
      <>
        <CardHeader>
          <CardTitle>Premium Plan</CardTitle>
          <CardDescription>Our most popular financing option</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center mb-4">
            <span className="text-3xl font-bold">$250,000</span>
            <span className="text-muted-foreground ml-1">max</span>
          </div>
          <ul className="space-y-2">
            <li className="flex items-center">
              <Star className="h-4 w-4 mr-2 text-primary" />
              <span>Fixed rates from 4.5%</span>
            </li>
            <li className="flex items-center">
              <Star className="h-4 w-4 mr-2 text-primary" />
              <span>Terms up to 30 years</span>
            </li>
            <li className="flex items-center">
              <Star className="h-4 w-4 mr-2 text-primary" />
              <span>No prepayment penalties</span>
            </li>
          </ul>
        </CardContent>
        <CardFooter align="center">
          <Button>Select This Plan</Button>
        </CardFooter>
      </>
    ),
  },
};

export const EventCard: Story = {
  args: {
    variant: 'bordered',
    className: 'w-[350px]',
    shadow: 'sm',
    children: (
      <>
        <CardImage
          src="/agricultural-equipment.png"
          alt="Agricultural equipment showcase"
          aspectRatio="video"
        />
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>Equipment Showcase</CardTitle>
              <CardDescription>Latest agricultural technology</CardDescription>
            </div>
            <Badge variant="outline" className="bg-primary/10">
              Upcoming
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center text-sm">
              <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
              <span>September 15-17, 2025</span>
            </div>
            <div className="flex items-center text-sm">
              <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
              <span>9:00 AM - 5:00 PM</span>
            </div>
            <div className="flex items-center text-sm">
              <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
              <span>Denver Agricultural Center</span>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Register Now
          </Button>
        </CardFooter>
      </>
    ),
  },
};

export const CardShowcase: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
      <Card variant="default">
        <CardHeader>
          <CardTitle>Farm Mortgages</CardTitle>
          <CardDescription>Long-term financing solutions</CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Fixed rates and flexible terms designed for agricultural properties.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </Card>

      <Card variant="bordered" border="primary">
        <CardHeader>
          <CardTitle>Lines of Credit</CardTitle>
          <CardDescription>Flexible access to funds</CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Revolving credit lines for seasonal needs and ongoing operations.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </Card>

      <Card variant="elevated" shadow="lg">
        <CardHeader>
          <CardTitle>Equipment Loans</CardTitle>
          <CardDescription>Finance new and used equipment</CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Competitive rates for tractors, harvesters, and other farm
            equipment.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </Card>

      <Card variant="flat" className="p-0 overflow-hidden">
        <CardImage
          src="/idyllic-farm.png"
          alt="Idyllic farm"
          aspectRatio="video"
        />
        <CardHeader>
          <CardTitle>Land Purchase</CardTitle>
          <CardDescription>Expand your operation</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Financing for farmland acquisition with competitive terms.</p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </Card>

      <Card variant="interactive" isHoverable>
        <CardHeader>
          <CardTitle>Refinancing</CardTitle>
          <CardDescription>Lower rates or cash out</CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Refinance existing loans to potentially reduce payments or access
            equity.
          </p>
        </CardContent>
        <CardFooter>
          <Button
            variant="ghost"
            size="sm"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            View Details
          </Button>
        </CardFooter>
      </Card>

      <Card variant="gradient">
        <CardHeader>
          <CardTitle>Working Capital</CardTitle>
          <CardDescription>Short-term financing</CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Funds for day-to-day operations, inventory, and seasonal expenses.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </CardFooter>
      </Card>
    </div>
  ),
};
