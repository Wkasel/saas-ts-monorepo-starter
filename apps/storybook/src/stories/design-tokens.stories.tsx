import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Typography,
} from '@app/ui'; // Adjusted import path
import type { Meta, StoryObj } from '@storybook/react';

// Helper component Prop Types
interface ColorCardProps {
  name: string;
  color: string;
  textColor: string;
  border?: boolean;
}

interface SpacingItemProps {
  name: string;
  size: string;
}

interface RadiusCardProps {
  name: string;
  radius: string;
}

interface ShadowCardProps {
  name: string;
  shadow: string;
}

// The main design tokens component
function DesignTokensComponent() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Typography variant="h1" className="mb-8">
        National Ag Finance Design System
      </Typography>

      <section className="mb-12">
        <Typography variant="h2" className="mb-4">
          Colors
        </Typography>
        <div className="space-y-2">
          {/* Primary Colors */}
          <div className="grid grid-cols-1 gap-2">
            <ColorCard name="Primary" color="#0a2a5e" textColor="white" />
            <ColorCard name="Primary Light" color="#264f8f" textColor="white" />
            <ColorCard name="Primary Dark" color="#071e42" textColor="white" />
          </div>

          {/* Secondary Colors */}
          <div className="grid grid-cols-1 gap-2">
            <ColorCard name="Secondary" color="#4a90e2" textColor="white" />
            <ColorCard
              name="Secondary Light"
              color="#76b0ea"
              textColor="black"
            />
            <ColorCard
              name="Secondary Dark"
              color="#1e66c4"
              textColor="white"
            />
          </div>

          {/* Accent Colors */}
          <div className="grid grid-cols-1 gap-2">
            <ColorCard name="Accent" color="#e15241" textColor="white" />
            <ColorCard name="Accent Light" color="#eb7366" textColor="black" />
            <ColorCard name="Accent Dark" color="#c43523" textColor="white" />
          </div>

          {/* UI Colors */}
          <div className="grid grid-cols-1 gap-2">
            <ColorCard
              name="Background"
              color="#ffffff"
              textColor="black"
              border
            />
            <ColorCard name="Foreground" color="#0f172a" textColor="white" />
            <ColorCard name="Muted" color="#f1f5f9" textColor="black" border />
          </div>
        </div>
      </section>

      <section className="mb-12">
        <Typography variant="h2" className="mb-4">
          Typography
        </Typography>
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Display & Headings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 border rounded-lg">
                <Typography variant="display" className="mb-2">
                  Display
                </Typography>
                <Typography variant="muted">
                  Font size: 3.75rem (60px) | Font weight: 700 | Line height:
                  1.1
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="h1" className="mb-2">
                  Heading 1
                </Typography>
                <Typography variant="muted">
                  Font size: 3rem (48px) | Font weight: 700 | Line height: 1.1
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="h2" className="mb-2">
                  Heading 2
                </Typography>
                <Typography variant="muted">
                  Font size: 2.25rem (36px) | Font weight: 700 | Line height:
                  1.2
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="h3" className="mb-2">
                  Heading 3
                </Typography>
                <Typography variant="muted">
                  Font size: 1.875rem (30px) | Font weight: 700 | Line height:
                  1.2
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="h4" className="mb-2">
                  Heading 4
                </Typography>
                <Typography variant="muted">
                  Font size: 1.5rem (24px) | Font weight: 600 | Line height: 1.3
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="h5" className="mb-2">
                  Heading 5
                </Typography>
                <Typography variant="muted">
                  Font size: 1.25rem (20px) | Font weight: 600 | Line height:
                  1.4
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="h6" className="mb-2">
                  Heading 6
                </Typography>
                <Typography variant="muted">
                  Font size: 1rem (16px) | Font weight: 600 | Line height: 1.5
                </Typography>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Body Text</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 border rounded-lg">
                <Typography variant="lead" className="mb-2">
                  Lead Text
                </Typography>
                <Typography variant="muted">
                  Font size: 1.25rem (20px) | Font weight: 400 | Line height:
                  1.5
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="p" className="mb-2">
                  Body Text
                </Typography>
                <Typography variant="muted">
                  Font size: 1rem (16px) | Font weight: 400 | Line height: 1.5
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="small" className="mb-2">
                  Small Text
                </Typography>
                <Typography variant="muted">
                  Font size: 0.875rem (14px) | Font weight: 400 | Line height:
                  1.5
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="muted" className="mb-2">
                  Muted Text
                </Typography>
                <Typography variant="muted">
                  Font size: 0.875rem (14px) | Font weight: 400 | Line height:
                  1.5 | Color: Muted
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="caption" className="mb-2">
                  Caption Text
                </Typography>
                <Typography variant="muted">
                  Font size: 0.75rem (12px) | Font weight: 400 | Line height:
                  1.5
                </Typography>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Special Text Styles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 border rounded-lg">
                <Typography variant="overline" className="mb-2">
                  OVERLINE TEXT
                </Typography>
                <Typography variant="muted">
                  Font size: 0.75rem (12px) | Font weight: 500 | Text transform:
                  Uppercase | Letter spacing: 0.1em
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="quote" className="mb-2">
                  Quote text is used for testimonials and highlighted statements
                  from customers.
                </Typography>
                <Typography variant="muted">
                  Font size: 1.25rem (20px) | Font style: Italic | Line height:
                  1.5 | Border left: 4px
                </Typography>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Text Treatments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 border rounded-lg">
                <Typography variant="p" weight="bold" className="mb-2">
                  Bold Text
                </Typography>
                <Typography variant="muted">Font weight: 700</Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="p" weight="semibold" className="mb-2">
                  Semibold Text
                </Typography>
                <Typography variant="muted">Font weight: 600</Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="p" weight="medium" className="mb-2">
                  Medium Text
                </Typography>
                <Typography variant="muted">Font weight: 500</Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="p" align="center" className="mb-2">
                  Center Aligned Text
                </Typography>
                <Typography variant="muted">Text align: Center</Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="p" transform="uppercase" className="mb-2">
                  UPPERCASE TEXT
                </Typography>
                <Typography variant="muted">
                  Text transform: Uppercase
                </Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography variant="p" color="primary" className="mb-2">
                  Primary Colored Text
                </Typography>
                <Typography variant="muted">Text color: Primary</Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography
                  variant="p"
                  wrap="truncate"
                  className="mb-2 max-w-xs"
                >
                  This is a very long text that will be truncated when it
                  reaches the end of its container width.
                </Typography>
                <Typography variant="muted">Truncate: Single line</Typography>
              </div>
              <div className="p-4 border rounded-lg">
                <Typography
                  variant="p"
                  wrap="truncate-2"
                  className="mb-2 max-w-xs"
                >
                  This is a very long text that will be truncated after two
                  lines. Lorem ipsum dolor sit amet, consectetur adipiscing
                  elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat
                  molestie vehicula.
                </Typography>
                <Typography variant="muted">Truncate: 2 lines</Typography>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mb-12">
        <Typography variant="h2" className="mb-4">
          Components
        </Typography>
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 border rounded-lg">
                  <Typography variant="h6" className="mb-4">
                    Button Variants
                  </Typography>
                  <div className="flex flex-wrap gap-4">
                    <Button variant="default">Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="accent">Accent</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                    <Button variant="destructive">Destructive</Button>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <Typography variant="h6" className="mb-4">
                    Button Sizes
                  </Typography>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button size="xs">Extra Small</Button>
                    <Button size="sm">Small</Button>
                    <Button size="default">Default</Button>
                    <Button size="lg">Large</Button>
                    <Button size="xl">Extra Large</Button>
                    <Button size="2xl">2XL</Button>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <Typography variant="h6" className="mb-4">
                    Button States
                  </Typography>
                  <div className="flex flex-wrap gap-4">
                    <Button>Normal</Button>
                    <Button disabled>Disabled</Button>
                    <Button isLoading>Loading</Button>
                    <Button isLoading loadingText="Submitting...">
                      Submit
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cards</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card
                  variant="default"
                  className="h-40 flex items-center justify-center"
                >
                  <Typography variant="h6">Default Card</Typography>
                </Card>
                <Card
                  variant="bordered"
                  className="h-40 flex items-center justify-center"
                >
                  <Typography variant="h6">Bordered Card</Typography>
                </Card>
                <Card
                  variant="elevated"
                  shadow="lg"
                  className="h-40 flex items-center justify-center"
                >
                  <Typography variant="h6">Elevated Card</Typography>
                </Card>
                <Card
                  variant="flat"
                  className="h-40 flex items-center justify-center"
                >
                  <Typography variant="h6">Flat Card</Typography>
                </Card>
                <Card
                  variant="interactive"
                  className="h-40 flex items-center justify-center"
                >
                  <Typography variant="h6">Interactive Card</Typography>
                </Card>
                <Card
                  variant="gradient"
                  className="h-40 flex items-center justify-center"
                >
                  <Typography variant="h6">Gradient Card</Typography>
                </Card>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Badges</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 border rounded-lg">
                  <Typography variant="h6" className="mb-4">
                    Badge Variants
                  </Typography>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="default">Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="accent">Accent</Badge>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <Typography variant="h6" className="mb-4">
                    Badge Sizes
                  </Typography>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge size="sm">Small</Badge>
                    <Badge size="default">Default</Badge>
                    <Badge size="lg">Large</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mb-12">
        <Typography variant="h2" className="mb-4">
          Spacing
        </Typography>
        <div className="space-y-4">
          <SpacingItem name="xs" size="0.25rem (4px)" />
          <SpacingItem name="sm" size="0.5rem (8px)" />
          <SpacingItem name="md" size="1rem (16px)" />
          <SpacingItem name="lg" size="1.5rem (24px)" />
          <SpacingItem name="xl" size="2rem (32px)" />
          <SpacingItem name="2xl" size="3rem (48px)" />
          <SpacingItem name="3xl" size="4rem (64px)" />
        </div>
      </section>

      <section className="mb-12">
        <Typography variant="h2" className="mb-4">
          Border Radius
        </Typography>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <RadiusCard name="None" radius="0" />
          <RadiusCard name="Small" radius="0.125rem (2px)" />
          <RadiusCard name="Default" radius="0.25rem (4px)" />
          <RadiusCard name="Medium" radius="0.375rem (6px)" />
          <RadiusCard name="Large" radius="0.5rem (8px)" />
          <RadiusCard name="XL" radius="0.75rem (12px)" />
          <RadiusCard name="2XL" radius="1rem (16px)" />
          <RadiusCard name="Full" radius="9999px" />
        </div>
      </section>

      <section className="mb-12">
        <Typography variant="h2" className="mb-4">
          Shadows
        </Typography>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ShadowCard name="None" shadow="shadow-none" />
          <ShadowCard name="SM" shadow="shadow-sm" />
          <ShadowCard name="Default" shadow="shadow" />
          <ShadowCard name="MD" shadow="shadow-md" />
          <ShadowCard name="LG" shadow="shadow-lg" />
          <ShadowCard name="XL" shadow="shadow-xl" />
          <ShadowCard name="2XL" shadow="shadow-2xl" />
        </div>
      </section>
    </div>
  );
}

