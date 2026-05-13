import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { GenericCard } from "./GenericCard";
import { Strip } from "@ds/components/Strip/Strip";
import { IconToggle } from "@ds/components/Toggle/IconToggle";
import { CheckIcon } from "@ds/icons/CheckIcon";
import { IconAction } from "@ds/components/IconAction/IconAction";
import { CloseIcon } from "@ds/icons/CloseIcon";

const meta: Meta<typeof GenericCard> = {
  title: "Design System/Components/GenericCard",
  component: GenericCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
A versatile card component that can be used to display various types of content with different styling options.

## Features
- **4 Variants**: default, main, negative, positive
- **Border Options**: with border or without border (shadow)
- **3 Radius Sizes**: small, medium, large
- **Flexible Content**: supports heading, graphic box, icon toggle, content, and main button
- **Responsive**: adapts to different screen sizes

## Usage
\`\`\`tsx
import { GenericCard } from '@ds/components/GenericCard/GenericCard';
import { Strip } from '@ds/components/Strip/Strip';

<GenericCard 
  variant="main" 
  border={true}
  radius="medium"
  heading="Card Title"
  content={<Strip variant="text" label="Card content" />}
  buttonLabel="Action"
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "main", "negative", "positive"],
      description: "The visual variant of the card",
    },
    border: {
      control: { type: "boolean" },
      description: "Whether to show border or use shadow",
    },
    radius: {
      control: { type: "select" },
      options: ["small", "medium", "large"],
      description: "The border radius of the card",
    },
    width: {
      control: { type: "text" },
      description: "The width of the card",
    },
    heading: {
      control: { type: "text" },
      description: "The heading text of the card",
    },
    graphicBox: {
      control: { type: "boolean" },
      description: "Whether to show the graphic box",
    },
    topHeading: {
      control: { type: "boolean" },
      description: "Whether to show heading at the top",
    },
    buttonLabel: {
      control: { type: "text" },
      description: "The label for the main button",
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Base story with all controls
export const Default: Story = {
  args: {
    variant: "default",
    border: true,
    radius: "medium",
    width: "300px",
    heading: "Card Title",
    content: (
      <div>
        <Strip variant="text" label="This is the card content" />
        <Strip variant="text" label="You can add multiple strips here" />
      </div>
    ),
    buttonLabel: "Action",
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
      <GenericCard
        variant="default"
        border={true}
        width="250px"
        heading="Default Variant"
        content={
          <div>
            <Strip variant="text" label="Default styling with border" />
          </div>
        }
        buttonLabel="Action"
      />
      <GenericCard
        variant="main"
        border={true}
        width="250px"
        heading="Main Variant"
        content={
          <div>
            <Strip variant="text" label="Main styling with light background" />
          </div>
        }
        buttonLabel="Action"
      />
      <GenericCard
        variant="negative"
        border={true}
        width="250px"
        heading="Negative Variant"
        content={
          <div>
            <Strip variant="text" label="Negative styling with red theme" />
          </div>
        }
        buttonLabel="Action"
      />
      <GenericCard
        variant="positive"
        border={true}
        width="250px"
        heading="Positive Variant"
        content={
          <div>
            <Strip variant="text" label="Positive styling with green theme" />
          </div>
        }
        buttonLabel="Action"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "All available variants of the GenericCard component with borders.",
      },
    },
  },
};

// Border vs No Border comparison
export const BorderComparison: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <GenericCard
        variant="main"
        border={true}
        width="250px"
        heading="With Border"
        content={
          <div>
            <Strip variant="text" label="Card with border styling" />
          </div>
        }
        buttonLabel="Action"
      />
      <GenericCard
        variant="main"
        border={false}
        width="250px"
        heading="Without Border"
        content={
          <div>
            <Strip variant="text" label="Card with shadow styling" />
          </div>
        }
        buttonLabel="Action"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comparison between cards with border and without border (using shadow).",
      },
    },
  },
};

// All radius sizes
export const AllRadiusSizes: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <GenericCard
        variant="default"
        border={true}
        radius="small"
        width="200px"
        heading="Small Radius"
        content={
          <div>
            <Strip variant="text" label="Small border radius" />
          </div>
        }
        buttonLabel="Action"
      />
      <GenericCard
        variant="default"
        border={true}
        radius="medium"
        width="200px"
        heading="Medium Radius"
        content={
          <div>
            <Strip variant="text" label="Medium border radius" />
          </div>
        }
        buttonLabel="Action"
      />
      <GenericCard
        variant="default"
        border={true}
        radius="large"
        width="200px"
        heading="Large Radius"
        content={
          <div>
            <Strip variant="text" label="Large border radius" />
          </div>
        }
        buttonLabel="Action"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "All available border radius sizes for the GenericCard component.",
      },
    },
  },
};

// With icon toggle
export const WithIconToggle: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <GenericCard
        variant="default"
        border={true}
        width="300px"
        heading="Card with Toggle"
        iconToggle={<IconToggle icon={<CheckIcon />} variant="primary" />}
        content={
          <div>
            <Strip variant="text" label="This card has an icon toggle" />
            <Strip variant="text" label="Positioned in top-right corner" />
          </div>
        }
        buttonLabel="Action"
      />
      <GenericCard
        variant="main"
        border={false}
        width="300px"
        heading="Card with Action"
        iconToggle={
          <IconAction
            icon={<CloseIcon />}
            variant="negative"
            size="s"
            ghost={true}
            label="Close"
            useLabelAsTooltip={true}
          />
        }
        content={
          <div>
            <Strip variant="text" label="This card has a close action" />
            <Strip variant="text" label="Using IconAction component" />
          </div>
        }
        buttonLabel="Action"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Cards with icon toggles positioned in the top-right corner.",
      },
    },
  },
};

// With graphic box
export const WithGraphicBox: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <GenericCard
        variant="main"
        border={true}
        width="300px"
        heading="Card with Graphic"
        graphicBox={true}
        content={
          <div>
            <Strip variant="text" label="This card has a graphic box" />
            <Strip variant="text" label="Shows an image placeholder" />
          </div>
        }
        buttonLabel="Action"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Card with graphic box showing an image placeholder.",
      },
    },
  },
};

// With top heading
export const WithTopHeading: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <GenericCard
        variant="main"
        border={true}
        width="300px"
        heading="Top Heading Card"
        topHeading={true}
        content={
          <div>
            <Strip variant="text" label="This card has top heading" />
            <Strip variant="text" label="Heading is positioned at the top" />
          </div>
        }
        buttonLabel="Action"
      />
      <GenericCard
        variant="negative"
        border={true}
        width="300px"
        heading="Regular Heading Card"
        topHeading={false}
        content={
          <div>
            <Strip variant="text" label="This card has regular heading" />
            <Strip variant="text" label="Heading is positioned normally" />
          </div>
        }
        buttonLabel="Action"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comparison between cards with top heading and regular heading positioning.",
      },
    },
  },
};

// Complex example
export const ComplexExample: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <GenericCard
        variant="positive"
        border={false}
        radius="large"
        width="350px"
        heading="Complex Card Example"
        topHeading={true}
        iconToggle={
          <IconAction
            icon={<CloseIcon />}
            variant="text"
            size="s"
            ghost={true}
            label="Close"
            useLabelAsTooltip={true}
          />
        }
        content={
          <div>
            <Strip variant="heading" label="Section 1" />
            <Strip
              variant="text"
              label="This is a complex card with multiple features"
            />
            <Strip
              variant="text"
              label="It includes top heading, icon toggle, and rich content"
            />
            <Strip variant="heading" label="Section 2" />
            <Strip
              variant="text"
              label="You can organize content in sections"
            />
            <Strip
              variant="text"
              label="Perfect for detailed information display"
            />
          </div>
        }
        buttonLabel="Primary Action"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "A complex example showing all features of the GenericCard component combined.",
      },
    },
  },
};

// No border variants
export const NoBorderVariants: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        justifyContent: "center",
        background: "#f5f5f5",
        padding: "2rem",
      }}
    >
      <GenericCard
        variant="default"
        border={false}
        width="250px"
        heading="Default No Border"
        content={
          <div>
            <Strip variant="text" label="Default variant without border" />
          </div>
        }
        buttonLabel="Action"
      />
      <GenericCard
        variant="main"
        border={false}
        width="250px"
        heading="Main No Border"
        content={
          <div>
            <Strip variant="text" label="Main variant without border" />
          </div>
        }
        buttonLabel="Action"
      />
      <GenericCard
        variant="negative"
        border={false}
        width="250px"
        heading="Negative No Border"
        content={
          <div>
            <Strip variant="text" label="Negative variant without border" />
          </div>
        }
        buttonLabel="Action"
      />
      <GenericCard
        variant="positive"
        border={false}
        width="250px"
        heading="Positive No Border"
        content={
          <div>
            <Strip variant="text" label="Positive variant without border" />
          </div>
        }
        buttonLabel="Action"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "All variants without borders, using shadow styling instead.",
      },
    },
  },
};

// Playground for testing
export const Playground: Story = {
  args: {
    variant: "default",
    border: true,
    radius: "medium",
    width: "300px",
    heading: "Playground Card",
    topHeading: false,
    graphicBox: false,
    content: (
      <div>
        <Strip
          variant="text"
          label="Use the controls to test different combinations"
        />
        <Strip
          variant="text"
          label="Try changing variant, border, and radius"
        />
      </div>
    ),
    buttonLabel: "Action",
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
