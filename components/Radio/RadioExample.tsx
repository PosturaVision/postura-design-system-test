import React, { useState } from "react";
import { Radio } from "./Radio";
import { RadioGroup } from "./RadioGroup";

/**
 * Example component demonstrating the Radio and RadioGroup components
 */
export const RadioExample: React.FC = () => {
  const [singleValue, setSingleValue] = useState(false);
  const [groupValue, setGroupValue] = useState("option1");
  const [sizeValue, setSizeValue] = useState("small");

  const radioOptions = [
    { value: "option1", label: "Opzione 1" },
    { value: "option2", label: "Opzione 2" },
    { value: "option3", label: "Opzione 3", disabled: true },
    { value: "option4", label: "Opzione 4" },
  ];

  const sizeOptions = [
    { value: "small", label: "Small (24px)" },
    { value: "medium", label: "Medium (36px)" },
    { value: "large", label: "Large (48px)" },
  ];

  return (
    <div
      style={{
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
      }}
    >
      <h2>Radio Component Examples</h2>

      {/* Single Radio Button */}
      <div>
        <h3>Single Radio Button</h3>
        <Radio
          checked={singleValue}
          onChange={setSingleValue}
          label="Single radio button"
          size="36"
        />
        <p style={{ marginTop: "0.5rem", color: "#666" }}>
          Current state: {singleValue ? "Selected" : "Unselected"}
        </p>
      </div>

      {/* Radio Group - Vertical */}
      <div>
        <h3>Radio Group (Vertical)</h3>
        <RadioGroup
          name="vertical-group"
          value={groupValue}
          onChange={setGroupValue}
          options={radioOptions}
          direction="vertical"
          size="36"
        />
        <p style={{ marginTop: "0.5rem", color: "#666" }}>
          Selected value: {groupValue}
        </p>
      </div>

      {/* Radio Group - Horizontal */}
      <div>
        <h3>Radio Group (Horizontal)</h3>
        <RadioGroup
          name="horizontal-group"
          value={sizeValue}
          onChange={setSizeValue}
          options={sizeOptions}
          direction="horizontal"
          size="36"
        />
        <p style={{ marginTop: "0.5rem", color: "#666" }}>
          Selected size: {sizeValue}
        </p>
      </div>

      {/* Different Sizes */}
      <div>
        <h3>Different Sizes</h3>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Radio checked={true} label="Small (24px)" size="24" />
          <Radio checked={true} label="Medium (36px)" size="36" />
          <Radio checked={true} label="Large (48px)" size="48" />
        </div>
      </div>

      {/* Disabled States */}
      <div>
        <h3>Disabled States</h3>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Radio
            checked={false}
            disabled={true}
            label="Disabled unselected"
            size="36"
          />
          <Radio
            checked={true}
            disabled={true}
            label="Disabled selected"
            size="36"
          />
        </div>
      </div>

      {/* Without Labels */}
      <div>
        <h3>Without Labels</h3>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Radio checked={false} showLabel={false} size="36" />
          <Radio checked={true} showLabel={false} size="36" />
          <Radio checked={false} disabled={true} showLabel={false} size="36" />
        </div>
      </div>
    </div>
  );
};
