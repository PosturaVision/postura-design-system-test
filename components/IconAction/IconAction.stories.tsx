import React from "react";
import { IconAction } from "./IconAction";
import type { Meta, StoryObj } from "@storybook/react";
import { DangerIcon as PlaceholderIcon } from "../../icons/DangerIcon";
import type { IconProps } from "../../types/IconProps";

const meta: Meta<typeof IconAction> = {
  title: "Design System/IconAction",
  component: IconAction,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "negative",
        "positive",
        "warning",
        "text",
      ],
    },
    size: {
      control: "select",
      options: ["xs", "s", "m"],
    },
    ghost: { control: "boolean" },
    disabled: { control: "boolean" },
    label: { control: "text" },
    state: {
      control: "select",
      options: ["default", "hover", "focused", "disabled"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof IconAction>;

const DefaultIcon: React.FC<IconProps> = (props) => (
  <PlaceholderIcon {...props} />
);

// ==============================
// VARIANTI BASE
// ==============================
export const Primary: Story = {
  args: {
    variant: "primary",
    size: "m",
    label: "Primary",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const Secondary: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "secondary",
    size: "m",
    label: "Secondary",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const negative: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "negative",
    size: "m",
    label: "negative",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const positive: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "positive",
    size: "m",
    label: "positive",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const warning: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "warning",
    size: "m",
    label: "warning",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const Text: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "text",
    size: "m",
    label: "Text",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

// ==============================
// VARIANTI GHOST
// ==============================
export const PrimaryGhost: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "primary",
    ghost: true,
    size: "m",
    label: "Primary Ghost",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const SecondaryGhost: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "secondary",
    ghost: true,
    size: "m",
    label: "Secondary Ghost",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const negativeGhost: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "negative",
    ghost: true,
    size: "m",
    label: "negative Ghost",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const SuccessGhost: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "positive",
    ghost: true,
    size: "m",
    label: "positive Ghost",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const warningGhost: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "warning",
    ghost: true,
    size: "m",
    label: "warning Ghost",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const TextGhost: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "text",
    ghost: true,
    size: "m",
    label: "Text Ghost",
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

// ==============================
// VARIANTI DISABLED
// ==============================
export const PrimaryDisabled: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "primary",
    size: "m",
    label: "Primary Disabled",
    disabled: true,
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const SecondaryDisabled: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "secondary",
    size: "m",
    label: "Secondary Disabled",
    disabled: true,
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const negativeDisabled: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "negative",
    size: "m",
    label: "negative Disabled",
    disabled: true,
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const SuccessDisabled: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "positive",
    size: "m",
    label: "positive Disabled",
    disabled: true,
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const warningDisabled: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "warning",
    size: "m",
    label: "warning Disabled",
    disabled: true,
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};

export const TextDisabled: Story = {
  args: {
    icon: <DefaultIcon />,
    variant: "text",
    size: "m",
    label: "Text Disabled",
    disabled: true,
  },
  render: (args) => <IconAction {...args} icon={<DefaultIcon />} />,
};
