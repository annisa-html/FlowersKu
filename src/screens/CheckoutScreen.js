import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CheckoutScreen({ route, navigation }) {
  const { item } = route.params || { item: 'Pesanan Bunga' };

  const handleOrder = () => {
    Alert.alert("Sukses! 🎉", "Pesanan FloristKu Anda sedang diproses dan siap dikirim.", [
      { text: "Selesai", onPress: () => navigation.popToTop() }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#7A28CB" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pengiriman & Pembayaran</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.infoBox}>
          <Text style={styles.sectionTitle}>📍 Alamat Pengiriman</Text>
          <Text style={styles.infoText}>Bagus Prasetyo{"\n"}Jl. Anggrek Ungu No. 12, Jakarta Selatan</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.sectionTitle}>📦 Ringkasan Item</Text>
          <Text style={styles.infoText}>{item} (x1)</Text>
          <Text style={styles.totalPrice}>Total: Rp 150.000</Text>
        </View>

        <TouchableOpacity style={styles.btnOrder} onPress={handleOrder}>
          <Text style={styles.btnOrderText}>Pesan Sekarang</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDF6FF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#F3E5F5' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#7A28CB' },
  content: { padding: 20, flex: 1, justifyContent: 'center' },
  infoBox: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginBottom: 20, elevation: 1 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: '#7A28CB', marginBottom: 8 },
  infoText: { fontSize: 14, color: '#555', lineHeight: 20 },
  totalPrice: { fontSize: 16, fontWeight: 'bold', color: '#E040FB', marginTop: 15, textAlign: 'right' },
  btnOrder: { backgroundColor: '#E040FB', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 10 },
  btnOrderText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});