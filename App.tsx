import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

type Tab = "Home" | "Explore" | "Profile";

const palette = {
  background: "#090B18",
  surface: "#14182B",
  surfaceRaised: "#1B2040",
  primary: "#756BFF",
  primaryLight: "#B7B2FF",
  text: "#F7F7FF",
  muted: "#A5A9C5",
  border: "#292F50",
};

function FeatureCard({
  eyebrow,
  title,
  description,
  symbol,
}: {
  eyebrow: string;
  title: string;
  description: string;
  symbol: string;
}) {
  return (
    <View style={styles.featureCard}>
      <View style={styles.featureTopRow}>
        <View style={styles.symbolBox}>
          <Text style={styles.symbol}>{symbol}</Text>
        </View>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
      </View>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </View>
  );
}

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>("Home");
  const { width } = useWindowDimensions();
  const compact = width < 390;

  const pageCopy: Record<Tab, { title: string; subtitle: string }> = {
    Home: {
      title: "Your space.\nYour way.",
      subtitle: "A fresh start for your next big idea.",
    },
    Explore: {
      title: "Explore what’s\npossible.",
      subtitle: "Your app can grow one feature at a time.",
    },
    Profile: {
      title: "Your profile.",
      subtitle: "Your personal space and app preferences.",
    },
  };

  const copy = pageCopy[activeTab];

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right", "bottom"]}>
      <StatusBar style="light" />
      <View style={[styles.container, compact && styles.containerCompact]}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>CUSTOM APP</Text>
            <Text style={styles.headerCaption}>EXPO • iOS</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>HA</Text>
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            <View style={styles.pill}>
              <View style={styles.pillDot} />
              <Text style={styles.pillText}>MADE FOR IPHONE</Text>
            </View>
            <Text style={styles.heroTitle}>{copy.title}</Text>
            <Text style={styles.heroSubtitle}>{copy.subtitle}</Text>
            <View style={styles.heroAccent}>
              <View style={styles.accentOrbLarge} />
              <View style={styles.accentOrbSmall} />
              <Text style={styles.heroMark}>✦</Text>
            </View>
          </View>

          {activeTab === "Home" && (
            <>
              <View style={styles.sectionHeading}>
                <Text style={styles.sectionTitle}>Your app foundation</Text>
                <Text style={styles.sectionMeta}>01 / 03</Text>
              </View>
              <FeatureCard
                eyebrow="RESPONSIVE DESIGN"
                title="iPhone 15 + 15 Pro"
                description="Flexible layouts that adapt to both devices, including safe areas around the Dynamic Island and home indicator."
                symbol="▣"
              />
              <FeatureCard
                eyebrow="BUILT WITH EXPO"
                title="Ready to develop"
                description="A TypeScript-powered React Native starter with a simple project structure and Expo commands."
                symbol="⌘"
              />
              <View style={styles.nextStepCard}>
                <Text style={styles.nextStepLabel}>NEXT STEP</Text>
                <Text style={styles.nextStepTitle}>Make it yours.</Text>
                <Text style={styles.nextStepBody}>
                  We can now add your chosen screens, navigation, sign-in and custom features.
                </Text>
              </View>
            </>
          )}

          {activeTab === "Explore" && (
            <>
              <Text style={styles.sectionTitle}>Build your experience</Text>
              <FeatureCard eyebrow="SCREEN 01" title="Home dashboard" description="A welcoming starting point for your app." symbol="⌂" />
              <FeatureCard eyebrow="SCREEN 02" title="Authentication" description="Add secure sign-up, sign-in and sign-out flows." symbol="◎" />
              <FeatureCard eyebrow="SCREEN 03" title="Your features" description="Create the tools and experiences that make your app unique." symbol="✦" />
            </>
          )}

          {activeTab === "Profile" && (
            <View style={styles.profileCard}>
              <View style={styles.profileAvatar}><Text style={styles.profileAvatarText}>HA</Text></View>
              <Text style={styles.profileName}>Your profile</Text>
              <Text style={styles.profileHint}>Profile details and settings can be added here.</Text>
              <View style={styles.profileDivider} />
              <Text style={styles.profileRow}>App platform        iOS</Text>
              <Text style={styles.profileRow}>Framework           Expo + React Native</Text>
              <Text style={styles.profileRow}>Devices              iPhone 15 / 15 Pro</Text>
            </View>
          )}
        </ScrollView>

        <View style={styles.tabBar}>
          {(["Home", "Explore", "Profile"] as Tab[]).map((tab) => {
            const selected = activeTab === tab;
            const icon = tab === "Home" ? "⌂" : tab === "Explore" ? "✧" : "○";
            return (
              <Pressable
                key={tab}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                onPress={() => setActiveTab(tab)}
                style={styles.tabButton}
              >
                <Text style={[styles.tabIcon, selected && styles.tabSelected]}>{icon}</Text>
                <Text style={[styles.tabLabel, selected && styles.tabSelected]}>{tab}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: palette.background },
  container: { flex: 1, width: "100%", maxWidth: 520, alignSelf: "center", paddingHorizontal: 22 },
  containerCompact: { paddingHorizontal: 18 },
  header: { height: 62, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brand: { color: palette.text, fontSize: 13, fontWeight: "800", letterSpacing: 2 },
  headerCaption: { color: palette.muted, fontSize: 10, marginTop: 4, letterSpacing: 1.4 },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: palette.surfaceRaised, borderWidth: 1, borderColor: palette.border, alignItems: "center", justifyContent: "center" },
  avatarText: { color: palette.primaryLight, fontSize: 12, fontWeight: "800" },
  scroll: { flex: 1 },
  scrollContent: { paddingTop: 20, paddingBottom: 26 },
  hero: { minHeight: 252, borderRadius: 28, padding: 23, backgroundColor: palette.surfaceRaised, overflow: "hidden", justifyContent: "center", marginBottom: 28 },
  pill: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", backgroundColor: "#292653", borderRadius: 20, paddingHorizontal: 11, paddingVertical: 7, marginBottom: 18 },
  pillDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#8F86FF", marginRight: 7 },
  pillText: { color: palette.primaryLight, fontSize: 9, fontWeight: "800", letterSpacing: 1.2 },
  heroTitle: { color: palette.text, fontSize: 37, lineHeight: 42, fontWeight: "800", letterSpacing: -1.2, maxWidth: "78%" },
  heroSubtitle: { color: palette.muted, fontSize: 14, lineHeight: 21, marginTop: 12, maxWidth: "78%" },
  heroAccent: { position: "absolute", width: 150, height: 150, right: -34, bottom: -20, alignItems: "center", justifyContent: "center" },
  accentOrbLarge: { position: "absolute", width: 124, height: 124, borderRadius: 62, backgroundColor: "#5149B8", opacity: 0.55 },
  accentOrbSmall: { position: "absolute", width: 78, height: 78, borderRadius: 39, backgroundColor: palette.primary, opacity: 0.8 },
  heroMark: { color: "#FFFFFF", fontSize: 36 },
  sectionHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  sectionTitle: { color: palette.text, fontSize: 19, fontWeight: "800", letterSpacing: -0.4, marginBottom: 14 },
  sectionMeta: { color: palette.muted, fontSize: 11, fontWeight: "700" },
  featureCard: { backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.border, borderRadius: 22, padding: 18, marginBottom: 13 },
  featureTopRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  symbolBox: { width: 36, height: 36, borderRadius: 12, backgroundColor: "#292653", alignItems: "center", justifyContent: "center", marginRight: 10 },
  symbol: { color: palette.primaryLight, fontSize: 19, fontWeight: "700" },
  eyebrow: { color: palette.primaryLight, fontSize: 9, fontWeight: "800", letterSpacing: 1.3 },
  featureTitle: { color: palette.text, fontSize: 17, fontWeight: "800", marginBottom: 7 },
  featureDescription: { color: palette.muted, fontSize: 13, lineHeight: 20 },
  nextStepCard: { padding: 20, borderRadius: 22, backgroundColor: "#292653", marginTop: 8 },
  nextStepLabel: { color: palette.primaryLight, fontSize: 9, fontWeight: "800", letterSpacing: 1.5 },
  nextStepTitle: { color: palette.text, fontSize: 20, fontWeight: "800", marginTop: 9 },
  nextStepBody: { color: "#C3C1E7", fontSize: 13, lineHeight: 20, marginTop: 7 },
  profileCard: { backgroundColor: palette.surface, borderRadius: 24, borderColor: palette.border, borderWidth: 1, padding: 22, alignItems: "center" },
  profileAvatar: { width: 76, height: 76, borderRadius: 38, backgroundColor: palette.surfaceRaised, alignItems: "center", justifyContent: "center", marginBottom: 14 },
  profileAvatarText: { color: palette.primaryLight, fontSize: 22, fontWeight: "800" },
  profileName: { color: palette.text, fontSize: 21, fontWeight: "800" },
  profileHint: { color: palette.muted, textAlign: "center", fontSize: 13, lineHeight: 20, marginTop: 8 },
  profileDivider: { height: 1, backgroundColor: palette.border, width: "100%", marginVertical: 20 },
  profileRow: { color: palette.muted, fontSize: 13, width: "100%", paddingVertical: 8 },
  tabBar: { flexDirection: "row", justifyContent: "space-around", alignItems: "center", borderTopWidth: 1, borderTopColor: palette.border, paddingTop: 11, paddingBottom: 8 },
  tabButton: { alignItems: "center", justifyContent: "center", minWidth: 70, minHeight: 44 },
  tabIcon: { color: palette.muted, fontSize: 20, marginBottom: 2 },
  tabLabel: { color: palette.muted, fontSize: 10, fontWeight: "700" },
  tabSelected: { color: palette.primaryLight },
});
