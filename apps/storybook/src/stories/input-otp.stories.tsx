import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '@app/ui/components/ui/input-otp';
import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

const meta: Meta<typeof InputOTP> = {
  title: 'UI/InputOTP',
  component: InputOTP,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    // Removed maxLength as it conflicts when also set in render function
    // and causes issues with the component's own render prop typing.
    // It must be explicitly destructured from args in render functions if Storybook injects it.
  },
  // subcomponents: { InputOTPGroup, InputOTPSlot, InputOTPSeparator }, // Removed due to type errors
};

export default meta;

type Story = StoryObj<typeof InputOTP>;

export const Default: Story = {
  render: (args) => {
    // Destructure render and maxLength to avoid conflicts when spreading rest
    const { render, maxLength, ...rest } = args;
    return (
      <InputOTP maxLength={6} {...rest}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    );
  },
  args: {},
};

export const FourDigits: Story = {
  render: (args) => {
    const { render, maxLength, ...rest } = args;
    return (
      <InputOTP maxLength={4} {...rest}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    );
  },
  args: {},
};

export const Controlled: Story = {
  render: (args) => {
    // Destructure story's render and maxLength from args
    const { render: storyRender, maxLength, ...rest } = args;
    const [value, setValue] = React.useState('');
    return (
      <div className="space-y-2">
        <InputOTP
          maxLength={6} // Explicitly set, ensure not duplicated by ...rest
          value={value}
          onChange={(val) => setValue(val)}
          {...rest}
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
        <div className="text-center text-sm">
          {value === '' ? (
            <>Enter your one-time password.</>
          ) : (
            <>You entered: {value}</>
          )}
        </div>
      </div>
    );
  },
  args: {},
};

export const WithCustomPattern: Story = {
  render: (args) => {
    const { render, maxLength, ...rest } = args;
    return (
      <InputOTP maxLength={5} pattern="[a-zA-Z0-9]{5}" {...rest}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
        </InputOTPGroup>
      </InputOTP>
    );
  },
  args: {},
};
