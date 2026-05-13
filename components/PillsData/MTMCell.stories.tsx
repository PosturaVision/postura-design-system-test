import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { MTMCell } from "./MTMCell";

const meta: Meta<typeof MTMCell> = {
  title: "Design System/Components/VaCell/MTMCell",
  component: MTMCell,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "An MTMCell component that automatically maps MTM scores to appropriate VaCell labels. Used for Methods-Time Measurement analysis with predefined label mappings.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    score: {
      control: { type: "select" },
      options: ["veryHigh", "high", "moderate", "veryLow", "low", "absent"],
      description: "The MTM score level that determines the label mapping",
    },
    border: {
      control: { type: "boolean" },
      description: "Whether to show a border around the cell",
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
  render: (args) => <MTMCell {...args} />,
};

// Default story
export const Default: Story = {
  ...Template,
  args: {
    score: "moderate",
    border: false,
  },
};

// Different score levels with automatic label mapping
export const VeryHigh: Story = {
  ...Template,
  args: {
    score: "veryHigh",
    border: false,
  },
};

export const High: Story = {
  ...Template,
  args: {
    score: "high",
    border: false,
  },
};

export const Moderate: Story = {
  ...Template,
  args: {
    score: "moderate",
    border: false,
  },
};

export const Low: Story = {
  ...Template,
  args: {
    score: "low",
    border: false,
  },
};

export const VeryLow: Story = {
  ...Template,
  args: {
    score: "veryLow",
    border: false,
  },
};

export const Absent: Story = {
  ...Template,
  args: {
    score: "absent",
    border: false,
  },
};

// With borders
export const WithBorder: Story = {
  ...Template,
  args: {
    score: "high",
    border: true,
  },
};

// All scores showcase
export const AllScores: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <MTMCell score="veryHigh" border={false} />
      <MTMCell score="high" border={false} />
      <MTMCell score="moderate" border={false} />
      <MTMCell score="low" border={false} />
      <MTMCell score="veryLow" border={false} />
      <MTMCell score="absent" border={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "All available score levels of the MTMCell component with automatic label mapping displayed together.",
      },
    },
  },
};

// With borders showcase
export const WithBorders: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <MTMCell score="veryHigh" border={true} />
      <MTMCell score="high" border={true} />
      <MTMCell score="moderate" border={true} />
      <MTMCell score="low" border={true} />
      <MTMCell score="veryLow" border={true} />
      <MTMCell score="absent" border={true} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "All score levels with borders displayed together.",
      },
    },
  },
};

// MTM Analysis workflow
export const MTMAnalysisWorkflow: Story = {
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
        <h3>MTM Analysis Workflow</h3>
        <p>Automatic label mapping based on score levels</p>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "120px", textAlign: "right" }}>
            Very High Risk:
          </span>
          <MTMCell score="veryHigh" border={false} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "120px", textAlign: "right" }}>
            High Risk:
          </span>
          <MTMCell score="high" border={false} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "120px", textAlign: "right" }}>
            Moderate Risk:
          </span>
          <MTMCell score="moderate" border={false} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "120px", textAlign: "right" }}>
            Low Risk:
          </span>
          <MTMCell score="low" border={false} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "120px", textAlign: "right" }}>
            Very Low Risk:
          </span>
          <MTMCell score="veryLow" border={false} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "120px", textAlign: "right" }}>
            No Data:
          </span>
          <MTMCell score="absent" border={false} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "MTMCell components showing the automatic label mapping for different score levels in an MTM analysis workflow.",
      },
    },
  },
};

// Label mapping reference
export const LabelMapping: Story = {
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
        <h3>MTM Label Mapping</h3>
        <p>How scores map to MTM labels</p>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "150px", textAlign: "right" }}>
            veryHigh → NVA:
          </span>
          <MTMCell score="veryHigh" border={false} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "150px", textAlign: "right" }}>
            high → NVA:
          </span>
          <MTMCell score="high" border={false} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "150px", textAlign: "right" }}>
            moderate → NVA (BR):
          </span>
          <MTMCell score="moderate" border={false} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "150px", textAlign: "right" }}>
            low → SVA:
          </span>
          <MTMCell score="low" border={false} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "150px", textAlign: "right" }}>
            veryLow → VA:
          </span>
          <MTMCell score="veryLow" border={false} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ minWidth: "150px", textAlign: "right" }}>
            absent → --:
          </span>
          <MTMCell score="absent" border={false} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Reference showing how different score levels automatically map to appropriate MTM labels.",
      },
    },
  },
};

// Comparison: with and without borders
export const BorderComparison: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          alignItems: "center",
        }}
      >
        <h3>Without Borders</h3>
        <MTMCell score="high" border={false} />
        <MTMCell score="moderate" border={false} />
        <MTMCell score="low" border={false} />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          alignItems: "center",
        }}
      >
        <h3>With Borders</h3>
        <MTMCell score="high" border={true} />
        <MTMCell score="moderate" border={true} />
        <MTMCell score="low" border={true} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comparison between MTMCell components with and without borders.",
      },
    },
  },
};

// Interactive example
export const Interactive: Story = {
  ...Template,
  args: {
    score: "moderate",
    border: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "An interactive MTMCell component example with automatic label mapping.",
      },
    },
  },
};
