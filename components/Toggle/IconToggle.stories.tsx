import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { IconToggle } from "./IconToggle";
import { CheckIcon } from "../../icons/CheckIcon";

const meta: Meta<typeof IconToggle> = {
  title: "Design System/Components/IconToggle",
  component: IconToggle,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
A toggle component that displays an icon and can be toggled between active and inactive states.

## Features
- **4 States**: default, hover, active, activeHover
- **7 Variants**: primary, secondary, negative, positive, warning, text, info
- **Toggle Functionality**: Click to toggle active state
- **Accessibility**: Proper ARIA attributes and keyboard navigation
- **Customizable**: Supports custom icons, styling, and event handlers

## Usage
\`\`\`tsx
import { IconToggle } from '@ds/components/Toggle/IconToggle';
import { CheckIcon } from '@ds/icons/CheckIcon';

<IconToggle 
  icon={<CheckIcon />} 
  variant="primary" 
  onClick={(e) => console.log('Toggled!')} 
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: [
        "primary",
        "secondary",
        "negative",
        "positive",
        "warning",
        "text",
        "info",
      ],
      description: "The visual variant of the toggle",
    },
    state: {
      control: { type: "select" },
      options: ["default", "hover", "active", "activeHover"],
      description: "Override the current state (usually managed internally)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the toggle is disabled",
    },
    icon: {
      control: false,
      description: "The icon element to display",
    },
    onClick: {
      action: "clicked",
      description: "Callback fired when the toggle is clicked",
    },
    ariaLabel: {
      control: { type: "text" },
      description: "Accessibility label for screen readers",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS class name",
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Base story with all controls
export const Default: Story = {
  args: {
    icon: <CheckIcon />,
    variant: "primary",
    ariaLabel: "Toggle check",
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
      <IconToggle
        icon={<CheckIcon />}
        variant="primary"
        ariaLabel="Primary toggle"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="secondary"
        ariaLabel="Secondary toggle"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="negative"
        ariaLabel="Negative toggle"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="positive"
        ariaLabel="Positive toggle"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="warning"
        ariaLabel="Warning toggle"
      />
      <IconToggle icon={<CheckIcon />} variant="text" ariaLabel="Text toggle" />
      <IconToggle icon={<CheckIcon />} variant="info" ariaLabel="Info toggle" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "All available variants of the IconToggle component.",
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
      <IconToggle
        icon={<CheckIcon />}
        variant="primary"
        state="default"
        ariaLabel="Default state"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="primary"
        state="hover"
        ariaLabel="Hover state"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="primary"
        state="active"
        ariaLabel="Active state"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="primary"
        state="activeHover"
        ariaLabel="Active hover state"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "All possible states of the IconToggle component. Note: hover and activeHover states are typically managed automatically by user interaction.",
      },
    },
  },
};

// Interactive examples
export const InteractiveExamples: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
        alignItems: "center",
      }}
    >
      <div>
        <h3 style={{ marginBottom: "1rem", textAlign: "center" }}>
          Primary Variant
        </h3>
        <IconToggle
          icon={<CheckIcon />}
          variant="primary"
          ariaLabel="Primary toggle"
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "1rem", textAlign: "center" }}>
          Secondary Variant
        </h3>
        <IconToggle
          icon={<CheckIcon />}
          variant="secondary"
          ariaLabel="Secondary toggle"
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "1rem", textAlign: "center" }}>
          Warning Variant
        </h3>
        <IconToggle
          icon={<CheckIcon />}
          variant="warning"
          ariaLabel="Warning toggle"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Interactive examples showing how the IconToggle can be used in different contexts.",
      },
    },
  },
};

// Disabled state
export const Disabled: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <IconToggle
        icon={<CheckIcon />}
        variant="primary"
        disabled
        ariaLabel="Disabled primary"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="secondary"
        disabled
        ariaLabel="Disabled secondary"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="negative"
        disabled
        ariaLabel="Disabled negative"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="positive"
        disabled
        ariaLabel="Disabled positive"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Disabled state examples. Disabled toggles cannot be interacted with and have reduced opacity.",
      },
    },
  },
};

// Different variants with same icon
export const DifferentVariants: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <IconToggle icon={<CheckIcon />} variant="primary" ariaLabel="Primary" />
      <IconToggle
        icon={<CheckIcon />}
        variant="secondary"
        ariaLabel="Secondary"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="negative"
        ariaLabel="Negative"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="positive"
        ariaLabel="Positive"
      />
      <IconToggle icon={<CheckIcon />} variant="warning" ariaLabel="Warning" />
      <IconToggle icon={<CheckIcon />} variant="text" ariaLabel="Text" />
      <IconToggle icon={<CheckIcon />} variant="info" ariaLabel="Info" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples with different variants using the same icon to show color differences.",
      },
    },
  },
};

// With custom styling
export const WithCustomStyling: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <IconToggle
        icon={<CheckIcon />}
        variant="primary"
        style={{
          width: "3rem",
          height: "3rem",
          borderRadius: "50%",
          border: "2px solid #e0e0e0",
        }}
        ariaLabel="Custom styled toggle"
      />
      <IconToggle
        icon={<CheckIcon />}
        variant="secondary"
        style={{
          width: "4rem",
          height: "4rem",
          borderRadius: "0.5rem",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        }}
        ariaLabel="Large custom toggle"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Examples with custom styling applied via the style prop.",
      },
    },
  },
};

// Playground for testing
export const Playground: Story = {
  args: {
    icon: <CheckIcon />,
    variant: "primary",
    disabled: false,
    ariaLabel: "Playground toggle",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive playground to test different combinations of props.",
      },
    },
  },
};
