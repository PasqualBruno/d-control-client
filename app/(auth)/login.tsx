import { useAuth } from "@/src/hooks/useAuth";
import React from "react";
import { Pressable, Text, View } from "react-native";

export default function Login() {
  const { signIn } = useAuth();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Tela de Login</Text>
      <Pressable onPress={() => signIn()}>
        <Text>Entrar</Text>
      </Pressable>
    </View>
  );
}
