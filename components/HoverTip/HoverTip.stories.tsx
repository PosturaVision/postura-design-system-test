import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { HoverTip } from "./HoverTip";

const meta: Meta<typeof HoverTip> = {
  title: "Design System/HoverTip",
  component: HoverTip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    iconType: {
      control: { type: "select" },
      options: ["info", "warning", "question"],
      description: "Type of icon to display",
    },
    state: {
      control: { type: "select" },
      options: ["disabled", "default", "hover"],
      description: "Current state of the component",
    },
    variant: {
      control: { type: "select" },
      options: ["primary", "negative", "positive", "warning", "caution"],
      description: "Visual variant of the component",
    },
    disabled: {
      control: "boolean",
      description: "Whether the component is disabled",
    },
    tooltipPosition: {
      control: { type: "select" },
      options: ["top", "bottom", "left", "right"],
      description: "Position of the tooltip",
    },
    tooltipLabel: {
      control: "text",
      description: "Text to display in the tooltip",
    },
    onClick: {
      action: "clicked",
      description: "Function called when the button is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Template for the component
const Template: Story = {
  render: (args) => <HoverTip {...args} />,
};

// Default story
export const Default: Story = {
  ...Template,
  args: {
    iconType: "info",
    tooltipLabel: "This is an information tooltip that appears on hover",
  },
};

// Simple story without tooltip
export const SimpleHover: Story = {
  ...Template,
  args: {
    iconType: "info",
  },
};
