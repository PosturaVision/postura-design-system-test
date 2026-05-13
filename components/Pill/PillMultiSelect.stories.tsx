import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { PillMultiSelect } from "./PillMultiSelect";
import { CrossIcon } from "../../icons/CrossIcon";
import { DownArrowIcon } from "../../icons/DownArrowIcon";

const meta: Meta<typeof PillMultiSelect> = {
  title: "Design System/Components/PillMultiSelect",
  component: PillMultiSelect,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A multi-select pill component with animated arrow rotation for dropdown/accordion behavior. The arrow smoothly rotates 180 degrees when toggled.",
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
      description: "The current state of the pill (affects arrow rotation)",
    },
    label: {
      control: { type: "text" },
      description: "The text label displayed in the pill",
    },
    crossIcon: {
      control: { type: "boolean" },
      description: "Whether to show a cross icon on the left side",
    },
    icon: {
      control: { type: "object" },
      description: "Custom icon to display in the pill",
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
  render: (args) => <PillMultiSelect {...args} />,
};

// Default story
export const Default: Story = {
  ...Template,
  args: {
    label: "Select Options",
    variant: "primary",
  },
};

// Primary variant stories
export const Primary: Story = {
  ...Template,
  args: {
    label: "Primary MultiSelect",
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
    label: "Secondary MultiSelect",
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
    label: "negative MultiSelect",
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
    label: "Disabled MultiSelect",
    variant: "primary",
    disabled: true,
  },
};

// With cross icon
export const WithCrossIcon: Story = {
  ...Template,
  args: {
    label: "Remove Item",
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
    icon: <CrossIcon size="1.40625vw" />,
  },
};

// Label only (no icons except arrow)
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
    label: "Click to toggle!",
    variant: "primary",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This pill is interactive and will respond to clicks. The arrow will animate when toggled. Check the Actions panel to see the click events.",
      },
    },
  },
};

// Arrow animation showcase
const ArrowAnimationComponent = () => {
  const [isToggled, setIsToggled] = React.useState(false);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <PillMultiSelect
        label="Click to see arrow animation"
        variant="primary"
        state={isToggled ? "toggled" : "default"}
        onClick={() => setIsToggled(!isToggled)}
      />
      <p style={{ fontSize: "0.875rem", color: "#666" }}>
        Current state:{" "}
        {isToggled ? "Toggled (arrow up)" : "Default (arrow down)"}
      </p>
    </div>
  );
};

export const ArrowAnimation: Story = {
  render: () => <ArrowAnimationComponent />,
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the smooth arrow rotation animation when the pill is toggled. The arrow rotates 180 degrees with a 0.2s ease-in-out transition.",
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
      <PillMultiSelect label="Primary" variant="primary" />
      <PillMultiSelect label="Secondary" variant="secondary" />
      <PillMultiSelect label="negative" variant="negative" />
      <PillMultiSelect label="Disabled" variant="primary" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "All available variants of the PillMultiSelect component displayed together.",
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
      <PillMultiSelect label="Default" variant="primary" state="default" />
      <PillMultiSelect label="Hover" variant="primary" state="hover" />
      <PillMultiSelect label="Toggled" variant="primary" state="toggled" />
      <PillMultiSelect
        label="Toggled Hover"
        variant="primary"
        state="toggledHover"
      />
      <PillMultiSelect label="Focused" variant="primary" state="focused" />
      <PillMultiSelect label="Disabled" variant="primary" state="disabled" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "All available states of the PillMultiSelect component displayed together. Note the arrow rotation in the 'Toggled' state.",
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
      <PillMultiSelect label="With Cross" variant="primary" crossIcon />
      <PillMultiSelect
        label="With Custom Icon"
        variant="secondary"
        icon={<CrossIcon size="1.40625vw" />}
      />
      <PillMultiSelect label="Label Only" variant="primary" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Different icon configurations available for the PillMultiSelect component. All variants include the animated down arrow.",
      },
    },
  },
};

// Multi-select simulation
const MultiSelectSimulationComponent = () => {
  const [selectedItems, setSelectedItems] = React.useState<string[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);

  const options = ["Option 1", "Option 2", "Option 3", "Option 4"];

  const handleToggle = (option: string) => {
    setSelectedItems((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "center",
      }}
    >
      <PillMultiSelect
        label={`${selectedItems.length} selected`}
        variant="primary"
        state={isOpen ? "toggled" : "default"}
        onClick={() => setIsOpen(!isOpen)}
      />

      {isOpen && (
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "0.5rem",
            padding: "1rem",
            backgroundColor: "#f9f9f9",
            minWidth: "200px",
          }}
        >
          {options.map((option) => (
            <div key={option} style={{ marginBottom: "0.5rem" }}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={selectedItems.includes(option)}
                  onChange={() => handleToggle(option)}
                />
                {option}
              </label>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const MultiSelectSimulation: Story = {
  render: () => <MultiSelectSimulationComponent />,
  parameters: {
    docs: {
      description: {
        story:
          "A simulation of how the PillMultiSelect component might be used in a real multi-select dropdown scenario. The arrow animates when the dropdown opens/closes.",
      },
    },
  },
};
