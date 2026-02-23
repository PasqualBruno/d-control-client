import { useAuth } from "@/src/hooks/useAuth";
import { useTheme } from "@/src/hooks/useTheme";

import React from "react";
import { Pressable, Text, View } from "react-native";

const perfil = () => {
  const { colors } = useTheme();
  const { signOut } = useAuth();

  return (
    <View>
      <Text>perfil</Text>

      <Pressable
        style={{ backgroundColor: colors.icon.action }}
        onPress={() => signOut()}
      >
        <Text>Logout</Text>
      </Pressable>
    </View>
  );
};

export default perfil;
