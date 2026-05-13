import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { TextInput } from "./TextInput";
import { useState } from "react";
import { CloseIcon } from "@ds/icons/CloseIcon";

const meta: Meta<typeof TextInput> = {
  title: "Design System/Components/TextInput",
  component: TextInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A versatile text input component with multiple states, sizes, and configurations.",
      },
    },
  },
  argTypes: {
    state: {
      control: { type: "select" },
      options: ["unfilled", "hover", "inactive", "active", "error", "filled"],
      description: "The visual state of the input",
    },
    size: {
      control: { type: "select" },
      options: ["s", "m", "l"],
      description: "The size of the input",
    },
    radius: {
      control: { type: "select" },
      options: ["small", "full"],
      description: "The border radius of the input",
    },
    required: {
      control: { type: "boolean" },
      description: "Show required field indicator",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Disable the input",
    },
    error: {
      control: { type: "boolean" },
      description: "Show error state",
    },
    value: {
      control: { type: "text" },
      description: "The input value",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text",
    },
    unit: {
      control: { type: "text" },
      description: "Unit text (e.g., €, kg)",
    },
    tips: {
      control: { type: "text" },
      description: "Tips text for info button",
    },
    labelUnder: {
      control: { type: "text" },
      description: "Label text under the input",
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive wrapper component for controlled inputs
const InteractiveTextInput = (args: any) => {
  const [value, setValue] = useState(args.value || "");

  return (
    <TextInput
      {...args}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};

// Basic TextInput
export const Default: Story = {
  args: {
    placeholder: "Enter text here...",
    size: "m",
    radius: "small",
  },
  render: (args) => <InteractiveTextInput {...args} />,
};

// All States
export const AllStates: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1vw" }}>
      <h3>All States</h3>
      <InteractiveTextInput placeholder="Unfilled state" state="unfilled" />
      <InteractiveTextInput placeholder="Hover state" state="hover" />
      <InteractiveTextInput placeholder="Active state" state="active" />
      <InteractiveTextInput
        placeholder="Filled state"
        value="This is filled"
        state="filled"
      />
      <InteractiveTextInput
        placeholder="Error state"
        state="error"
        labelUnder="This field has an error"
      />
      <InteractiveTextInput
        placeholder="Inactive state"
        state="inactive"
        disabled
      />
    </div>
  ),
};

// All Sizes
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1vw" }}>
      <h3>All Sizes</h3>
      <InteractiveTextInput placeholder="Small size" size="s" />
      <InteractiveTextInput placeholder="Medium size (default)" size="m" />
      <InteractiveTextInput placeholder="Large size" size="l" />
    </div>
  ),
};

// Border Radius
export const BorderRadius: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1vw" }}>
      <h3>Border Radius</h3>
      <InteractiveTextInput
        placeholder="Small radius (default)"
        radius="small"
      />
      <InteractiveTextInput placeholder="Full radius" radius="full" />
    </div>
  ),
};

// With Icons
export const WithIcons: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1vw" }}>
      <h3>With Icons</h3>
      <InteractiveTextInput placeholder="Search..." icon={<CloseIcon />} />
      <InteractiveTextInput
        placeholder="With close icon"
        closeIcon={<CloseIcon />}
      />
      <InteractiveTextInput
        placeholder="With both icons"
        icon={<CloseIcon />}
        closeIcon={<CloseIcon />}
      />
    </div>
  ),
};

// With Units
export const WithUnits: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1vw" }}>
      <h3>With Units</h3>
      <InteractiveTextInput placeholder="Enter amount" unit="€" />
      <InteractiveTextInput placeholder="Enter weight" unit="kg" />
      <InteractiveTextInput placeholder="Enter percentage" unit="%" />
    </div>
  ),
};

// Required Fields
export const RequiredFields: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1vw" }}>
      <h3>Required Fields</h3>
      <InteractiveTextInput placeholder="Required field" required />
      <InteractiveTextInput
        placeholder="Required with unit"
        required
        unit="€"
      />
      <InteractiveTextInput
        placeholder="Required with icon"
        required
        icon={<CloseIcon />}
      />
    </div>
  ),
};

// With Tips
export const WithTips: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1vw" }}>
      <h3>With Tips</h3>
      <InteractiveTextInput
        placeholder="Email address"
        tips="Enter a valid email address"
      />
      <InteractiveTextInput
        placeholder="Password"
        tips="Password must be at least 8 characters long"
        required
      />
      <InteractiveTextInput
        placeholder="Phone number"
        tips="Enter your phone number with country code"
        unit="+39"
      />
    </div>
  ),
};

// Error States
export const ErrorStates: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1vw" }}>
      <h3>Error States</h3>
      <InteractiveTextInput
        placeholder="Invalid email"
        state="error"
        labelUnder="Please enter a valid email address"
      />
      <InteractiveTextInput
        placeholder="Required field"
        state="error"
        labelUnder="This field is required"
        required
      />
      <InteractiveTextInput
        placeholder="Invalid amount"
        state="error"
        labelUnder="Amount must be greater than 0"
        unit="€"
      />
    </div>
  ),
};

// Disabled State
export const DisabledState: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1vw" }}>
      <h3>Disabled State</h3>
      <InteractiveTextInput
        value="This input is disabled"
        state="inactive"
        disabled
      />
      <InteractiveTextInput
        value="Disabled with unit"
        state="inactive"
        disabled
        unit="€"
      />
      <InteractiveTextInput
        value="Disabled with icon"
        state="inactive"
        disabled
        icon={<CloseIcon />}
      />
    </div>
  ),
};

// Complex Example
export const ComplexExample: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1vw" }}>
      <h3>Complex Example - Contact Form</h3>
      <InteractiveTextInput
        placeholder="Full Name"
        required
        tips="Enter your full name as it appears on your ID"
      />
      <InteractiveTextInput
        placeholder="Email Address"
        required
        tips="We'll use this to send you important updates"
      />
      <InteractiveTextInput
        placeholder="Phone Number"
        unit="+39"
        tips="Include country code for international calls"
      />
      <InteractiveTextInput
        placeholder="Company Name"
        icon={<CloseIcon />}
        tips="Optional - for business accounts"
      />
    </div>
  ),
};

// Playground
export const Playground: Story = {
  args: {
    placeholder: "Playground - try different props",
    value: "",
    state: "unfilled",
    size: "m",
    radius: "small",
    required: false,
    disabled: false,
    error: false,
    unit: "",
    tips: "",
    labelUnder: "",
  },
  render: (args) => <InteractiveTextInput {...args} />,
};
