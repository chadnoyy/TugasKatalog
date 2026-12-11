import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LencanaBaju({ label }) {
  const isReady = label === 'In Stock';

  return (
    <View style={[styles.badge, isReady ? styles.badgeGreen : styles.badgeOrange]}>
      <Text style={[styles.text, isReady ? styles.textGreen : styles.textOrange]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, alignSelf: 'flex-start' },
  badgeGreen: { backgroundColor: '#e6f4ea' },
  badgeOrange: { backgroundColor: '#fef7e0' },
  text: { fontSize: 11, fontWeight: 'bold' },
  textGreen: { color: '#137333' },
  textOrange: { color: '#b06000' },
});