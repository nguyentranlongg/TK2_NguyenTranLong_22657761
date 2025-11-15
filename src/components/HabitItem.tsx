// src/components/HabitItem.tsx
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native';
import { Habit } from '../types/habit';
import { MaterialIcons } from '@expo/vector-icons';

type Props = {
  item: Habit;
  onToggle: (id: number, current: number) => void;
  onEdit: (item: Habit) => void;
  onDelete: (id: number) => void;
};

export default function HabitItem({ item, onToggle, onEdit, onDelete }: Props) {
  const handleDelete = () => {
    Alert.alert('Xác nhận', `Bạn có chắc muốn xóa "${item.title}"?`, [
      { text: 'Huỷ', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => onDelete(item.id!) }
    ]);
  };

  return (
    <TouchableOpacity
      style={[styles.container, item.done_today ? styles.done : null]}
      onPress={() => onToggle(item.id!, item.done_today)}
      onLongPress={() => onEdit(item)}
      activeOpacity={0.8}
    >
      <View style={styles.left}>
        <Text style={[styles.title, item.done_today ? styles.titleDone : null]} numberOfLines={1}>{item.title}</Text>
        {item.description ? <Text style={styles.desc} numberOfLines={2}>{item.description}</Text> : null}
      </View>

      <View style={styles.right}>
        {item.done_today ? <MaterialIcons name="check-circle" size={22} /> : <MaterialIcons name="radio-button-unchecked" size={22} />}
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit(item)} style={styles.iconBtn}><MaterialIcons name="edit" size={18} /></TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={styles.iconBtn}><MaterialIcons name="delete" size={18} color="red" /></TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, marginHorizontal: 12, marginVertical: 6, backgroundColor: '#fff', borderRadius: 10, flexDirection: 'row', alignItems: 'center', elevation: 1 },
  left: { flex: 1, paddingRight: 8 },
  right: { alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '600' },
  titleDone: { textDecorationLine: 'line-through', color: '#777' },
  desc: { fontSize: 12, color: '#666', marginTop: 4 },
  actions: { flexDirection: 'row', marginTop: 6 },
  iconBtn: { marginLeft: 8, padding: 6 },
  done: { backgroundColor: '#e6f9ea' },
});
