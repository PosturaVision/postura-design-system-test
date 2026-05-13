import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { UploadCard } from "./UploadCard";

const meta: Meta<typeof UploadCard> = {
  title: "Design System/UploadCard",
  component: UploadCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    layout: {
      control: { type: "select" },
      options: ["stack", "inline"],
      description: "The layout of the upload card",
    },
    label: {
      control: { type: "text" },
      description: "The label text for the upload card",
    },
    required: {
      control: { type: "boolean" },
      description: "Whether the upload is required",
    },
    cardState: {
      control: { type: "select" },
      options: [
        "default",
        "triggered",
        "active",
        "video",
        "error",
        "hover",
        "disabled",
        "uploading",
        "uploaded",
      ],
      description: "The current state of the upload card",
    },
    uploadProgress: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "The upload progress percentage",
    },
    isUploadError: {
      control: { type: "boolean" },
      description: "Whether there was an upload error",
    },
    onDrop: {
      action: "dropped",
      description: "Callback function when files are dropped",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    label: "Upload Video",
    layout: "stack",
  },
};

// Inline layout
export const Inline: Story = {
  args: {
    label: "Upload Video",
    layout: "inline",
  },
};

// Required upload
export const Required: Story = {
  args: {
    label: "Upload Video",
    required: true,
  },
};

// Default state
export const DefaultState: Story = {
  args: {
    label: "Upload Video",
    cardState: "default",
  },
};

// Hover state
export const HoverState: Story = {
  args: {
    label: "Upload Video",
    cardState: "hover",
  },
};

// Active state (drag over)
export const ActiveState: Story = {
  args: {
    label: "Upload Video",
    cardState: "active",
  },
};

// Video state (file selected)
export const VideoState: Story = {
  args: {
    label: "Upload Video",
    cardState: "video",
  },
};

// Error state
export const ErrorState: Story = {
  args: {
    label: "Upload Video",
    cardState: "error",
  },
};

// Disabled state
export const DisabledState: Story = {
  args: {
    label: "Upload Video",
    cardState: "disabled",
  },
};

// Uploading state
export const UploadingState: Story = {
  args: {
    label: "Upload Video",
    cardState: "uploading",
    uploadProgress: 45,
  },
};

// Uploaded state
export const UploadedState: Story = {
  args: {
    label: "Upload Video",
    cardState: "uploaded",
    uploadProgress: 100,
  },
};

// Upload error
export const UploadError: Story = {
  args: {
    label: "Upload Video",
    cardState: "error",
    isUploadError: true,
  },
};

// All states showcase
export const AllStates: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>Default</span>
          <UploadCard label="Upload Video" cardState="default" />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>Hover</span>
          <UploadCard label="Upload Video" cardState="hover" />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>Active</span>
          <UploadCard label="Upload Video" cardState="active" />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>Video</span>
          <UploadCard label="Upload Video" cardState="video" />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>Error</span>
          <UploadCard label="Upload Video" cardState="error" />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>Disabled</span>
          <UploadCard label="Upload Video" cardState="disabled" />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>Uploading</span>
          <UploadCard
            label="Upload Video"
            cardState="uploading"
            uploadProgress={60}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>Uploaded</span>
          <UploadCard
            label="Upload Video"
            cardState="uploaded"
            uploadProgress={100}
          />
        </div>
      </div>
    </div>
  ),
};

// Layout comparison
export const LayoutComparison: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Stack Layout</span>
        <UploadCard label="Upload Video" layout="stack" />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span>Inline Layout</span>
        <UploadCard label="Upload Video" layout="inline" />
      </div>
    </div>
  ),
};

// Progress examples
export const ProgressExamples: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>25%</span>
          <UploadCard
            label="Upload Video"
            cardState="uploading"
            uploadProgress={25}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>50%</span>
          <UploadCard
            label="Upload Video"
            cardState="uploading"
            uploadProgress={50}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>75%</span>
          <UploadCard
            label="Upload Video"
            cardState="uploading"
            uploadProgress={75}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span>100%</span>
          <UploadCard
            label="Upload Video"
            cardState="uploaded"
            uploadProgress={100}
          />
        </div>
      </div>
    </div>
  ),
};

// Interactive example
const InteractiveComponent = () => {
  const [cardState, setCardState] = React.useState<
    "default" | "uploading" | "uploaded" | "error"
  >("default");
  const [progress, setProgress] = React.useState(0);

  const handleDrop = (files: File[]) => {
    if (files.length > 0) {
      setCardState("uploading");
      setProgress(0);

      // Simulate upload progress
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setCardState("uploaded");
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  };

  const handleReset = () => {
    setCardState("default");
    setProgress(0);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
      }}
    >
      <UploadCard
        label="Interactive Upload"
        cardState={cardState}
        uploadProgress={progress}
        onDrop={handleDrop}
      />
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={handleReset}>Reset</button>
        <button onClick={() => setCardState("error")}>Simulate Error</button>
      </div>
      <p>Current state: {cardState}</p>
      {cardState === "uploading" && <p>Progress: {progress}%</p>}
    </div>
  );
};

export const Interactive: Story = {
  render: () => <InteractiveComponent />,
};