// src/screens/HabitListScreen.tsx
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import useHabits from '../hooks/useHabits';
import HabitItem from '../components/HabitItem';
import HabitModal from '../components/HabitModal';
import SearchBar from '../components/SearchBar';
import { MaterialIcons } from '@expo/vector-icons';
import { Habit } from '../types/habit';

export default function HabitListScreen() {
  const {
    habits,
    rawHabits,
    loading,
    error,
    add,
    edit,
    remove,
    toggleDone,
    load,
    search,
    setSearch,
  } = useHabits();

  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState<Habit | null>(null);

  const openAdd = () => {
    setEditing(null);
    setModalVisible(true);
  };

  const openEdit = (h: Habit) => {
    setEditing(h);
    setModalVisible(true);
  };

  const handleSave = async (title: string, description?: string, id?: number) => {
    if (id) {
      await edit(id, title, description);
    } else {
      await add(title, description);
    }
    setModalVisible(false);
  };

  const handleDelete = async (id: number) => {
    await remove(id);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Habit Tracker</Text>
      </View>

      {/* SEARCH BAR */}
      <SearchBar
        value={search}
        onChange={setSearch}
        loading={loading}
      />

      {/* LOADING */}
      {loading && rawHabits.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
        </View>
      ) : null}

      {/* ERROR */}
      {error ? (
        <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
      ) : null}

      {/* LIST */}
      <FlatList
        data={habits}
        keyExtractor={(it) => it.id!.toString()}
        renderItem={({ item }) => (
          <HabitItem
            item={item}
            onToggle={toggleDone}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        )}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <MaterialIcons name="info-outline" size={48} />
            <Text style={{ marginTop: 8, fontSize: 16 }}>
              Chưa có thói quen nào, hãy thêm một thói quen mới!
            </Text>
          </View>
        )}
        onRefresh={load}
        refreshing={loading}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* ADD BUTTON */}
      <TouchableOpacity style={styles.fab} onPress={openAdd}>
        <MaterialIcons name="add" size={28} color="#fff" />
      </TouchableOpacity>

      {/* MODAL */}
      <HabitModal
        visible={modalVisible}
        editing={editing}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  title: { fontSize: 22, fontWeight: '700' },
  fab: {
    position: 'absolute',
    right: 18,
    bottom: 28,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2196F3',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  empty: { alignItems: 'center', marginTop: 48 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
