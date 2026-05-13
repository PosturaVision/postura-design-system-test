import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CodeMenu } from "./CodeMenu";
import { CodeType } from "./codesData";

const meta: Meta<typeof CodeMenu> = {
  title: "Design System/Components/CodeMenu",
  component: CodeMenu,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "An interactive CodeMenu component that displays a dropdown menu for code selection. Click on the pill to open the menu and select different codes (AA, AB, AC) with their corresponding descriptions for task categorization.",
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
    code: {
      control: { type: "select" },
      options: [
        "AA",
        "AB",
        "AC",
        "AD",
        "AE",
        "AF",
        "AG",
        "AH",
        "AJ",
        "AK",
        "AL",
        "AM",
        "AN",
        "PA",
        "PB",
        "PC",
        "HA",
        "HB",
        "HC",
        "BA",
        "BB",
        "ZA",
        "ZB",
        "ZC",
        "ZD",
        "KA",
        "KB",
        "KC",
        "VA",
      ],
      description: "Currently selected code",
    },
    selectedCode: {
      control: { type: "select" },
      options: [
        "AA",
        "AB",
        "AC",
        "AD",
        "AE",
        "AF",
        "AG",
        "AH",
        "AJ",
        "AK",
        "AL",
        "AM",
        "AN",
        "PA",
        "PB",
        "PC",
        "HA",
        "HB",
        "HC",
        "BA",
        "BB",
        "ZA",
        "ZB",
        "ZC",
        "ZD",
        "KA",
        "KB",
        "KC",
        "VA",
      ],
      description: "Legacy prop for selected code",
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
    code: "AB",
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

// Interactive example with state management
const InteractiveComponent = () => {
  const [selectedCode, setSelectedCode] = useState<CodeType>("AA");

  const handleCodeChange = (code: CodeType) => {
    setSelectedCode(code);
    console.log("Selected code:", code);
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
        <h3>Interactive Code Menu</h3>
        <p>Click on the pill to open the menu and select a code</p>
        <p style={{ color: "#6d69f2", fontWeight: "bold" }}>
          Selected: {selectedCode}
        </p>
      </div>
      <CodeMenu code={selectedCode} onCodeSelect={handleCodeChange} />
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
      <h3>Multiple CodeMenu instances</h3>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <CodeMenu />
        <CodeMenu code="AB" />
        <CodeMenu code="AC" />
      </div>
    </div>
  ),
};

// Legacy prop support
export const WithLegacyProps: Story = {
  args: {
    selectedCode: "AC",
    onCodeChange: (code: CodeType) => console.log("Legacy callback:", code),
  },
};
