import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { StatusPill } from "./StatusPill";

const meta: Meta<typeof StatusPill> = {
  title: "Design System/StatusPill",
  component: StatusPill,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "The label text to display in the pill",
    },
    className: {
      control: "text",
      description: "Additional CSS class name",
    },
    iconLeft: {
      control: false,
      description: "Icon component to display on the left side",
    },
    tipLabel: {
      control: "text",
      description: "Label for the tip component",
    },
    tip: {
      control: false,
      description: "Tip component (ActionTip or HoverTip)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Template for the component
const Template: Story = {
  render: (args) => <StatusPill {...args} />,
};

// Default story
export const Default: Story = {
  ...Template,
  args: {
    label: "Status Pill",
  },
};

// Simple story without icons or tips
export const SimpleStatus: Story = {
  ...Template,
  args: {
    label: "Simple Status Pill",
  },
};
