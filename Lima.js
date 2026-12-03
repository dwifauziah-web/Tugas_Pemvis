import React, { useState, useEffect, useMemo, useCallback, useRef, useReducer } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';

// Data awal (Minimal 5 data tugas)
const initialTasks = [
  {
    id: '1',
    nama: 'Laporan Praktikum React Native',
    matkul: 'Pemrograman Visual',
    deskripsi: 'Membuat aplikasi manajemen tugas dengan Expo',
    deadline: '10 Des 2026',
    status: 'Belum Dikerjakan',
  },
  {
    id: '2',
    nama: 'Konfigurasi VLAN & Wireless',
    matkul: 'Jaringan Komputer',
    deskripsi: 'Simulasi topologi jaringan di Cisco Packet Tracer',
    deadline: '12 Des 2026',
    status: 'Selesai',
  },
  {
    id: '3',
    nama: 'Perancangan ERD Perpustakaan',
    matkul: 'Basis Data',
    deskripsi: 'Normalisasi tabel hingga bentuk 3NF',
    deadline: '14 Des 2026',
    status: 'Belum Dikerjakan',
  },
  {
    id: '4',
    nama: 'Makalah Etika Profesi IT',
    matkul: 'Etika Profesi',
    deskripsi: 'Studi kasus keamanan data dan privasi pengguna',
    deadline: '15 Des 2026',
    status: 'Belum Dikerjakan',
  },
  {
    id: '5',
    nama: 'Analisis Kompleksitas Algoritma',
    matkul: 'Struktur Data',
    deskripsi: 'Perbandingan performa Quick Sort dan Merge Sort',
    deadline: '18 Des 2026',
    status: 'Selesai',
  },
];

// 7. useReducer: Mengelola perubahan daftar tugas
function taskReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return [action.payload, ...state];
    case 'DELETE_TASK':
      return state.filter((task) => task.id !== action.payload);
    case 'TOGGLE_STATUS':
      return state.map((task) =>
        task.id === action.payload
          ? {
              ...task,
              status: task.status === 'Belum Dikerjakan' ? 'Selesai' : 'Belum Dikerjakan',
            }
          : task
      );
    case 'RESET_TASKS':
      return [];
    default:
      return state;
  }
}

