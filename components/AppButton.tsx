import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  ActivityIndicator, 
  TouchableOpacityProps 
} from 'react-native';
import { Theme } from '../constants/AppTheme';

interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  isLoading?: boolean;
}

export function AppButton({ title, isLoading, style, ...rest }: AppButtonProps) {
  return (
    <TouchableOpacity 
      style={[styles.button, isLoading && { opacity: 0.7 }, style]} 
      activeOpacity={0.8}
      disabled={isLoading || rest.disabled}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator color={Theme.colors.background} />
      ) : (
        <Text style={styles.buttonText}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.sm,
    paddingVertical: Theme.spacing.md,
    alignItems: 'center',
    marginTop: Theme.spacing.sm,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: Theme.colors.background,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
