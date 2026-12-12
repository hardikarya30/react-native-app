import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

type FeatureCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  symbol: string;
};

export function FeatureCard({ eyebrow, title, description, symbol }: FeatureCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.symbolBox}><Text style={styles.symbol}>{symbol}</Text></View>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 22, padding: 18, marginBottom: 13 },
  topRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  symbolBox: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.accentSurface, alignItems: "center", justifyContent: "center", marginRight: 10 },
  symbol: { color: colors.primaryLight, fontSize: 19, fontWeight: "700" },
  eyebrow: { color: colors.primaryLight, fontSize: 9, fontWeight: "800", letterSpacing: 1.3 },
  title: { color: colors.text, fontSize: 17, fontWeight: "800", marginBottom: 7 },
  description: { color: colors.muted, fontSize: 13, lineHeight: 20 },
});
