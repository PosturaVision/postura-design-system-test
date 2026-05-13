export type CodeType =
  | "AA"
  | "AB"
  | "AC"
  | "AD"
  | "AE"
  | "AF"
  | "AG"
  | "AH"
  | "AJ"
  | "AK"
  | "AL"
  | "AM"
  | "AN"
  | "PA"
  | "PB"
  | "PC"
  | "HA"
  | "HB"
  | "HC"
  | "BA"
  | "BB"
  | "ZA"
  | "ZB"
  | "ZC"
  | "ZD"
  | "KA"
  | "KB"
  | "KC"
  | "VA"
  | "PT";

export interface CodeMenuOption {
  code: CodeType;
  label: string;
  description: string;
}

export const menuOptions: CodeMenuOption[] = [
  // GET AND PLACE
  {
    code: "AA",
    label: "Get and place - ≤ 1 kg easy - approx.",
    description: "AA",
  },
  {
    code: "AB",
    label: "Get and place - ≤ 1 kg easy - loose",
    description: "AB",
  },
  {
    code: "AC",
    label: "Get and place - ≤ 1 kg easy - tight",
    description: "AC",
  },
  {
    code: "AD",
    label: "Get and place - ≤ 1 kg difficult - approx.",
    description: "AD",
  },
  {
    code: "AE",
    label: "Get and place - ≤ 1 kg difficult - loose",
    description: "AE",
  },
  {
    code: "AF",
    label: "Get and place - ≤ 1 kg difficult - tight",
    description: "AF",
  },
  {
    code: "AG",
    label: "Get and place - ≤ 1 kg handful - approx.",
    description: "AG",
  },
  {
    code: "AH",
    label: "Get and place - >1 kg to ≤ 8 kg - approx.",
    description: "AH",
  },
  {
    code: "AJ",
    label: "Get and place - >1 kg to ≤ 8 kg - loose",
    description: "AJ",
  },
  {
    code: "AK",
    label: "Get and place - >1 kg to ≤ 8 kg - tight",
    description: "AK",
  },
  {
    code: "AL",
    label: "Get and place - >8 kg to ≤ 22 kg - approx.",
    description: "AL",
  },
  {
    code: "AM",
    label: "Get and place - >8 kg to ≤ 22 kg - loose",
    description: "AM",
  },
  {
    code: "AN",
    label: "Get and place - >8 kg to ≤ 22 kg - tight",
    description: "AN",
  },

  // PLACE
  {
    code: "PA",
    label: "Place - approx.",
    description: "PA",
  },
  {
    code: "PB",
    label: "Place - loose",
    description: "PB",
  },
  {
    code: "PC",
    label: "Place - tight",
    description: "PC",
  },

  // HANDLE TOOL
  {
    code: "HA",
    label: "Handle Tool - approx.",
    description: "HA",
  },
  {
    code: "HB",
    label: "Handle Tool - loose",
    description: "HB",
  },
  {
    code: "HC",
    label: "Handle Tool - tight",
    description: "HC",
  },

  // OPERATE
  {
    code: "BA",
    label: "Operate - single motion",
    description: "BA",
  },
  {
    code: "BB",
    label: "Operate - compound motion",
    description: "BB",
  },

  // MOTION CYCLES
  {
    code: "ZA",
    label: "Motion cycle - one motion",
    description: "ZA",
  },
  {
    code: "ZB",
    label: "Motion cycle - motion sequence",
    description: "ZB",
  },
  {
    code: "ZC",
    label: "Motion cycle - re-position and one motion",
    description: "ZC",
  },
  {
    code: "ZD",
    label: "Motion cycle - tighten or loosen",
    description: "ZD",
  },

  // BODY MOTIONS
  {
    code: "KA",
    label: "Body motion - walk / m",
    description: "KA",
  },
  {
    code: "KB",
    label: "Body motion - bend, stoop, kneel",
    description: "KB",
  },
  {
    code: "KC",
    label: "Body motion - sit and stand",
    description: "KC",
  },

  // VISUAL CONTROL
  {
    code: "VA",
    label: "Visual control",
    description: "VA",
  },
  // PROCESS TIME
  {
    code: "PT",
    label: "Process time - seconds",
    description: "PT",
  },
];

export const ITEMS_PER_PAGE = 6;
