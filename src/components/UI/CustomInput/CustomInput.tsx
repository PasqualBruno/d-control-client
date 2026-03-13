import { useTheme } from "@/src/hooks/useTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

type CustomInputProps = TextInputProps & {
  label: string;
  icon?: React.ReactNode;
  error: string;
  touched: boolean;
  onAsyncValidate?: (value: string) => Promise<boolean>;
};

const CustomInput = ({
  icon,
  label,
  error,
  touched,
  onAsyncValidate,
  value,
  ...props
}: CustomInputProps) => {
  const { colors, typography } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [asyncStatus, setAsyncStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );

  const hasError = !!error && touched;

  const styles = useMemo(
    () => createStyles(colors, typography, isFocused, hasError),
    [colors, typography, isFocused, hasError],
  );

  const handleBlur = async (e: any) => {
    setIsFocused(false);

    if (props.onBlur) {
      props.onBlur(e);
    }

    if (onAsyncValidate && value) {
      setIsValidating(true);
      setAsyncStatus("idle");
      try {
        const isValid = await onAsyncValidate(value as string);
        setAsyncStatus(isValid ? "success" : "error");
      } catch {
        setAsyncStatus("error");
      } finally {
        setIsValidating(false);
      }
    } else if (!value) {
      setAsyncStatus("idle");
    }
  };

  const handleChangeText = (text: string) => {
    setAsyncStatus("idle");
    if (props.onChangeText) {
      props.onChangeText(text);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputWrapper}>
        {icon && <View style={styles.iconContainer}>{icon}</View>}

        <TextInput
          style={styles.input}
          placeholderTextColor={colors.text.placeholder}
          onFocus={() => setIsFocused(true)}
          onBlur={handleBlur}
          onChangeText={handleChangeText}
          value={value}
          {...props}
        />

        {isValidating && (
          <ActivityIndicator size="small" color={colors.icon.action} />
        )}

        {!isValidating && asyncStatus === "success" && (
          <Ionicons name="checkmark-circle" size={20} color="#10B981" />
        )}

        {!isValidating && asyncStatus === "error" && (
          <Ionicons name="close-circle" size={20} color={colors.text.error} />
        )}
      </View>

      <Text style={styles.errorText}>{error ? error : " "}</Text>
    </View>
  );
};

const createStyles = (
  colors: any,
  typography: any,
  isFocused: boolean,
  hasError: boolean,
) =>
  StyleSheet.create({
    container: {
      width: "100%",
    },
    label: {
      fontSize: typography.fontSize.bodySm,
      color: colors.text.labels,
      marginBottom: 8,
      fontWeight: "600",
    },
    inputWrapper: {
      flexDirection: "row",
      alignItems: "center",
      height: 52,
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 12,
      backgroundColor: colors.surface.input,
      borderColor: hasError
        ? colors.text.error
        : isFocused
          ? colors.icon.action
          : colors.border.default,
    },
    iconContainer: {
      marginRight: 10,
      justifyContent: "center",
      alignItems: "center",
    },
    input: {
      flex: 1,
      height: "100%",
      color: colors.text.body,
      fontSize: typography.fontSize.body,
    },
    errorText: {
      color: colors.text.error,
      fontSize: 12,
      marginTop: 4,
      minHeight: 16,
      opacity: hasError ? 1 : 0,
    },
  });

export default CustomInput;
