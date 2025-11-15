// src/components/HabitModal.tsx
import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Habit } from '../types/habit';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSave: (title: string, description?: string, id?: number) => Promise<void> | void;
  editing?: Habit | null;
};

export default function HabitModal({ visible, onClose, onSave, editing }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setDescription(editing.description ?? '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editing, visible]);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Lỗi', 'Tiêu đề không được để trống');
      return;
    }
    setSaving(true);
    try {
      await onSave(title.trim(), description.trim() || undefined, editing?.id);
      onClose();
    } catch (e:any) {
      Alert.alert('Lỗi', e?.message ?? 'Không thể lưu');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <View style={styles.modal}>
          <Text style={styles.header}>{editing ? 'Sửa thói quen' : 'Thêm thói quen'}</Text>
          <TextInput placeholder="Tiêu đề" value={title} onChangeText={setTitle} style={styles.input} />
          <TextInput placeholder="Mô tả (tuỳ chọn)" value={description} onChangeText={setDescription} style={[styles.input, styles.textarea]} multiline />
          <View style={styles.row}>
            <TouchableOpacity style={[styles.btn, styles.cancel]} onPress={onClose} disabled={saving}><Text>Huỷ</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.save]} onPress={handleSave} disabled={saving}><Text style={{color:'#fff'}}>{saving ? 'Đang lưu...' : 'Lưu'}</Text></TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex:1, backgroundColor:'rgba(0,0,0,0.3)', justifyContent:'center', padding:20 },
  modal: { backgroundColor:'#fff', borderRadius:12, padding:16 },
  header: { fontSize:18, fontWeight:'700', marginBottom:12 },
  input: { borderWidth:1, borderColor:'#ddd', padding:10, borderRadius:8, marginBottom:10 },
  textarea: { minHeight:80, textAlignVertical:'top' },
  row: { flexDirection:'row', justifyContent:'flex-end' },
  btn: { paddingVertical:10, paddingHorizontal:16, borderRadius:8, marginLeft:8 },
  cancel: { backgroundColor:'#eee' },
  save: { backgroundColor:'#2196F3' },
});
