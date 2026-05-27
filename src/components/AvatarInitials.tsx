// src/components/AvatarInitials.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface AvatarInitialsProps {
  name: string;
  size?: number;
  backgroundColor?: string;
}

const getInitials = (name: string): string => {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0][0]?.toUpperCase() || '?';
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const AVATAR_COLORS = ['#6200EE', '#03DAC6', '#FF6D60', '#FFB74D', '#4CAF50'];

const getColor = (name: string): string => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
};

export const AvatarInitials: React.FC<AvatarInitialsProps> = ({
  name,
  size = 48,
  backgroundColor,
}) => {
  const color = backgroundColor || getColor(name);
  return (
    <View
      style={[
        styles.container,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: color },
      ]}>
      <Text style={[styles.text, { fontSize: size * 0.4 }]}>
        {getInitials(name)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});