import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { BlankPill } from "./BlankPill";

const meta: Meta<typeof BlankPill> = {
  title: "Design System/Components/Pill/BlankPill",
  component: BlankPill,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A blank pill component with a neutral appearance, used as a placeholder or for empty states in pill-based interfaces.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "The label text displayed in the pill",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS class name",
    },
    style: {
      control: { type: "object" },
      description: "Inline styles",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Template for all stories
const Template: Story = {
  render: (args) => <BlankPill {...args} />,
};

// Default story
export const Default: Story = {
  ...Template,
  args: {
    label: "Blank Pill",
  },
};

// Without label
export const WithoutLabel: Story = {
  ...Template,
  args: {},
};

// With different labels
export const WithLabel: Story = {
  ...Template,
  args: {
    label: "Empty State",
  },
};

export const WithLongLabel: Story = {
  ...Template,
  args: {
    label: "This is a very long label that might overflow",
  },
};

export const WithShortLabel: Story = {
  ...Template,
  args: {
    label: "Short",
  },
};

// With custom styling
export const WithCustomStyle: Story = {
  ...Template,
  args: {
    label: "Custom Style",
    style: {
      backgroundColor: "#f0f0f0",
      borderColor: "#ccc",
    },
  },
};

export const WithCustomClassName: Story = {
  ...Template,
  args: {
    label: "Custom Class",
    className: "custom-blank-pill",
  },
};

// Different use cases
export const Placeholder: Story = {
  ...Template,
  args: {
    label: "Add new item",
  },
  parameters: {
    docs: {
      description: {
        story: "BlankPill used as a placeholder for adding new items.",
      },
    },
  },
};

export const EmptyState: Story = {
  ...Template,
  args: {
    label: "No data available",
  },
  parameters: {
    docs: {
      description: {
        story: "BlankPill used to indicate an empty state.",
      },
    },
  },
};

export const LoadingState: Story = {
  ...Template,
  args: {
    label: "loading..."
  },
  parameters: {
    docs: {
      description: {
        story: "BlankPill used to indicate a loading state.",
      },
    },
  },
};

// Multiple pills showcase
export const MultiplePills: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <BlankPill label="First Item" />
      <BlankPill label="Second Item" />
      <BlankPill label="Third Item" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Multiple BlankPill components displayed together.",
      },
    },
  },
};

// Horizontal layout
export const HorizontalLayout: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <BlankPill label="Item 1" />
      <BlankPill label="Item 2" />
      <BlankPill label="Item 3" />
      <BlankPill label="Item 4" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "BlankPill components in a horizontal layout.",
      },
    },
  },
};

// Different label lengths
export const LabelLengths: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <BlankPill label="A" />
      <BlankPill label="Short" />
      <BlankPill label="Medium Length Label" />
      <BlankPill label="This is a very long label that demonstrates how the component handles text overflow" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "BlankPill components with different label lengths to show text handling.",
      },
    },
  },
};

// Interactive example
export const Interactive: Story = {
  ...Template,
  args: {
    label: "Click me!",
  },
  parameters: {
    docs: {
      description: {
        story: "An interactive BlankPill component example.",
      },
    },
  },
};

// Comparison with other pill types
export const PillComparison: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "1rem" }}>
        <h3>Pill Component Comparison</h3>
        <p>Different pill types for different use cases</p>
      </div>
      <BlankPill label="Blank Pill" />
      <div style={{ fontSize: "0.8rem", color: "#666", textAlign: "center" }}>
        <p>Neutral appearance for placeholders and empty states</p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comparison showing BlankPill's neutral appearance compared to other pill types.",
      },
    },
  },
};
