import React from 'react';
import { SafeAreaView, ScrollView, View, Text, StatusBar, StyleSheet } from 'react-native';
import KartuBaju from './components/KartuBaju';

export default function App() {
  
  const daftarBaju = [
    {
      id: 1,
      judul: 'RUDEBASIC - Dust Raglan Boxy Longsleeve | Lightweight cotton | Broken White, Ash Grey', 
      harga: 'Rp.234.000',                 
      deskripsi: 'Material : Medium Weight Cotton 100% (Cotton Combed 24s)', 
      
      gambar: require('./assets/Baju1.png'), 
      label: 'In Stock',             
    },
    {
      id: 2,
      judul: 'RUDEBASIC - Nocturnal Slub Shorten Tiny Tee | Slub 100% Cotton | White', 
      harga: 'Rp. 199.000',
      deskripsi: 'Material : Cotton 100% (Premium Material!)',
      
      // Contoh pakai gambar internet/link: 
      gambar: require('./assets/Baju2.png'),
      label: 'In Stock', // 👈 
    },
    {
      id: 3,
      judul: 'RUDEBASIC - Monk Leather Bag | Unisex | Tas Pria | Tas Kulit', 
      harga: 'Rp. 300.000',
      deskripsi: 'Color: Caviar (Black) & Soil (Brown)',
      gambar: { url: 'https://d2kchovjbwl1tk.cloudfront.net/vendor/13505/product/198-monkbag_catalogjpg_bde971a1_1790250505681_resized2048-jpeg.webp' },
      label: 'Limited',
    },
    {
      id: 4,
      judul: 'RUDEBASIC - Breez Slub Raglan Boxy Longsleeve | 100% Cotton | White, Black, Coconut, Butter', 
      harga: 'Rp. 230.000',
      deskripsi: 'COLOR:  White, Black, Coconut, Butter (With Slub Texture)',
      gambar: { url: 'https://d2kchovjbwl1tk.cloudfront.net/vendor/13505/product/whatsapp_image_2026-09-07_at_161159__3__0c66f738_1788851428754_resized2048-jpeg.webp' },
      label: 'In Stock',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* BAGIAN JUDUL UTAMA KATALOG */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Rude Basic Collection 👕</Text> 
          <Text style={styles.headerSubtitle}></Text>
        </View>

        {/* PROSES RENDER OTOMATIS DATA DI ATAS */}
        {daftarBaju.map((item) => (
          <KartuBaju
            key={item.id}
            judul={item.judul}
            harga={item.harga}
            deskripsi={item.deskripsi}
            gambar={item.gambar}
            label={item.label}
          />
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  scrollContent: { padding: 16 },
  header: { marginBottom: 20, paddingVertical: 10 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#2d3436' },
  headerSubtitle: { fontSize: 14, color: '#a04242', marginTop: 4 },
});