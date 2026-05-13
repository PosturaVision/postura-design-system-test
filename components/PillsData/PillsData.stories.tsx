import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { PillsData } from "./PillsData";

const meta: Meta<typeof PillsData> = {
  title: "Design System/Components/PillsData",
  component: PillsData,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A PillsData component that displays value-added analysis results with color-coded scores and labels. Used in MTM (Methods-Time Measurement) analysis.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "The main label text displayed in the cell",
    },
    smallLabel: {
      control: { type: "text" },
      description: "The small label text displayed next to the main label",
    },
    score: {
      control: { type: "select" },
      options: ["veryHigh", "high", "moderate", "veryLow", "low", "absent"],
      description: "The risk/performance score level",
    },
    border: {
      control: { type: "boolean" },
      description: "Whether to show a border around the cell",
    },
    status: {
      control: { type: "select" },
      options: ["default", "hover", "active"],
      description: "The visual variant of the cell",
    },
    fontSize: {
      control: { type: "select" },
      options: ["16", "20"],
      description: "The font size of the text",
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
  render: (args) => <PillsData {...args} />,
};

// Default story
export const Default: Story = {
  ...Template,
  args: {
    label: "NVA",
    score: "moderate",
    border: false,
  },
};

// Different score levels
export const VeryHigh: Story = {
  ...Template,
  args: {
    label: "NVA",
    score: "veryHigh",
    border: false,
  },
};

export const High: Story = {
  ...Template,
  args: {
    label: "NVA",
    score: "high",
    border: false,
  },
};

export const Moderate: Story = {
  ...Template,
  args: {
    label: "NVA",
    smallLabel: "BR",
    score: "moderate",
    border: false,
  },
};

export const Low: Story = {
  ...Template,
  args: {
    label: "SVA",
    score: "low",
    border: false,
  },
};

export const VeryLow: Story = {
  ...Template,
  args: {
    label: "VA",
    score: "veryLow",
    border: false,
  },
};

export const Absent: Story = {
  ...Template,
  args: {
    label: "--",
    score: "absent",
    border: false,
  },
};

// With borders
export const WithBorder: Story = {
  ...Template,
  args: {
    label: "NVA",
    score: "high",
    border: true,
  },
};

// With small label
export const WithSmallLabel: Story = {
  ...Template,
  args: {
    label: "NVA",
    smallLabel: "BR",
    score: "moderate",
    border: false,
  },
};

// With both labels and border
export const WithBothLabelsAndBorder: Story = {
  ...Template,
  args: {
    label: "NVA",
    smallLabel: "BR",
    score: "moderate",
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
      <PillsData label="NVA" score="veryHigh" border={false} />
      <PillsData label="NVA" score="high" border={false} />
      <PillsData label="NVA" smallLabel="BR" score="moderate" border={false} />
      <PillsData label="SVA" score="low" border={false} />
      <PillsData label="VA" score="veryLow" border={false} />
      <PillsData label="--" score="absent" border={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "All available score levels of the PillsData component displayed together.",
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
      <PillsData label="NVA" score="veryHigh" border={true} />
      <PillsData label="NVA" score="high" border={true} />
      <PillsData label="NVA" smallLabel="BR" score="moderate" border={true} />
      <PillsData label="SVA" score="low" border={true} />
      <PillsData label="VA" score="veryLow" border={true} />
      <PillsData label="--" score="absent" border={true} />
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

// MTM Analysis examples
export const MTMAnalysis: Story = {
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
        <h3>MTM Analysis Results</h3>
        <p>Value-Added Analysis Categories</p>
      </div>
      <PillsData label="NVA" score="veryHigh" border={false} />
      <PillsData label="NVA" score="high" border={false} />
      <PillsData label="NVA" smallLabel="BR" score="moderate" border={false} />
      <PillsData label="SVA" score="low" border={false} />
      <PillsData label="VA" score="veryLow" border={false} />
      <PillsData label="--" score="absent" border={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "PillsData components used in MTM (Methods-Time Measurement) analysis with appropriate labels.",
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
        gap: "2rem",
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
        <PillsData label="NVA" score="high" border={false} />
        <PillsData label="NVA" smallLabel="BR" score="moderate" border={false} />
        <PillsData label="SVA" score="low" border={false} />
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
        <PillsData label="NVA" score="high" border={true} />
        <PillsData label="NVA" smallLabel="BR" score="moderate" border={true} />
        <PillsData label="SVA" score="low" border={true} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Comparison between PillsData components with and without borders.",
      },
    },
  },
};

// Different font sizes
export const FontSizes: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <PillsData label="NVA" score="moderate" fontSize="16" border={false} />
      <PillsData label="NVA" score="moderate" fontSize="20" border={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "PillsData components with different font sizes.",
      },
    },
  },
};

// Interactive example
export const Interactive: Story = {
  ...Template,
  args: {
    label: "NVA",
    smallLabel: "BR",
    score: "moderate",
    border: true,
  },
  parameters: {
    docs: {
      description: {
        story: "An interactive PillsData component example.",
      },
    },
  },
};
