import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { MTMCellWithMenu } from "./MTMCellWithMenu";
import { VAScore } from "../VAMenu/VAMenu";

const meta: Meta<typeof MTMCellWithMenu> = {
  title: "Design System/Components/MTMCellWithMenu",
  component: MTMCellWithMenu,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "An MTMCellWithMenu component that combines MTMCell with VAMenu functionality. When clicked, opens a VAMenu dropdown to select a new score. The MTMCell updates its state based on the selection.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    initialScore: {
      control: { type: "select" },
      options: ["veryHigh", "high", "moderate", "veryLow", "low", "absent"],
      description: "Initial score value",
    },
    border: {
      control: { type: "boolean" },
      description: "Whether to show border",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
    style: {
      control: { type: "object" },
      description: "Inline styles",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    border: true,
  },
};

// With different initial scores
export const WithInitialScore: Story = {
  args: {
    initialScore: "moderate",
    border: true,
  },
};

// Interactive example with state management
const InteractiveComponent = () => {
  const [selectedScore, setSelectedScore] = useState<VAScore>("veryLow");

  const handleScoreChange = (score: VAScore) => {
    setSelectedScore(score);
    console.log("Score changed to:", score);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h3>Interactive MTMCell with Menu</h3>
        <p>Click on the pill to open the menu and select a new value</p>
        <p style={{ color: "#6d69f2", fontWeight: "bold" }}>
          Current Score: {selectedScore}
        </p>
      </div>
      <MTMCellWithMenu
        initialScore={selectedScore}
        border={true}
        onScoreChange={handleScoreChange}
      />
    </div>
  );
};

export const Interactive: Story = {
  render: () => <InteractiveComponent />,
};

// Multiple instances
export const MultipleInstances: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <h3>Multiple MTMCellWithMenu instances</h3>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <MTMCellWithMenu initialScore="veryLow" border={true} />
        <MTMCellWithMenu initialScore="moderate" border={true} />
        <MTMCellWithMenu initialScore="high" border={true} />
      </div>
    </div>
  ),
};
