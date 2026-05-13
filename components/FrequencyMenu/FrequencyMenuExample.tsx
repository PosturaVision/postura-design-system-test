import React, { useState } from "react";
import { FrequencyMenu, FrequencyValue } from "./FrequencyMenu";
import { PillMultiSelect } from "../Pill/PillMultiSelect";

/**
 * Example component showing how to integrate FrequencyMenu with PillMultiSelect
 * The selected frequency updates the label of the PillMultiSelect
 */
export const FrequencyMenuExample: React.FC = () => {
  const [selectedFrequency, setSelectedFrequency] =
    useState<FrequencyValue>("1/1");

  const handleFrequencySelect = (frequency: FrequencyValue) => {
    setSelectedFrequency(frequency);
  };

  // Get the display label for the PillMultiSelect based on selected frequency
  const getPillLabel = () => {
    return selectedFrequency; // Displays the actual frequency value (1/1, 1/2, etc.)
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        padding: "1rem",
      }}
    >
      <h3>Frequency Menu Integration Example</h3>

      {/* FrequencyMenu component */}
      <div>
        <label
          style={{
            display: "block",
            marginBottom: "0.5rem",
            fontWeight: "bold",
          }}
        >
          Frequency Menu:
        </label>
        <FrequencyMenu
          frequency={selectedFrequency}
          onFrequencySelect={handleFrequencySelect}
        />
      </div>

      {/* PillMultiSelect with updated label based on frequency selection */}
      <div>
        <label
          style={{
            display: "block",
            marginBottom: "0.5rem",
            fontWeight: "bold",
          }}
        >
          Pill Multi Select (label updates based on frequency):
        </label>
        <PillMultiSelect
          label={getPillLabel()}
          variant="primary"
          onClick={() =>
            console.log("Pill clicked with frequency:", selectedFrequency)
          }
        />
      </div>

      {/* Display current selection */}
      <div
        style={{
          padding: "1rem",
          backgroundColor: "#f5f5f5",
          borderRadius: "0.5rem",
          fontFamily: "monospace",
        }}
      >
        <strong>Current Selection:</strong> {selectedFrequency}
      </div>
    </div>
  );
};
