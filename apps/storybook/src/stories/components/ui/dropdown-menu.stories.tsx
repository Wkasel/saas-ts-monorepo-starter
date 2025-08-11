import {
  Button, // For trigger
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@app/ui';
import type { Meta, StoryObj } from '@storybook/react';
import {
  Cloud,
  CreditCard,
  LifeBuoy,
  LogOut,
  Mail,
  MessageSquare,
  PlusCircle,
  Settings,
  User,
  UserPlus,
  Users,
} from 'lucide-react'; // Icons

const meta: Meta<typeof DropdownMenu> = {
  title: 'Components/UI/DropdownMenu',
  component: DropdownMenu,
  // subcomponents: { /* ... */ }, // Removed
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof DropdownMenu>;

export const Default: Story = {
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            {' '}
            <User className="mr-2 h-4 w-4" /> <span>Profile</span>{' '}
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>{' '}
          </DropdownMenuItem>
          <DropdownMenuItem>
            {' '}
            <CreditCard className="mr-2 h-4 w-4" /> <span>Billing</span>{' '}
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>{' '}
          </DropdownMenuItem>
          <DropdownMenuItem>
            {' '}
            <Settings className="mr-2 h-4 w-4" /> <span>Settings</span>{' '}
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>{' '}
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            {' '}
            <Users className="mr-2 h-4 w-4" /> <span>Team</span>{' '}
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              {' '}
              <UserPlus className="mr-2 h-4 w-4" /> <span>
                Invite users
              </span>{' '}
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>
                {' '}
                <Mail className="mr-2 h-4 w-4" /> <span>Email</span>{' '}
              </DropdownMenuItem>
              <DropdownMenuItem>
                {' '}
                <MessageSquare className="mr-2 h-4 w-4" /> <span>
                  Message
                </span>{' '}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                {' '}
                <PlusCircle className="mr-2 h-4 w-4" /> <span>
                  More...
                </span>{' '}
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          {' '}
          <LifeBuoy className="mr-2 h-4 w-4" /> <span>Support</span>{' '}
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          {' '}
          <Cloud className="mr-2 h-4 w-4" /> <span>API (Disabled)</span>{' '}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          {' '}
          <LogOut className="mr-2 h-4 w-4" /> <span>Log out</span>{' '}
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>{' '}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  args: {},
};

// Added CreditCard and Cloud icons to the import for completeness
// Assuming they are available in lucide-react or your icon set.
// If Cloud is not available, you might need to pick another or omit that line.
