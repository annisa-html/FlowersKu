import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.greeting}>Hai, Bagus! 👋</Text>
      <ScrollView>
        <TouchableOpacity style={styles.banner} onPress={() => navigation.navigate('Detail', { type: 'Rangkai Buket' })}>
          <Text style={styles.bannerText}>Rangkai Buket Sendiri</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.banner, {backgroundColor: '#CE93D8'}]} onPress={() => navigation.navigate('Detail', { type: 'Bunga Mentahan' })}>
          <Text style={styles.bannerText}>Bunga Mentahan</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FFF' },
  greeting: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  banner: { padding: 40, backgroundColor: '#F48FB1', borderRadius: 20, marginBottom: 20 },
  bannerText: { color: '#fff', fontSize: 20, fontWeight: 'bold' }
});