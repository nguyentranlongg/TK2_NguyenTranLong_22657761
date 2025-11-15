// src/components/SearchBar.tsx
import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

type Props = {
  value: string;
  onChange: (v: string) => void;
  onImport: () => void;
  loading?: boolean;
};

export default function SearchBar({ value, onChange, onImport, loading }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <MaterialIcons name="search" size={20} />
        <TextInput placeholder="Tìm theo tiêu đề..." value={value} onChangeText={onChange} style={styles.input} />
        {loading ? <ActivityIndicator /> : null}
      </View>
      <TouchableOpacity style={styles.importBtn} onPress={onImport}>
        <MaterialIcons name="file-download" size={22} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection:'row', padding:12, alignItems:'center' },
  searchBox: { flex:1, flexDirection:'row', alignItems:'center', backgroundColor:'#fff', padding:8, borderRadius:8, elevation:1 },
  input: { marginLeft:8, flex:1 },
  importBtn: { marginLeft:12, backgroundColor:'#2196F3', padding:10, borderRadius:8 },
});
