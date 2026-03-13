import Ionicons from "@expo/vector-icons/Ionicons";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { z } from "zod";

import CustomInput from "@/src/components/UI/CustomInput/CustomInput";
import { useAuth } from "@/src/hooks/useAuth";
import { useTheme } from "@/src/hooks/useTheme";
import { SafeAreaView } from "react-native-safe-area-context";

const loginSchema = z.object({
  email: z.string().email("Digite um email válido"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
});

type LoginFormDetails = z.infer<typeof loginSchema>;

export default function Login() {
  const { signIn } = useAuth();
  const { colors, typography } = useTheme();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormDetails>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onLoginPress = (data: LoginFormDetails) => {
    signIn();
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.surface.page }]}
    >
      <View>
        <Image width={100} height={100} src="" />
        <View style={styles.header}>
          <View style={styles.mainTitleContainer}>
            <Text
              style={[
                styles.title,
                {
                  color: colors.text.headings,
                  fontSize: typography.fontSize.h4,
                },
              ]}
            >
              Bem-vindo
            </Text>
            <Text
              style={[
                styles.title,
                { color: colors.text.action, fontSize: typography.fontSize.h4 },
              ]}
            >
              de volta
            </Text>
          </View>
          <Text
            style={[
              {
                color: colors.text.placeholder,
                fontSize: typography.fontSize.bodyMd,
              },
            ]}
          >
            Vamos continuar nossa jornada
          </Text>
        </View>

        <View style={styles.inputsContaienr}>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                label="Email"
                placeholder="exemplo@email.com"
                icon={
                  <Ionicons
                    name="mail-outline"
                    size={20}
                    color={colors.icon.default}
                  />
                }
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.email?.message}
                touched={!!errors.email}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                label="Senha"
                placeholder="Sua senha secreta"
                icon={
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color={colors.icon.default}
                  />
                }
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.password?.message}
                touched={!!errors.password}
                secureTextEntry
              />
            )}
          />
        </View>

        <Pressable
          style={[styles.button, { backgroundColor: colors.surface.action }]}
          onPress={handleSubmit(onLoginPress)}
        >
          <Text style={[styles.buttonText, { color: colors.text.onAction }]}>
            Entrar
          </Text>
        </Pressable>
      </View>
      <View style={styles.bottomContainer}>
        <Text style={styles.bottomText}>Não possui uma conta ?</Text>
        <Pressable onPress={() => router.push("/register")}>
          <Text style={[styles.bottomText, { color: colors.text.action }]}>
            Cadastre-se
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  inputsContaienr: {
    display: "flex",
    gap: 8,
  },

  header: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    marginBottom: 32,
  },

  mainTitleContainer: {
    display: "flex",
    flexDirection: "row",
    columnGap: 8,
  },
  title: {
    fontWeight: "bold",
    textAlign: "center",
  },
  button: {
    height: 52,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  bottomContainer: {
    marginTop: "auto",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    columnGap: 4,
  },

  bottomText: {
    textAlign: "center",
  },
});
