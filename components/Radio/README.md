# Radio Component

A custom radio button component with SVG icons for different states (unselected, selected, hover).

## Features

- Custom SVG icons for each state
- Hover effects with visual feedback
- Disabled state support
- Accessibility features (ARIA attributes, keyboard navigation)
- Flexible sizing
- Optional labels
- Radio group management

## Usage

### Basic Radio Button

```tsx
import { Radio } from "@ds/components/Radio/Radio";

function MyComponent() {
  const [checked, setChecked] = useState(false);

  return (
    <Radio
      checked={checked}
      onChange={setChecked}
      label="My radio option"
      size="36"
    />
  );
}
```

### Radio Group

```tsx
import { RadioGroup } from "@ds/components/Radio/RadioGroup";

function MyComponent() {
  const [value, setValue] = useState("option1");

  const options = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3", disabled: true },
  ];

  return (
    <RadioGroup
      name="my-group"
      value={value}
      onChange={setValue}
      options={options}
      direction="vertical"
      size="36"
    />
  );
}
```

### Without Labels

```tsx
<Radio
  checked={isSelected}
  onChange={setIsSelected}
  showLabel={false}
  size="36"
/>
```

## Props

### Radio Props

| Prop        | Type                                         | Default | Description                                     |
| ----------- | -------------------------------------------- | ------- | ----------------------------------------------- |
| `checked`   | `boolean`                                    | `false` | Whether the radio button is selected            |
| `disabled`  | `boolean`                                    | `false` | Whether the radio button is disabled            |
| `value`     | `string`                                     | -       | The value of the radio button                   |
| `name`      | `string`                                     | -       | The name attribute for the radio button group   |
| `onChange`  | `(checked: boolean, value?: string) => void` | -       | Callback fired when the radio button is clicked |
| `className` | `string`                                     | -       | Additional CSS class                            |
| `style`     | `React.CSSProperties`                        | -       | Inline styles                                   |
| `size`      | `string`                                     | `"36"`  | Size of the radio button icon                   |
| `label`     | `string`                                     | -       | Label text for the radio button                 |
| `showLabel` | `boolean`                                    | `true`  | Whether to show the label                       |

### RadioGroup Props

| Prop        | Type                                                        | Default      | Description                                   |
| ----------- | ----------------------------------------------------------- | ------------ | --------------------------------------------- |
| `name`      | `string`                                                    | -            | The name attribute for the radio button group |
| `value`     | `string`                                                    | -            | The currently selected value                  |
| `onChange`  | `(value: string) => void`                                   | -            | Callback fired when the selection changes     |
| `options`   | `Array<{value: string, label: string, disabled?: boolean}>` | -            | Array of radio button options                 |
| `disabled`  | `boolean`                                                   | `false`      | Whether the radio group is disabled           |
| `direction` | `"vertical" \| "horizontal"`                                | `"vertical"` | Layout direction                              |
| `className` | `string`                                                    | -            | Additional CSS class                          |
| `style`     | `React.CSSProperties`                                       | -            | Inline styles                                 |
| `size`      | `string`                                                    | `"36"`       | Size of the radio button icons                |

## Icon States

### Unselected State

- White circle with dark border (#2D2C59)
- 36x36px default size

### Selected State

- Purple circle (#6D69F2) with white inner circle
- Drop shadow effect
- 68x68px default size

### Hover State

- White circle with purple border (#6D69F2)
- 36x36px default size

## Accessibility

- Proper ARIA attributes (`role="radio"`, `aria-checked`, `aria-disabled`)
- Keyboard navigation support
- Focus indicators
- High contrast mode support
- Screen reader friendly

## Styling

The component uses CSS modules for styling and supports:

- Custom CSS classes
- Inline styles
- CSS custom properties for theming
- Responsive design
- Reduced motion support

## Example Component

See `RadioExample.tsx` for a complete example showing all features and use cases.
