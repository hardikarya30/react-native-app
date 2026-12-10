import React from "react";
import { Pressable, Text, TextInput, View, type ViewStyle, type TextStyle, type TextInputProps } from "react-native";
import { colors, radius, shadows, spacing } from "../constants/theme";

export function Screen({ children }: React.PropsWithChildren) {
  return <View style={{ flex: 1, backgroundColor: colors.background }}>{children}</View>;
}
export function Card({ children, style }: React.PropsWithChildren<{style?: ViewStyle}>) {
  return <View style={[{ backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, ...shadows.card }, style]}>{children}</View>;
}
export function Heading({ children, style }: React.PropsWithChildren<{style?: TextStyle}>) {
  return <Text style={[{ color: colors.text, fontSize: 22, fontWeight: "800", letterSpacing: -0.5 }, style]}>{children}</Text>;
}
export function BodyText({ children, style }: React.PropsWithChildren<{style?: TextStyle}>) {
  return <Text style={[{ color: colors.muted, fontSize: 14, lineHeight: 21 }, style]}>{children}</Text>;
}
export function PrimaryButton({ title, onPress }: {title: string; onPress: () => void}) {
  return <Pressable onPress={onPress} style={({pressed})=>({backgroundColor:colors.accent,paddingVertical:15,paddingHorizontal:20,borderRadius:radius.md,alignItems:"center",opacity:pressed?0.85:1})}><Text style={{color:colors.white,fontWeight:"700",fontSize:15}}>{title}</Text></Pressable>;
}
export function Field(props: TextInputProps) {
  return <TextInput placeholderTextColor={colors.muted} {...props} style={[{backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,borderRadius:radius.md,padding:15,color:colors.text,fontSize:15},props.style]} />;
}
export function SectionTitle({ title, action }: {title:string;action?:string}) {
  return <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:spacing.md}}><Heading style={{fontSize:18}}>{title}</Heading>{action ? <Text style={{color:colors.primary,fontWeight:"700"}}>{action}</Text> : null}</View>;
}
