import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Strip } from "./Strip";
import { IconAction } from "../IconAction/IconAction";
import { InfoIcon } from "../../icons/InfoIcon";
import { CloseIcon } from "../../icons/CloseIcon";
import { DeleteIcon } from "../../icons/DeleteIcon";
import EditIcon from "../../../icons/EditIcon";

const meta: Meta<typeof Strip> = {
  title: "Design System/Strip",
  component: Strip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: [
        "heading",
        "input",
        "number",
        "calc",
        "action",
        "button",
        "text",
        "empty",
        "textInput",
      ],
      description: "The visual variant of the strip",
    },
    size: {
      control: { type: "select" },
      options: ["s", "m", "l"],
      description: "The size of the strip",
    },
    label: {
      control: { type: "text" },
      description: "The content to be displayed in the strip",
    },
    onActionClick: {
      action: "action clicked",
      description: "Callback function when action is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    variant: "empty",
    size: "m",
    label: "Default Strip",
  },
};

// Heading variant
export const Heading: Story = {
  args: {
    variant: "heading",
    size: "m",
    label: "Section Heading",
    icon: <InfoIcon />,
  },
};

// Heading without icon
export const HeadingWithoutIcon: Story = {
  args: {
    variant: "heading",
    size: "m",
    label: "Section Heading Without Icon",
  },
};

// Input variant
export const Input: Story = {
  args: {
    variant: "input",
    size: "m",
    label: "Input Field",
  },
};

// Number variant
export const Number: Story = {
  args: {
    variant: "number",
    size: "m",
    label: "123",
  },
};

// Calc variant
export const Calc: Story = {
  args: {
    variant: "calc",
    size: "m",
    label: "Calculation Result",
  },
};

// Action variant
export const Action: Story = {
  args: {
    variant: "action",
    size: "m",
    label: "Action Item",
  },
};

// Button variant
export const Button: Story = {
  args: {
    variant: "button",
    size: "m",
    label: "Button Label",
  },
};

// Text variant
export const Text: Story = {
  args: {
    variant: "text",
    size: "m",
    label: "Text content goes here",
  },
};

// Empty variant
export const Empty: Story = {
  args: {
    variant: "empty",
    size: "m",
  },
};

// Small size
export const Small: Story = {
  args: {
    variant: "heading",
    size: "s",
    label: "Small Strip",
    icon: <InfoIcon />,
  },
};

// Large size
export const Large: Story = {
  args: {
    variant: "heading",
    size: "l",
    label: "Large Strip",
    icon: <InfoIcon />,
  },
};

// With right icon action
export const WithRightIconAction: Story = {
  args: {
    variant: "heading",
    size: "m",
    label: "Strip with Action",
    icon: <InfoIcon />,
    rightIconAction: (
      <IconAction
        icon={<CloseIcon />}
        size="s"
        variant="text"
        label="Close"
        useLabelAsTooltip={true}
      />
    ),
  },
};

// With delete action
export const WithDeleteAction: Story = {
  args: {
    variant: "heading",
    size: "m",
    label: "Item to Delete",
    icon: <InfoIcon />,
    rightIconAction: (
      <IconAction
        icon={<DeleteIcon />}
        size="s"
        variant="negative"
        label="Delete"
        useLabelAsTooltip={true}
      />
    ),
  },
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        width: "100%",
        maxWidth: "600px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <span style={{ fontWeight: "bold", marginBottom: "10px" }}>
          All Variants:
        </span>
        <Strip variant="heading" label="Heading Variant" icon={<InfoIcon />} />
        <Strip variant="input" label="Input Variant" />
        <Strip variant="number" label="123" />
        <Strip variant="calc" label="Calculation Result" />
        <Strip variant="action" label="Action Item" />
        <Strip variant="button" label="Button Label" />
        <Strip variant="text" label="Text content goes here" />
        <Strip variant="empty" />
      </div>
    </div>
  ),
};

// All sizes showcase
export const AllSizes: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        width: "100%",
        maxWidth: "600px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <span style={{ fontWeight: "bold", marginBottom: "10px" }}>
          All Sizes:
        </span>
        <Strip
          variant="heading"
          size="s"
          label="Small Strip"
          icon={<InfoIcon />}
        />
        <Strip
          variant="heading"
          size="m"
          label="Medium Strip"
          icon={<InfoIcon />}
        />
        <Strip
          variant="heading"
          size="l"
          label="Large Strip"
          icon={<InfoIcon />}
        />
      </div>
    </div>
  ),
};

// With different icons
export const WithDifferentIcons: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        width: "100%",
        maxWidth: "600px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <span style={{ fontWeight: "bold", marginBottom: "10px" }}>
          With Different Icons:
        </span>
        <Strip variant="heading" label="Info Strip" icon={<InfoIcon />} />
        <Strip variant="heading" label="Close Strip" icon={<CloseIcon />} />
        <Strip variant="heading" label="Delete Strip" icon={<DeleteIcon />} />
      </div>
    </div>
  ),
};

// Interactive example
const InteractiveComponent = () => {
  const [stripContent, setStripContent] = React.useState("Interactive Strip");
  const [showIcon, setShowIcon] = React.useState(true);
  const [showAction, setShowAction] = React.useState(false);

  const handleActionClick = () => {
    alert("Action clicked!");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        width: "100%",
        maxWidth: "600px",
      }}
    >
      <Strip
        variant="heading"
        label={stripContent}
        icon={showIcon ? <InfoIcon /> : undefined}
        rightIconAction={
          showAction ? (
            <IconAction
              icon={<CloseIcon />}
              size="s"
              variant="text"
              label="Close"
              useLabelAsTooltip={true}
              onClick={handleActionClick}
            />
          ) : undefined
        }
      />
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button
          onClick={() =>
            setStripContent(`Updated at ${new Date().toLocaleTimeString()}`)
          }
        >
          Update Content
        </button>
        <button onClick={() => setShowIcon(!showIcon)}>
          {showIcon ? "Hide" : "Show"} Icon
        </button>
        <button onClick={() => setShowAction(!showAction)}>
          {showAction ? "Hide" : "Show"} Action
        </button>
      </div>
    </div>
  );
};

export const Interactive: Story = {
  render: () => <InteractiveComponent />,
};

// Complex example with multiple strips
export const ComplexExample: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        width: "100%",
        maxWidth: "600px",
      }}
    >
      <span style={{ fontWeight: "bold", marginBottom: "10px" }}>
        Complex Example:
      </span>

      <Strip
        variant="heading"
        label="User Information"
        icon={<InfoIcon />}
        rightIconAction={
          <IconAction
            icon={<EditIcon size="1.171875vw" />}
            size="s"
            variant="text"
            label="Edit"
            useLabelAsTooltip={true}
          />
        }
      />

      <Strip variant="input" label="Name: John Doe" />
      <Strip variant="input" label="Email: john.doe@example.com" />
      <Strip variant="number" label="Age: 30" />
      <Strip variant="calc" label="Total Score: 95.5" />

      <Strip
        variant="action"
        label="Delete Account"
        rightIconAction={
          <IconAction
            icon={<DeleteIcon />}
            size="s"
            variant="negative"
            label="Delete"
            useLabelAsTooltip={true}
          />
        }
      />
    </div>
  ),
};
