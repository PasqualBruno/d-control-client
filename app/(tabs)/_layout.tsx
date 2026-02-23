import { Tabs } from "expo-router";
import React from "react";
import { useTheme } from "../../src/hooks/useTheme";

export default function TabsLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface.page,
          borderTopColor: colors.border.default,
        },
        tabBarActiveTintColor: colors.icon.action,
        tabBarInactiveTintColor: colors.icon.default,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
        }}
      />
      <Tabs.Screen
        name="financeiro"
        options={{
          title: "Financeiro",
        }}
      />
      <Tabs.Screen
        name="turnos"
        options={{
          title: "Turnos",
        }}
      />
      <Tabs.Screen
        name="reparos"
        options={{
          title: "Reparos",
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
        }}
      />
    </Tabs>
  );
}
