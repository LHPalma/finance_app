import React from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Theme } from '../constants/AppTheme';

interface AppInputProps extends TextInputProps {
  label: string;
}

export function AppInput({ label, style, ...rest }: AppInputProps) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor={Theme.colors.placeholder}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputGroup: {
    marginBottom: Theme.spacing.lg,
  },
  label: {
    color: Theme.colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: Theme.spacing.sm,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.sm,
    padding: Theme.spacing.md,
    color: Theme.colors.textMain,
    fontSize: 16,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
});
