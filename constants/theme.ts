export const colors = {
  primary: "#3B35AF", primaryDark: "#32288C", accent: "#0610FC",
  background: "#F5F6FC", surface: "#FFFFFF", text: "#17172B",
  muted: "#77788D", border: "#E8E9F2", success: "#1D9B70",
  bubble: "#EEEAFE", white: "#FFFFFF",
};
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 40 };
export const radius = { sm: 10, md: 16, lg: 22, pill: 999 };
import { Platform } from "react-native";
export const shadows = {
  card: Platform.select({
    ios: { shadowColor: "#24205F", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.12, shadowRadius: 24 },
    android: { elevation: 7 },
    default: {},
  }),
  floating: Platform.select({
    ios: { shadowColor: "#24205F", shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.18, shadowRadius: 24 },
    android: { elevation: 10 },
    default: {},
  }),
};
