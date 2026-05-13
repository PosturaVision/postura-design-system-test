# FrequencyMenu Component

A dropdown menu component for selecting frequency values with radio button selection and custom input. Similar to the VAMenu component but with enhanced functionality.

## Features

- Radio button selection between "Ogni ciclo" (1/1) and "Ogni n cicli" (1/n)
- Custom number input for n value
- Integration with PillMultiSelect for visual representation
- Click outside to close functionality
- Controlled and uncontrolled modes
- Legacy prop support for backward compatibility
- Confirm button to apply changes

## Usage

### Basic Usage

```tsx
import { FrequencyMenu } from "@ds/components/FrequencyMenu/FrequencyMenu";

function MyComponent() {
  const [frequency, setFrequency] = useState<FrequencyValue | null>(null);

  return (
    <FrequencyMenu
      frequency={frequency}
      onFrequencySelect={setFrequency}
      placeholder="Seleziona la frequenza"
    />
  );
}
```

### Integration with PillMultiSelect

```tsx
import {
  FrequencyMenu,
  FrequencyValue,
} from "@ds/components/FrequencyMenu/FrequencyMenu";
import { PillMultiSelect } from "@ds/components/Pill/PillMultiSelect";

function IntegratedComponent() {
  const [selectedFrequency, setSelectedFrequency] =
    useState<FrequencyValue | null>(null);

  const getPillLabel = () => {
    if (!selectedFrequency) return "Seleziona frequenza";

    switch (selectedFrequency) {
      case "1/1":
        return "Ogni volta";
      case "1/2":
        return "Una volta su due";
      case "1/3":
        return "Una volta su tre";
      case "1/4":
        return "Una volta su quattro";
      default:
        return "Seleziona frequenza";
    }
  };

  return (
    <div>
      <FrequencyMenu
        frequency={selectedFrequency}
        onFrequencySelect={setSelectedFrequency}
      />
      <PillMultiSelect label={getPillLabel()} variant="primary" />
    </div>
  );
}
```

## Props

| Prop                | Type                                  | Default                    | Description                                |
| ------------------- | ------------------------------------- | -------------------------- | ------------------------------------------ |
| `frequency`         | `FrequencyValue \| null`              | `null`                     | Controlled value                           |
| `onFrequencySelect` | `(frequency: FrequencyValue) => void` | -                          | Callback when frequency is selected        |
| `selectedFrequency` | `FrequencyValue`                      | -                          | Legacy prop for backward compatibility     |
| `onFrequencyChange` | `(frequency: FrequencyValue) => void` | -                          | Legacy callback for backward compatibility |
| `placeholder`       | `string`                              | `"Seleziona la frequenza"` | Placeholder text when no value is selected |
| `className`         | `string`                              | -                          | Additional CSS class                       |
| `style`             | `React.CSSProperties`                 | -                          | Inline styles                              |

## Frequency Values

- `"1/1"` - Ogni ciclo (selected via radio button)
- `"1/n"` - Ogni n cicli (where n is a custom number entered by user)
- Examples: `"1/2"`, `"1/3"`, `"1/5"`, `"1/10"`, etc.

## Behavior

1. **Radio Button Selection**: User selects between "Ogni ciclo" or "Ogni n cicli"
2. **Custom Input**: When "Ogni n cicli" is selected, user can enter a number in the text input
3. **Validation**: Only valid positive numbers are accepted for the n value
4. **Confirmation**: Changes are applied only when the "Conferma" button is clicked
5. **Display**: The PillMultiSelect shows the selected frequency value (e.g., "1/1", "1/5")

## Example Component

See `FrequencyMenuExample.tsx` for a complete example showing integration with PillMultiSelect.
