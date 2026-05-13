import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ActionTip } from "./ActionTip";

const meta: Meta<typeof ActionTip> = {
  title: "Design System/ActionTip",
  component: ActionTip,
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
  render: (args) => <ActionTip {...args} />,
};

// Default story
export const Default: Story = {
  ...Template,
  args: {
    iconType: "info",
    tooltipLabel: "This is an information tooltip",
  },
};

// Simple story without tooltip
export const SimpleAction: Story = {
  ...Template,
  args: {
    iconType: "info",
  },
};