// Helper Components
function ColorCard({ name, color, textColor, border = false }: ColorCardProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border">
      <div
        className="h-24 flex items-center justify-center"
        style={{ backgroundColor: color, color: textColor }}
      >
        <span className="font-medium">{name}</span>
      </div>
      <div className="bg-muted p-2 text-xs">
        <div>{color}</div>
      </div>
    </div>
  );
}

function SpacingItem({ name, size }: SpacingItemProps) {
  return (
    <div className="flex items-center">
      <div className="w-16 font-medium">{name}</div>
      <div className="flex-1 flex items-center">
        <div className="h-4 bg-primary" style={{ width: size }} />
      </div>
      <div className="w-32 text-sm text-muted-foreground">{size}</div>
    </div>
  );
}

function RadiusCard({ name, radius }: RadiusCardProps) {
  return (
    <div className="border rounded-lg p-4">
      <div
        className="h-16 w-full bg-primary mb-2"
        style={{ borderRadius: radius }}
      />
      <div className="text-sm font-medium">{name}</div>
      <div className="text-xs text-muted-foreground">{radius}</div>
    </div>
  );
}

function ShadowCard({ name, shadow }: ShadowCardProps) {
  return (
    <div className="border rounded-lg p-4">
      <div className={`h-16 w-full bg-white mb-2 rounded-lg ${shadow}`} />
      <div className="text-sm font-medium">{name}</div>
      <div className="text-xs text-muted-foreground">{shadow}</div>
    </div>
  );
}

// Storybook Meta and Story objects
const meta: Meta<typeof DesignTokensComponent> = {
  title: 'Design System/Overview',
  component: DesignTokensComponent,
  parameters: {
    layout: 'fullscreen', // Optional: for a full-page view
  },
};

export default meta;

type Story = StoryObj<typeof DesignTokensComponent>;

export const Overview: Story = {
  args: {
    // Props for DesignTokensComponent if any, but it takes none directly
  },
};
