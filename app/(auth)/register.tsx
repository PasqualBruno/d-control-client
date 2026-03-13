import { useTheme } from "@/src/hooks/useTheme";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const register = () => {
  const { colors, typography } = useTheme();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.surface.page }]}
    >
      <View style={styles.bottomText}>
        <Text>Já tem uma conta ?</Text>
        <Pressable
          onPress={() => {
            router.push("/(auth)/login");
          }}
        >
          <Text style={[{ color: colors.text.action }]}>Entrar</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },

  bottomText: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    marginTop: "auto",
    gap: 4,
  },
});
