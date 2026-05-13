import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { MainCheckbox } from "./Checkbox";

const meta: Meta<typeof MainCheckbox> = {
  title: "Design System/Checkbox",
  component: MainCheckbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    state: {
      control: { type: "select" },
      options: [
        "default",
        "hover",
        "active",
        "disabled",
        "activeDisabled",
        "error",
        "activeError",
      ],
      description: "The visual state of the checkbox",
    },
    size: {
      control: { type: "select" },
      options: ["s", "m"],
      description: "The size of the checkbox",
    },
    variant: {
      control: { type: "select" },
      options: [
        "main",
        "secondary",
        "neutral",
        "negative",
        "positive",
        "warning",
        "caution",
      ],
      description: "The color variant of the checkbox",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the checkbox is disabled",
    },
    label: {
      control: { type: "text" },
      description: "Accessibility label for the checkbox",
    },
    onClick: {
      action: "clicked",
      description: "Callback function when checkbox is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    state: "default",
    size: "m",
    variant: "main",
    label: "Default checkbox",
  },
};

// Active state
export const Active: Story = {
  args: {
    state: "active",
    size: "m",
    label: "Active checkbox",
  },
};

// Small size
export const Small: Story = {
  args: {
    state: "default",
    size: "s",
    label: "Small checkbox",
  },
};

// Disabled state
export const Disabled: Story = {
  args: {
    state: "disabled",
    size: "m",
    disabled: true,
    label: "Disabled checkbox",
  },
};

// Active disabled state
export const ActiveDisabled: Story = {
  args: {
    state: "activeDisabled",
    size: "m",
    disabled: true,
    label: "Active disabled checkbox",
  },
};

// Error state
export const Error: Story = {
  args: {
    state: "error",
    size: "m",
    label: "Error checkbox",
  },
};

// Active error state
export const ActiveError: Story = {
  args: {
    state: "activeError",
    size: "m",
    label: "Active error checkbox",
  },
};

// All states showcase
export const AllStates: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Default</span>
        <MainCheckbox state="default" size="m" label="Default" />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Active</span>
        <MainCheckbox state="active" size="m" label="Active" />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Disabled</span>
        <MainCheckbox state="disabled" size="m" disabled label="Disabled" />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Active Disabled</span>
        <MainCheckbox
          state="activeDisabled"
          size="m"
          disabled
          label="Active Disabled"
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Error</span>
        <MainCheckbox state="error" size="m" label="Error" />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Active Error</span>
        <MainCheckbox state="activeError" size="m" label="Active Error" />
      </div>
    </div>
  ),
};

// All sizes showcase
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Small (s)</span>
        <MainCheckbox state="default" size="s" label="Small checkbox" />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Medium (m)</span>
        <MainCheckbox state="default" size="m" label="Medium checkbox" />
      </div>
    </div>
  ),
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Main</span>
        <MainCheckbox
          variant="main"
          state="active"
          size="m"
          label="Main variant"
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Secondary</span>
        <MainCheckbox
          variant="secondary"
          state="active"
          size="m"
          label="Secondary variant"
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Neutral</span>
        <MainCheckbox
          variant="neutral"
          state="active"
          size="m"
          label="Neutral variant"
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Negative</span>
        <MainCheckbox
          variant="negative"
          state="active"
          size="m"
          label="Negative variant"
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Positive</span>
        <MainCheckbox
          variant="positive"
          state="active"
          size="m"
          label="Positive variant"
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Warning</span>
        <MainCheckbox
          variant="warning"
          state="active"
          size="m"
          label="Warning variant"
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Caution</span>
        <MainCheckbox
          variant="caution"
          state="active"
          size="m"
          label="Caution variant"
        />
      </div>
    </div>
  ),
};

// Interactive example
const InteractiveComponent = () => {
  const [checked, setChecked] = React.useState(false);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
      }}
    >
      <MainCheckbox
        state={checked ? "active" : "default"}
        size="m"
        label="Interactive checkbox"
        onClick={() => setChecked(!checked)}
      />
      <p>Checked: {checked ? "Yes" : "No"}</p>
    </div>
  );
};

export const Interactive: Story = {
  render: () => <InteractiveComponent />,
};
