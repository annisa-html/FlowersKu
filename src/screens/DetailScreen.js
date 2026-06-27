import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetailScreen({ route, navigation }) {
  const { type } = route.params || { type: 'Produk Bunga' };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#7A28CB" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Produk</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.cardIcon}>
          <Ionicons name={type.includes('Mentahan') ? "leaf" : "gift"} size={100} color="#7A28CB" />
        </View>
        <Text style={styles.title}>{type}</Text>
        <Text style={styles.price}>Rp 150.000</Text>
        <Text style={styles.desc}>
          Koleksi bunga pilihan kualitas premium terbaik, dipetik langsung dari kebun lokal untuk memastikan kesegaran sampai ke tangan Anda.
        </Text>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Checkout', { item: type })}>
          <Text style={styles.buttonText}>Lanjut ke Pengiriman</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F3E5F5' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#7A28CB' },
  content: { padding: 20, alignItems: 'center', flex: 1, justifyContent: 'center' },
  cardIcon: { width: 180, height: 180, backgroundColor: '#F3E5F5', borderRadius: 90, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  price: { fontSize: 20, color: '#E040FB', fontWeight: 'bold', marginTop: 5, marginBottom: 15 },
  desc: { fontSize: 14, color: '#666', textAlign: 'center', lineHeight: 22, paddingHorizontal: 10, marginBottom: 30 },
  button: { backgroundColor: '#7A28CB', paddingVertical: 15, paddingHorizontal: 40, borderRadius: 30, width: '100%', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});