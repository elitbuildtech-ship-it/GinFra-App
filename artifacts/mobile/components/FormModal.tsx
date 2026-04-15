import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

interface FieldConfig {
  key: string;
  label: string;
  placeholder: string;
  keyboardType?: "default" | "numeric" | "phone-pad" | "email-address";
}

interface FormModalProps {
  visible: boolean;
  title: string;
  fields: FieldConfig[];
  values: Record<string, string>;
  onChangeValue: (key: string, value: string) => void;
  onSubmit: () => void;
  onClose: () => void;
  submitLabel?: string;
}

export function FormModal({
  visible, title, fields, values, onChangeValue, onSubmit, onClose, submitLabel = "Save",
}: FormModalProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const handleSubmit = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onSubmit();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={[styles.container, { backgroundColor: colors.background }]}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <Pressable onPress={onClose} hitSlop={12}>
            <Feather name="x" size={22} color={colors.foreground} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>{title}</Text>
          <Pressable
            onPress={handleSubmit}
            style={({ pressed }) => [
              styles.submitBtn,
              { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Text style={[styles.submitText, { color: colors.primaryForeground }]}>{submitLabel}</Text>
          </Pressable>
        </View>
        <ScrollView
          contentContainerStyle={[styles.form, { paddingBottom: insets.bottom + 20 }]}
          keyboardShouldPersistTaps="handled"
        >
          {fields.map(field => (
            <View key={field.key} style={styles.fieldGroup}>
              <Text style={[styles.label, { color: colors.mutedForeground }]}>{field.label}</Text>
              <TextInput
                style={[styles.input, {
                  backgroundColor: colors.muted,
                  color: colors.foreground,
                  borderColor: colors.border,
                }]}
                placeholder={field.placeholder}
                placeholderTextColor={colors.mutedForeground}
                value={values[field.key] || ""}
                onChangeText={(v) => onChangeValue(field.key, v)}
                keyboardType={field.keyboardType || "default"}
              />
            </View>
          ))}
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  submitBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  submitText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  form: {
    padding: 16,
    gap: 16,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
});
