import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { NumberInput } from "./NumberInput";

const meta: Meta<typeof NumberInput> = {
  title: "Design System/Components/NumberInput",
  component: NumberInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A number input component with increment/decrement controls, keyboard navigation, and mouse wheel support.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    state: {
      control: { type: "select" },
      options: ["unfilled", "hover", "inactive", "active", "error", "filled"],
      description: "The visual state of the input",
    },
    unit: {
      control: { type: "text" },
      description: "Optional unit text to display",
    },
    value: {
      control: { type: "text" },
      description: "The current value of the input",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text when input is empty",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the input is disabled",
    },
    min: {
      control: { type: "number" },
      description: "Minimum allowed value",
    },
    max: {
      control: { type: "number" },
      description: "Maximum allowed value",
    },
    step: {
      control: { type: "number" },
      description: "Step size for increment/decrement",
    },
    onChange: {
      action: "changed",
      description: "Function called when the input value changes",
    },
    onValueChange: {
      action: "valueChanged",
      description: "Function called with the new value string",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Template for all stories
const Template: Story = {
  render: (args) => <NumberInput {...args} />,
};

// Default story
export const Default: Story = {
  ...Template,
  args: {
    placeholder: "Enter a number",
  },
};

// With value
export const WithValue: Story = {
  ...Template,
  args: {
    value: "42",
    placeholder: "Enter a number",
  },
};

// With unit
export const WithUnit: Story = {
  ...Template,
  args: {
    value: "100",
    unit: "kg",
    placeholder: "Enter weight",
  },
};

// Disabled state
export const Disabled: Story = {
  ...Template,
  args: {
    value: "50",
    disabled: true,
    placeholder: "Disabled input",
  },
};

// With min/max constraints
export const WithConstraints: Story = {
  ...Template,
  args: {
    value: "5",
    min: 0,
    max: 100,
    step: 5,
    placeholder: "0-100 range",
  },
};

// Different states
export const Unfilled: Story = {
  ...Template,
  args: {
    state: "unfilled",
    placeholder: "Unfilled state",
  },
};

export const Hover: Story = {
  ...Template,
  args: {
    state: "hover",
    placeholder: "Hover state",
  },
};

export const Active: Story = {
  ...Template,
  args: {
    state: "active",
    value: "25",
    placeholder: "Active state",
  },
};

export const Filled: Story = {
  ...Template,
  args: {
    state: "filled",
    value: "75",
    placeholder: "Filled state",
  },
};

export const Error: Story = {
  ...Template,
  args: {
    state: "error",
    value: "invalid",
    placeholder: "Error state",
  },
};

export const Inactive: Story = {
  ...Template,
  args: {
    state: "inactive",
    value: "30",
    disabled: true,
    placeholder: "Inactive state",
  },
};

// Interactive example
export const Interactive: Story = {
  ...Template,
  args: {
    value: "10",
    min: 0,
    max: 50,
    step: 1,
    placeholder: "Try the controls!",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This input is interactive. You can use the arrow buttons, keyboard arrows, or mouse wheel to change the value. Hold the arrow buttons for rapid changes.",
      },
    },
  },
};

// All states showcase
export const AllStates: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <NumberInput state="unfilled" placeholder="Unfilled" />
      <NumberInput state="hover" placeholder="Hover" />
      <NumberInput state="active" value="25" placeholder="Active" />
      <NumberInput state="filled" value="75" placeholder="Filled" />
      <NumberInput state="error" value="invalid" placeholder="Error" />
      <NumberInput
        state="inactive"
        value="30"
        disabled
        placeholder="Inactive"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "All available states of the NumberInput component displayed together.",
      },
    },
  },
};

// Different step sizes
export const StepSizes: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <NumberInput value="10" step={1} placeholder="Step: 1" />
      <NumberInput value="10" step={5} placeholder="Step: 5" />
      <NumberInput value="10" step={10} placeholder="Step: 10" />
      <NumberInput value="10" step={0.1} placeholder="Step: 0.1" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "NumberInput with different step sizes for increment/decrement.",
      },
    },
  },
};

// With constraints showcase
export const ConstraintsShowcase: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <NumberInput
        value="5"
        min={0}
        max={10}
        step={1}
        placeholder="0-10 range"
      />
      <NumberInput
        value="50"
        min={0}
        max={100}
        step={5}
        placeholder="0-100 range, step 5"
      />
      <NumberInput
        value="2.5"
        min={0}
        max={5}
        step={0.5}
        placeholder="0-5 range, step 0.5"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "NumberInput with different min/max constraints and step sizes.",
      },
    },
  },
};
