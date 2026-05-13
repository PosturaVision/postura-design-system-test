import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { VAMenu, VAScore } from "./VAMenu";

const meta: Meta<typeof VAMenu> = {
  title: "Design System/Components/VAMenu",
  component: VAMenu,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "An interactive VAMenu component that displays a dropdown menu for Value Analysis (VA) selection. Click on the PillsData to open the menu and select different MTM scores with their corresponding labels and descriptions for Methods-Time Measurement analysis.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
    style: {
      control: { type: "object" },
      description: "Inline styles",
    },
    selectedScore: {
      control: { type: "select" },
      options: ["veryHigh", "high", "moderate", "veryLow", "low", "absent"],
      description: "Currently selected score",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text when no score is selected",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {},
};

// With pre-selected value
export const WithSelectedValue: Story = {
  args: {
    selectedScore: "moderate",
  },
};

// With custom styling
export const WithCustomStyling: Story = {
  args: {
    style: {
      border: "2px solid #6d69f2",
      backgroundColor: "#f6f5ff",
    },
  },
};

// With custom placeholder
export const WithCustomPlaceholder: Story = {
  args: {
    placeholder: "Choose your value type",
  },
};

// Interactive example with state management
const InteractiveComponent = () => {
  const [selectedScore, setSelectedScore] = useState<VAScore | undefined>();

  const handleScoreChange = (score: VAScore) => {
    setSelectedScore(score);
    console.log("Selected score:", score);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h3>Interactive Value Analysis Menu</h3>
        <p>Click on the pill to open the menu and select a value</p>
        {selectedScore && (
          <p style={{ color: "#6d69f2", fontWeight: "bold" }}>
            Selected: {selectedScore}
          </p>
        )}
      </div>
      <VAMenu
        selectedScore={selectedScore}
        onScoreChange={handleScoreChange}
        placeholder="Select a value type"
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
      <h3>Multiple VAMenu instances</h3>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <VAMenu placeholder="Menu 1" />
        <VAMenu selectedScore="high" />
        <VAMenu selectedScore="veryLow" />
      </div>
    </div>
  ),
};
