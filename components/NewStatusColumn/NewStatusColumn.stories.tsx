import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { NewStatusColumn } from "./NewStatusColumn";

const meta: Meta<typeof NewStatusColumn> = {
  title: "Components/NewStatusColumn",
  component: NewStatusColumn,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    status: {
      control: { type: "select" },
      options: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      description: "Status value that determines the appearance",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Status1: Story = {
  args: {
    status: "VIDEO_MISSING",
  },
};

export const Status2: Story = {
  args: {
    status: "LOADING",
  },
};

export const Status3: Story = {
  args: {
    status: "QUEUE",
  },
};

export const Status4: Story = {
  args: {
    status: "PROCESSING",
  },
};

export const Status5: Story = {
  args: {
    status: "REVIEWED",
  },
};

export const Status6: Story = {
  args: {
    status: "COMPILED",
  },
};

export const Status7: Story = {
  args: {
    status: "COMPLETED",
  },
};

export const Status8: Story = {
  args: {
    status: "ERROR",
  },
};

export const Status9: Story = {
  args: {
    status: "AUTOMATIC_INVALID",
  },
};

export const AllStatuses: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <NewStatusColumn status={"VIDEO_MISSING"} />
      <NewStatusColumn status={"LOADING"} />
      <NewStatusColumn status={"QUEUE"} />
      <NewStatusColumn status={"PROCESSING"} />
      <NewStatusColumn status={"REVIEWED"} />
      <NewStatusColumn status={"COMPILED"} />
      <NewStatusColumn status={"COMPLETED"} />
      <NewStatusColumn status={"ERROR"} />
      <NewStatusColumn status={"AUTOMATIC_INVALID"} />
    </div>
  ),
};

