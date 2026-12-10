import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { HomeScreen } from "./src/screens/HomeScreen";
import { ExploreScreen } from "./src/screens/ExploreScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { colors } from "./src/theme/colors";
import { AppTab, appTabs } from "./src/types/navigation";

function AppContent() {
  const [activeTab, setActiveTab] = useState<AppTab>("Home");
  const { width } = useWindowDimensions();
  const compact = width < 390;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right", "bottom"]}>
      <StatusBar style="light" />
      <View style={[styles.container, compact && styles.containerCompact]}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>CUSTOM APP</Text>
            <Text style={styles.caption}>EXPO • iOS</Text>
          </View>
          <View style={styles.avatar}><Text style={styles.avatarText}>HA</Text></View>
        </View>
        <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {activeTab === "Home" ? <HomeScreen /> : activeTab === "Explore" ? <ExploreScreen /> : <ProfileScreen />}
        </ScrollView>
        <View style={styles.tabBar} accessibilityRole="tablist">
          {appTabs.map((tab) => {
            const selected = activeTab === tab;
            const icon = tab === "Home" ? "⌂" : tab === "Explore" ? "✧" : "○";
            return (
              <Pressable key={tab} accessibilityRole="tab" accessibilityLabel={tab} accessibilityState={{ selected }} onPress={() => setActiveTab(tab)} style={styles.tabButton}>
                <Text style={[styles.tabIcon, selected && styles.selected]}>{icon}</Text>
                <Text style={[styles.tabLabel, selected && styles.selected]}>{tab}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return <SafeAreaProvider><AppContent /></SafeAreaProvider>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, width: "100%", maxWidth: 520, alignSelf: "center", paddingHorizontal: 22 },
  containerCompact: { paddingHorizontal: 18 },
  header: { height: 62, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brand: { color: colors.text, fontSize: 13, fontWeight: "800", letterSpacing: 2 },
  caption: { color: colors.muted, fontSize: 10, marginTop: 4, letterSpacing: 1.4 },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.surfaceRaised, borderWidth: 1, borderColor: colors.border, alignItems: "center", justifyContent: "center" },
  avatarText: { color: colors.primaryLight, fontSize: 12, fontWeight: "800" },
  content: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 16 },
  tabBar: { flexDirection: "row", justifyContent: "space-around", alignItems: "center", borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 11, paddingBottom: 8 },
  tabButton: { alignItems: "center", justifyContent: "center", minWidth: 70, minHeight: 44 },
  tabIcon: { color: colors.muted, fontSize: 20, marginBottom: 2 },
  tabLabel: { color: colors.muted, fontSize: 10, fontWeight: "700" },
  selected: { color: colors.primaryLight },
});
