import React from "react";
import { GenericCard } from "./GenericCard";
import { Strip } from "@ds/components/Strip/Strip";
import { IconToggle } from "@ds/components/Toggle/IconToggle";
import { CheckIcon } from "@ds/icons/CheckIcon";

// Example of usage of the updated GenericCard component
export const GenericCardExample: React.FC = () => {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {/* Default variant with border */}
      <GenericCard
        radius="medium"
        width="300px"
        heading="Default Card"
        variant="default"
        border={true}
        content={
          <div>
            <Strip variant="text" label="This is a default card with border" />
            <Strip variant="text" label="It uses the default styling" />
          </div>
        }
        buttonLabel="Action"
      />

      {/* Main variant with border */}
      <GenericCard
        radius="medium"
        width="300px"
        heading="Main Card"
        variant="main"
        border={true}
        content={
          <div>
            <Strip variant="text" label="This is a main card with border" />
            <Strip variant="text" label="It has a light background" />
          </div>
        }
        buttonLabel="Action"
      />

      {/* Negative variant with border */}
      <GenericCard
        radius="medium"
        width="300px"
        heading="Negative Card"
        variant="negative"
        border={true}
        content={
          <div>
            <Strip variant="text" label="This is a negative card with border" />
            <Strip variant="text" label="It has red styling" />
          </div>
        }
        buttonLabel="Action"
      />

      {/* Positive variant with border */}
      <GenericCard
        radius="medium"
        width="300px"
        heading="Positive Card"
        variant="positive"
        border={true}
        content={
          <div>
            <Strip variant="text" label="This is a positive card with border" />
            <Strip variant="text" label="It has green styling" />
          </div>
        }
        buttonLabel="Action"
      />

      {/* Default variant without border */}
      <GenericCard
        radius="medium"
        width="300px"
        heading="No Border Card"
        variant="default"
        border={false}
        content={
          <div>
            <Strip variant="text" label="This card has no border" />
            <Strip variant="text" label="It uses shadow instead" />
          </div>
        }
        buttonLabel="Action"
      />

      {/* Main variant without border */}
      <GenericCard
        radius="medium"
        width="300px"
        heading="Main No Border"
        variant="main"
        border={false}
        content={
          <div>
            <Strip variant="text" label="Main variant without border" />
            <Strip variant="text" label="Uses brand shadow" />
          </div>
        }
        buttonLabel="Action"
      />

      {/* Card with icon toggle */}
      <GenericCard
        radius="medium"
        width="300px"
        heading="Card with Toggle"
        variant="default"
        border={true}
        iconToggle={<IconToggle icon={<CheckIcon />} variant="primary" />}
        content={
          <div>
            <Strip variant="text" label="This card has an icon toggle" />
            <Strip variant="text" label="Positioned in top-right corner" />
          </div>
        }
        buttonLabel="Action"
      />

      {/* Card with top heading */}
      <GenericCard
        radius="medium"
        width="300px"
        heading="Top Heading Card"
        variant="main"
        border={true}
        topHeading={true}
        content={
          <div>
            <Strip variant="text" label="This card has top heading" />
            <Strip variant="text" label="Heading is positioned at the top" />
          </div>
        }
        buttonLabel="Action"
      />
    </div>
  );
};
