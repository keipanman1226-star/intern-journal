// dataviz skillのvalidate_palette.jsで検証済みの分類配色(このアプリのsurfaceに対して再検証済み)
export const CATEGORICAL_LIGHT = [
  "#2a78d6", // blue
  "#1baf7a", // aqua
  "#eda100", // yellow
  "#008300", // green
  "#4a3aa7", // violet
  "#e34948", // red
  "#e87ba4", // magenta
  "#eb6834", // orange
] as const;

export const CATEGORICAL_DARK = [
  "#3987e5",
  "#199e70",
  "#c98500",
  "#008300",
  "#9085e9",
  "#e66767",
  "#d55181",
  "#d95926",
] as const;

export const CHART_TONES = {
  light: {
    surface: "#ffffff",
    grid: "#e9e9e7",
    axis: "#c3c2b7",
    textMuted: "#787774",
    textSecondary: "#52514e",
  },
  dark: {
    surface: "#202020",
    grid: "#2f2f2f",
    axis: "#383835",
    textMuted: "#9b9b9b",
    textSecondary: "#c3c2b7",
  },
} as const;

export function getCategoricalPalette(isDark: boolean): readonly string[] {
  return isDark ? CATEGORICAL_DARK : CATEGORICAL_LIGHT;
}

export function getChartTones(isDark: boolean) {
  return isDark ? CHART_TONES.dark : CHART_TONES.light;
}
