import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

export function ProfileScreen() {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}><Text style={styles.avatarText}>HA</Text></View>
      <Text style={styles.name}>Your profile</Text>
      <Text style={styles.hint}>Your personal space and app preferences.</Text>
      <View style={styles.divider} />
      <View style={styles.row}><Text style={styles.label}>Platform</Text><Text style={styles.value}>iOS</Text></View>
      <View style={styles.row}><Text style={styles.label}>Framework</Text><Text style={styles.value}>Expo + React Native</Text></View>
      <View style={styles.row}><Text style={styles.label}>Devices</Text><Text style={styles.value}>iPhone 15 / 15 Pro</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 24, borderColor: colors.border, borderWidth: 1, padding: 22, alignItems: "center", marginTop: 28 },
  avatar: { width: 76, height: 76, borderRadius: 38, backgroundColor: colors.surfaceRaised, alignItems: "center", justifyContent: "center", marginBottom: 14 },
  avatarText: { color: colors.primaryLight, fontSize: 22, fontWeight: "800" },
  name: { color: colors.text, fontSize: 21, fontWeight: "800" },
  hint: { color: colors.muted, textAlign: "center", fontSize: 13, lineHeight: 20, marginTop: 8 },
  divider: { height: 1, backgroundColor: colors.border, width: "100%", marginVertical: 20 },
  row: { width: "100%", flexDirection: "row", justifyContent: "space-between", paddingVertical: 10 },
  label: { color: colors.muted, fontSize: 13 },
  value: { color: colors.text, fontSize: 13, fontWeight: "600" },
});
