import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { PillResults } from "./PillResults";
import { HoverTip } from "../HoverTip/HoverTip";

const meta: Meta<typeof PillResults> = {
  title: "Design System/Components/Pill/PillResults",
  component: PillResults,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A pill component that displays results with color-coded scores and optional numbers. Used to show risk levels or performance indicators.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "The label text displayed in the pill",
    },
    score: {
      control: { type: "select" },
      options: ["veryHigh", "high", "moderate", "veryLow", "low", "absent"],
      description: "The risk/performance score level",
    },
    number: {
      control: { type: "number" },
      description: "The numeric value to display",
    },
    border: {
      control: { type: "boolean" },
      description: "Whether to show a border around the pill",
    },
    variant: {
      control: { type: "select" },
      options: ["default", "error", "warning", "success"],
      description: "The visual variant of the pill",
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
    actionTip: {
      control: { type: "text" },
      description: "Action tip content (React node)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Template for all stories
const Template: Story = {
  render: (args) => <PillResults {...args} />,
};

// Default story
export const Default: Story = {
  ...Template,
  args: {
    label: "Risk Level",
    score: "moderate",
    number: 75,
    border: false,
  },
};

// Different score levels
export const VeryHigh: Story = {
  ...Template,
  args: {
    label: "Critical Risk",
    score: "veryHigh",
    number: 95,
    border: false,
  },
};

export const High: Story = {
  ...Template,
  args: {
    label: "High Risk",
    score: "high",
    number: 85,
    border: false,
  },
};

export const Moderate: Story = {
  ...Template,
  args: {
    label: "Moderate Risk",
    score: "moderate",
    number: 65,
    border: false,
  },
};

export const Low: Story = {
  ...Template,
  args: {
    label: "Low Risk",
    score: "low",
    number: 35,
    border: false,
  },
};

export const VeryLow: Story = {
  ...Template,
  args: {
    label: "Very Low Risk",
    score: "veryLow",
    number: 15,
    border: false,
  },
};

export const Absent: Story = {
  ...Template,
  args: {
    label: "No Data",
    score: "absent",
    number: 0,
    border: false,
  },
};

// With borders
export const WithBorder: Story = {
  ...Template,
  args: {
    label: "Bordered Pill",
    score: "high",
    number: 80,
    border: true,
  },
};

// Without number
export const WithoutNumber: Story = {
  ...Template,
  args: {
    label: "No Number",
    score: "moderate",
    border: false,
  },
};

// With action tip
export const WithActionTip: Story = {
  ...Template,
  args: {
    label: "With Tip",
    score: "high",
    number: 85,
    border: true,
    actionTip: <HoverTip tooltipLabel="Click for details" />,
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
      <PillResults
        label="Very High Risk"
        score="veryHigh"
        number={95}
        border={false}
      />
      <PillResults label="High Risk" score="high" number={85} border={false} />
      <PillResults
        label="Moderate Risk"
        score="moderate"
        number={65}
        border={false}
      />
      <PillResults label="Low Risk" score="low" number={35} border={false} />
      <PillResults
        label="Very Low Risk"
        score="veryLow"
        number={15}
        border={false}
      />
      <PillResults label="No Data" score="absent" number={0} border={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "All available score levels of the PillResults component displayed together.",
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
      <PillResults
        label="Very High Risk"
        score="veryHigh"
        number={95}
        border={true}
      />
      <PillResults label="High Risk" score="high" number={85} border={true} />
      <PillResults
        label="Moderate Risk"
        score="moderate"
        number={65}
        border={true}
      />
      <PillResults label="Low Risk" score="low" number={35} border={true} />
      <PillResults
        label="Very Low Risk"
        score="veryLow"
        number={15}
        border={true}
      />
      <PillResults label="No Data" score="absent" number={0} border={true} />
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
        <PillResults
          label="High Risk"
          score="high"
          number={85}
          border={false}
        />
        <PillResults
          label="Moderate Risk"
          score="moderate"
          number={65}
          border={false}
        />
        <PillResults label="Low Risk" score="low" number={35} border={false} />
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
        <PillResults label="High Risk" score="high" number={85} border={true} />
        <PillResults
          label="Moderate Risk"
          score="moderate"
          number={65}
          border={true}
        />
        <PillResults label="Low Risk" score="low" number={35} border={true} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Comparison between pills with and without borders.",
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
      <PillResults
        label="Font Size 16"
        score="moderate"
        number={65}
        fontSize="16"
        border={false}
      />
      <PillResults
        label="Font Size 20"
        score="moderate"
        number={65}
        fontSize="20"
        border={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "PillResults with different font sizes.",
      },
    },
  },
};

// Interactive example
export const Interactive: Story = {
  ...Template,
  args: {
    label: "Interactive Pill",
    score: "moderate",
    number: 65,
    border: true,
    actionTip: <HoverTip tooltipLabel="This is an interactive example" />,
  },
  parameters: {
    docs: {
      description: {
        story: "An interactive PillResults component with action tip.",
      },
    },
  },
};