// 1. Props: Komponen Anak TaskCard
const TaskCard = ({ nama, matkul, deskripsi, deadline, status, onToggle, onDelete }) => {
  const isDone = status === 'Selesai';

  return (
    <View style={[styles.card, isDone && styles.cardDone]}>
      <View style={styles.cardHeader}>
        <Text style={[styles.cardTitle, isDone && styles.textStrike]}>{nama}</Text>
        <View style={[styles.badge, isDone ? styles.badgeDone : styles.badgePending]}>
          <Text style={styles.badgeText}>{status}</Text>
        </View>
      </View>

      <Text style={styles.cardMatkul}>Mata Kuliah: {matkul}</Text>
      <Text style={styles.cardDesc}>{deskripsi}</Text>
      <Text style={styles.cardDeadline}>Deadline: {deadline}</Text>

      <View style={styles.cardActions}>
        <TouchableOpacity style={styles.btnToggle} onPress={onToggle}>
          <Text style={styles.btnText}>
            {isDone ? 'Tandai Belum Selesai' : 'Tandai Selesai'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnDelete} onPress={onDelete}>
          <Text style={styles.btnText}>Hapus</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Komponen Induk
export default function App() {
  // Reducer daftar tugas
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

  // 2. useState: Input form dan keyword pencarian
  const [namaTugas, setNamaTugas] = useState('');
  const [mataKuliah, setMataKuliah] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [deadline, setDeadline] = useState('');
  const [keyword, setKeyword] = useState('');

  // 6. useRef: Referensi ke TextInput nama tugas
  const namaInputRef = useRef(null);

  // 3. useEffect: Memantau perubahan keyword pencarian
  useEffect(() => {
    console.log('Keyword pencarian berubah menjadi:', keyword);
  }, [keyword]);

  // 4. useMemo: Menghitung ringkasan jumlah tugas
  const ringkasanTugas = useMemo(() => {
    const total = tasks.length;
    const selesai = tasks.filter((t) => t.status === 'Selesai').length;
    const belumSelesai = tasks.filter((t) => t.status === 'Belum Dikerjakan').length;
    return { total, selesai, belumSelesai };
  }, [tasks]);

  // 5. useCallback: Fungsi tambah, hapus, dan ubah status tugas
  const handleAddTask = useCallback(() => {
    if (!namaTugas.trim() || !mataKuliah.trim() || !deadline.trim()) {
      Alert.alert('Peringatan', 'Nama tugas, mata kuliah, dan deadline wajib diisi!');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      nama: namaTugas,
      matkul: mataKuliah,
      deskripsi: deskripsi || '-',
      deadline: deadline,
      status: 'Belum Dikerjakan',
    };

    dispatch({ type: 'ADD_TASK', payload: newTask });

    // Kosongkan input
    setNamaTugas('');
    setMataKuliah('');
    setDeskripsi('');
    setDeadline('');

    // Kembalikan fokus ke input nama tugas
    if (namaInputRef.current) {
      namaInputRef.current.focus();
    }
  }, [namaTugas, mataKuliah, deskripsi, deadline]);

  const handleDeleteTask = useCallback((id) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  }, []);

  const handleToggleStatus = useCallback((id) => {
    dispatch({ type: 'TOGGLE_STATUS', payload: id });
  }, []);

  const handleResetTasks = () => {
    dispatch({ type: 'RESET_TASKS' });
  };

  // Filter daftar tugas berdasarkan pencarian
  const filteredTasks = tasks.filter(
    (item) =>
      item.nama.toLowerCase().includes(keyword.toLowerCase()) ||
      item.matkul.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Manajemen Tugas Mahasiswa</Text>

      {/* Ringkasan Tugas */}
      <View style={styles.summaryBox}>
        <Text style={styles.summaryText}>Total: {ringkasanTugas.total}</Text>
        <Text style={styles.summaryText}>Belum: {ringkasanTugas.belumSelesai}</Text>
        <Text style={styles.summaryText}>Selesai: {ringkasanTugas.selesai}</Text>
      </View>

      {/* Form Tambah Tugas */}
      <View style={styles.formContainer}>
        <TextInput
          ref={namaInputRef}
          style={styles.input}
          placeholder="Nama Tugas"
          value={namaTugas}
          onChangeText={setNamaTugas}
        />
        <TextInput
          style={styles.input}
          placeholder="Nama Mata Kuliah"
          value={mataKuliah}
          onChangeText={setMataKuliah}
        />
        <TextInput
          style={styles.input}
          placeholder="Deskripsi Tugas"
          value={deskripsi}
          onChangeText={setDeskripsi}
        />
        <TextInput
          style={styles.input}
          placeholder="Deadline (contoh: 20 Des 2026)"
          value={deadline}
          onChangeText={setDeadline}
        />

        <View style={styles.formButtons}>
          <TouchableOpacity style={styles.btnAdd} onPress={handleAddTask}>
            <Text style={styles.btnText}>+ Tambah Tugas</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnReset} onPress={handleResetTasks}>
            <Text style={styles.btnText}>Reset Semua</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Pencarian Tugas */}
      <TextInput
        style={styles.searchInput}
        placeholder="Cari nama tugas atau mata kuliah..."
        value={keyword}
        onChangeText={setKeyword}
      />

      {/* Daftar Tugas dengan FlatList */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <TaskCard
            nama={item.nama}
            matkul={item.matkul}
            deskripsi={item.deskripsi}
            deadline={item.deadline}
            status={item.status}
            onToggle={() => handleToggleStatus(item.id)}
            onDelete={() => handleDeleteTask(item.id)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Tidak ada tugas yang ditemukan.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9', padding: 16, paddingTop: 40 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#1E293B', marginBottom: 12 },
  summaryBox: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  summaryText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  formContainer: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    padding: 8,
    marginBottom: 8,
    backgroundColor: '#F8FAFC',
  },
  formButtons: { flexDirection: 'row', gap: 8 },
  btnAdd: {
    flex: 2,
    backgroundColor: '#16A34A',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnReset: {
    flex: 1,
    backgroundColor: '#64748B',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#94A3B8',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#F59E0B',
    elevation: 2,
  },
  cardDone: {
    backgroundColor: '#F1F5F9',
    borderLeftColor: '#16A34A',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#0F172A', flex: 1, marginRight: 8 },
  textStrike: { textDecorationLine: 'line-through', color: '#64748B' },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  badgePending: { backgroundColor: '#FEF3C7' },
  badgeDone: { backgroundColor: '#DCFCE7' },
  badgeText: { fontSize: 11, fontWeight: 'bold', color: '#1E293B' },
  cardMatkul: { fontSize: 13, fontWeight: '600', color: '#2563EB', marginBottom: 4 },
  cardDesc: { fontSize: 13, color: '#475569', marginBottom: 4 },
  cardDeadline: { fontSize: 12, color: '#DC2626', fontWeight: '500', marginBottom: 10 },
  cardActions: { flexDirection: 'row', gap: 8 },
  btnToggle: {
    flex: 1,
    backgroundColor: '#0284C7',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnDelete: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 12 },
  emptyText: { textAlign: 'center', color: '#64748B', marginTop: 20 },
});
