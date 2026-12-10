import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { FeatureCard } from "../components/FeatureCard";
import { colors } from "../theme/colors";

export function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <View style={styles.pill}><View style={styles.dot} /><Text style={styles.pillText}>MADE FOR IPHONE</Text></View>
        <Text style={styles.heroTitle}>Your space.{"\n"}Your way.</Text>
        <Text style={styles.heroSubtitle}>A fresh start for your next big idea.</Text>
        <View style={styles.orbLarge} /><View style={styles.orbSmall} /><Text style={styles.heroMark}>✦</Text>
      </View>
      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Your app foundation</Text>
        <Text style={styles.sectionMeta}>01 / 03</Text>
      </View>
      <FeatureCard eyebrow="RESPONSIVE DESIGN" title="iPhone 15 + 15 Pro" description="Flexible layouts adapt to both devices, with safe areas around the Dynamic Island and home indicator." symbol="▣" />
      <FeatureCard eyebrow="BUILT WITH EXPO" title="Ready to develop" description="A TypeScript-powered React Native starter with reusable components and Expo commands." symbol="⌘" />
      <View style={styles.nextCard}>
        <Text style={styles.nextLabel}>NEXT STEP</Text>
        <Text style={styles.nextTitle}>Make it yours.</Text>
        <Text style={styles.nextBody}>Add your chosen screens, navigation, sign-in and custom features as your app grows.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 20, paddingBottom: 26 },
  hero: { minHeight: 252, borderRadius: 28, padding: 23, backgroundColor: colors.surfaceRaised, overflow: "hidden", justifyContent: "center", marginBottom: 28 },
  pill: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", backgroundColor: colors.accentSurface, borderRadius: 20, paddingHorizontal: 11, paddingVertical: 7, marginBottom: 18 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#8F86FF", marginRight: 7 },
  pillText: { color: colors.primaryLight, fontSize: 9, fontWeight: "800", letterSpacing: 1.2 },
  heroTitle: { color: colors.text, fontSize: 37, lineHeight: 42, fontWeight: "800", letterSpacing: -1.2, maxWidth: "78%" },
  heroSubtitle: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 12, maxWidth: "78%" },
  orbLarge: { position: "absolute", width: 124, height: 124, borderRadius: 62, backgroundColor: "#5149B8", opacity: 0.55, right: -21, bottom: -7 },
  orbSmall: { position: "absolute", width: 78, height: 78, borderRadius: 39, backgroundColor: colors.primary, opacity: 0.8, right: 2, bottom: 16 },
  heroMark: { position: "absolute", right: 27, bottom: 35, color: "#FFFFFF", fontSize: 36 },
  sectionHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  sectionTitle: { color: colors.text, fontSize: 19, fontWeight: "800", letterSpacing: -0.4 },
  sectionMeta: { color: colors.muted, fontSize: 11, fontWeight: "700" },
  nextCard: { padding: 20, borderRadius: 22, backgroundColor: colors.accentSurface, marginTop: 8 },
  nextLabel: { color: colors.primaryLight, fontSize: 9, fontWeight: "800", letterSpacing: 1.5 },
  nextTitle: { color: colors.text, fontSize: 20, fontWeight: "800", marginTop: 9 },
  nextBody: { color: colors.accentText, fontSize: 13, lineHeight: 20, marginTop: 7 },
});
