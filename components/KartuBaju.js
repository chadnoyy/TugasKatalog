import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import LencanaBaju from './LencanaBaju';

export default function KartuBaju({ judul, harga, deskripsi, gambar, label }) {
  const formattedHarga = `Rp ${harga.toLocaleString('id-ID')}`;

  return (
    <View style={styles.kartu}>
      {/* Gambar produk */}
      <Image source={gambar} style={styles.gambar} />
      
      <View style={styles.info}>
        <View style={styles.headerRow}>
          <Text style={styles.judul} numberOfLines={1}>{judul}</Text>
          <LencanaBaju label={label} />
        </View>

        <Text style={styles.teksHarga}>
          Harga: <Text style={styles.hargaBold}>{formattedHarga}</Text>
        </Text>

        <Text style={styles.deskripsi} numberOfLines={2}>
          {deskripsi}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kartu: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  gambar: { width: 80, height: 80, borderRadius: 10 },
  info: { flex: 1, marginLeft: 12, justifyContent: 'space-between' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  judul: { fontSize: 15, fontWeight: 'bold', color: '#202124', flex: 1, marginRight: 6 },
  teksHarga: { fontSize: 13, color: '#5f6368', marginTop: 2 },
  hargaBold: { fontWeight: 'bold', color: '#00b894' },
  deskripsi: { fontSize: 12, color: '#70757a', marginTop: 2 },
});