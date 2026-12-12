import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { FeatureCard } from "../components/FeatureCard";
import { colors } from "../theme/colors";

export function ExploreScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.heading}>Explore what's{"\n"}possible.</Text>
      <Text style={styles.subtitle}>Build your experience one feature at a time.</Text>
      <FeatureCard eyebrow="SCREEN 01" title="Home dashboard" description="A welcoming starting point for your app." symbol="⌂" />
      <FeatureCard eyebrow="SCREEN 02" title="Authentication" description="Add sign-up, sign-in and sign-out flows when you're ready." symbol="◎" />
      <FeatureCard eyebrow="SCREEN 03" title="Your features" description="Create the tools and experiences that make your app unique." symbol="✦" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 28, paddingBottom: 26 },
  heading: { color: colors.text, fontSize: 34, lineHeight: 40, fontWeight: "800", letterSpacing: -1, marginBottom: 10 },
  subtitle: { color: colors.muted, fontSize: 14, lineHeight: 21, marginBottom: 25 },
});
