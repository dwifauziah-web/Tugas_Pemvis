import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

// Komponen Anak (Menerima Props)
const SapaanMahasiswa = (props) => {
  return <Text>Halo, {props.nama} dari prodi {props.prodi}!</Text>;
};

// Komponen Induk (Mengelola State dan mengirim Props)
export default function App() {
  const [prodi, setProdi] = useState('Teknik Informatika');

  return (
    <View style={{ padding: 20 }}>
      <SapaanMahasiswa nama="Alya" prodi={prodi} />
      <Button 
        title="Ubah Prodi" 
        onPress={() => setProdi('Sistem Informasi')} 
      />
    </View>
  );
}
