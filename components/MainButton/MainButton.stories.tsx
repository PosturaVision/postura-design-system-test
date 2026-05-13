import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { MainButton } from "./MainButton";

const meta: Meta<typeof MainButton> = {
  title: "Design System/MainButton",
  component: MainButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    state: {
      control: { type: "select" },
      options: ["default", "hover", "focused", "disabled"],
      description: "The visual state of the button",
    },
    variant: {
      control: { type: "select" },
      options: [
        "primary",
        "secondary",
        "negative",
        "positive",
        "warning",
        "text",
      ],
      description: "The visual variant of the button",
    },
    hoverVariant: {
      control: { type: "select" },
      options: [
        "primary",
        "secondary",
        "negative",
        "positive",
        "warning",
        "text",
      ],
      description: "The variant to show on hover",
    },
    ghost: {
      control: { type: "boolean" },
      description: "Whether the button has no background color",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the button is disabled",
    },
    loading: {
      control: { type: "boolean" },
      description: "Whether the button shows a loading spinner",
    },
    forceCircle: {
      control: { type: "boolean" },
      description: "Whether the button is forced to be circular",
    },
    iconOnTheRight: {
      control: { type: "boolean" },
      description: "Whether the icon is on the right side",
    },
    width: {
      control: { type: "select" },
      options: ["default", "full", "half"],
      description: "The width of the button",
    },
    label: {
      control: { type: "text" },
      description: "The label text of the button",
    },
    labelDisabled: {
      control: { type: "text" },
      description: "The label text when disabled",
    },
    onClick: {
      action: "clicked",
      description: "Callback function when button is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    label: "Default Button",
    variant: "primary",
  },
};

// Primary variant
export const Primary: Story = {
  args: {
    label: "Primary Button",
    variant: "primary",
  },
};

// Secondary variant
export const Secondary: Story = {
  args: {
    label: "Secondary Button",
    variant: "secondary",
  },
};

// negative variant
export const negative: Story = {
  args: {
    label: "Delete",
    variant: "negative",
  },
};

// positive variant
export const positive: Story = {
  args: {
    label: "Save",
    variant: "positive",
  },
};

// warning variant
export const warning: Story = {
  args: {
    label: "Edit",
    variant: "warning",
  },
};

// Text variant
export const Text: Story = {
  args: {
    label: "Text Button",
    variant: "text",
  },
};

// Ghost button
export const Ghost: Story = {
  args: {
    label: "Ghost Button",
    variant: "primary",
    ghost: true,
  },
};

// Disabled state
export const Disabled: Story = {
  args: {
    label: "Disabled Button",
    variant: "primary",
    disabled: true,
  },
};

// Loading state
export const Loading: Story = {
  args: {
    label: "Loading Button",
    variant: "primary",
    loading: true,
  },
};

// Circle button
export const Circle: Story = {
  args: {
    variant: "primary",
    forceCircle: true,
  },
};

// Full width
export const FullWidth: Story = {
  args: {
    label: "Full Width Button",
    variant: "primary",
    width: "full",
  },
};

// Half width
export const HalfWidth: Story = {
  args: {
    label: "Half Width",
    variant: "primary",
    width: "half",
  },
};

// With tooltip
export const WithTooltip: Story = {
  args: {
    variant: "primary",
    tooltipLabel: "Button with tooltip",
  },
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <MainButton label="Primary" variant="primary" />
        <MainButton label="Secondary" variant="secondary" />
        <MainButton label="negative" variant="negative" />
        <MainButton label="positive" variant="positive" />
        <MainButton label="warning" variant="warning" />
        <MainButton label="Text" variant="text" />
      </div>
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <MainButton label="Ghost" variant="primary" ghost />
        <MainButton label="Disabled" variant="primary" disabled />
        <MainButton label="Loading" variant="primary" loading />
        <MainButton variant="primary" forceCircle />
      </div>
    </div>
  ),
};

// Interactive example
const InteractiveComponent = () => {
  const [count, setCount] = React.useState(0);
  const [loading, setLoading] = React.useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => {
      setCount(count + 1);
      setLoading(false);
    }, 1000);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
      }}
    >
      <MainButton
        label={`Clicked ${count} times`}
        variant="primary"
        loading={loading}
        onClick={handleClick}
      />
      <p>Click the button to see it in action!</p>
    </div>
  );
};

export const Interactive: Story = {
  render: () => <InteractiveComponent />,
};
