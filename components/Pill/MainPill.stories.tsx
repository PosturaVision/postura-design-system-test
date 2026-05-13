import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Pill } from "./MainPill";
import { CrossIcon } from "../../icons/CrossIcon";
import { DownArrowIcon } from "../../icons/DownArrowIcon";

const meta: Meta<typeof Pill> = {
  title: "Design System/Components/Pill",
  component: Pill,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A versatile pill component that can be used as a button, tag, or filter with various states and variants.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "secondary", "negative"],
      description: "The visual variant of the pill",
    },
    state: {
      control: { type: "select" },
      options: [
        "default",
        "hover",
        "toggled",
        "toggledHover",
        "disabled",
        "focused",
      ],
      description: "The current state of the pill",
    },
    label: {
      control: { type: "text" },
      description: "The text label displayed in the pill",
    },
    crossIcon: {
      control: { type: "boolean" },
      description: "Whether to show a cross icon on the right side",
    },
    accordion: {
      control: { type: "boolean" },
      description: "Whether to show a down arrow icon (for accordion behavior)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the pill is disabled",
    },
    onClick: {
      action: "clicked",
      description: "Function called when the pill is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Template for all stories
const Template: Story = {
  render: (args) => <Pill {...args} />,
};

// Default story
export const Default: Story = {
  ...Template,
  args: {
    label: "Default Pill",
    variant: "primary",
  },
};

// Primary variant stories
export const Primary: Story = {
  ...Template,
  args: {
    label: "Primary Pill",
    variant: "primary",
  },
};

export const PrimaryHover: Story = {
  ...Template,
  args: {
    label: "Primary Hover",
    variant: "primary",
    state: "hover",
  },
};

export const PrimaryToggled: Story = {
  ...Template,
  args: {
    label: "Primary Toggled",
    variant: "primary",
    state: "toggled",
  },
};

export const PrimaryFocused: Story = {
  ...Template,
  args: {
    label: "Primary Focused",
    variant: "primary",
    state: "focused",
  },
};

// Secondary variant stories
export const Secondary: Story = {
  ...Template,
  args: {
    label: "Secondary Pill",
    variant: "secondary",
  },
};

export const SecondaryHover: Story = {
  ...Template,
  args: {
    label: "Secondary Hover",
    variant: "secondary",
    state: "hover",
  },
};

export const SecondaryToggled: Story = {
  ...Template,
  args: {
    label: "Secondary Toggled",
    variant: "secondary",
    state: "toggled",
  },
};

export const SecondaryFocused: Story = {
  ...Template,
  args: {
    label: "Secondary Focused",
    variant: "secondary",
    state: "focused",
  },
};

// negative variant stories
export const negative: Story = {
  ...Template,
  args: {
    label: "negative Pill",
    variant: "negative",
  },
};

export const negativeHover: Story = {
  ...Template,
  args: {
    label: "negative Hover",
    variant: "negative",
    state: "hover",
  },
};

export const negativeToggled: Story = {
  ...Template,
  args: {
    label: "negative Toggled",
    variant: "negative",
    state: "toggled",
  },
};

export const negativeFocused: Story = {
  ...Template,
  args: {
    label: "negative Focused",
    variant: "negative",
    state: "focused",
  },
};

// Disabled state
export const Disabled: Story = {
  ...Template,
  args: {
    label: "Disabled Pill",
    variant: "primary",
    disabled: true,
  },
};

// With cross icon
export const WithCrossIcon: Story = {
  ...Template,
  args: {
    label: "Remove",
    variant: "primary",
    crossIcon: true,
  },
};

// With custom icon
export const WithCustomIcon: Story = {
  ...Template,
  args: {
    label: "Custom Icon",
    variant: "secondary",
    icon: <CrossIcon />,
  },
};

// With accordion arrow
export const WithAccordion: Story = {
  ...Template,
  args: {
    label: "Expand",
    variant: "primary",
    accordion: true,
  },
};

// Label only (no icons)
export const LabelOnly: Story = {
  ...Template,
  args: {
    label: "Label Only",
    variant: "primary",
  },
};

// Interactive example
export const Interactive: Story = {
  ...Template,
  args: {
    label: "Click me!",
    variant: "primary",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This pill is interactive and will respond to clicks. Check the Actions panel to see the click events.",
      },
    },
  },
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <Pill label="Primary" variant="primary" />
      <Pill label="Secondary" variant="secondary" />
      <Pill label="negative" variant="negative" />
      <Pill label="Disabled" variant="primary" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "All available variants of the Pill component displayed together.",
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
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <Pill label="Default" variant="primary" state="default" />
      <Pill label="Hover" variant="primary" state="hover" />
      <Pill label="Toggled" variant="primary" state="toggled" />
      <Pill label="Toggled Hover" variant="primary" state="toggledHover" />
      <Pill label="Focused" variant="primary" state="focused" />
      <Pill label="Disabled" variant="primary" state="disabled" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "All available states of the Pill component displayed together.",
      },
    },
  },
};

// Icons showcase
export const IconsShowcase: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <Pill label="With Cross" variant="primary" crossIcon />
      <Pill label="With Custom Icon" variant="secondary" icon={<CrossIcon />} />
      <Pill label="With Accordion" variant="primary" accordion />
      <Pill label="Label Only" variant="primary" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Different icon configurations available for the Pill component.",
      },
    },
  },
};
