import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function DetailScreen({ route }) {
  // Recibimos el parámetro 'memory' que enviamos desde HomeScreen
    const { memory } = route.params;

    return (
        <ScrollView style={styles.container}>
        <Image source={{ uri: memory.imageUri }} style={styles.image} />
        
        <View style={styles.content}>
            <Text style={styles.title}>{memory.title}</Text>
            <Text style={styles.date}>📅 {memory.date}</Text>
            
            <Text style={styles.descriptionLabel}>Descripción:</Text>
            <Text style={styles.description}>
            {memory.description || "Sin descripción disponible para este recuerdo."}
            </Text>
        </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    image: { width: '100%', height: 300 },
    content: { padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: '#333' },
    date: { fontSize: 16, color: '#666', marginBottom: 20 },
    descriptionLabel: { fontSize: 18, fontWeight: 'bold', marginBottom: 5, color: '#444' },
    description: { fontSize: 16, lineHeight: 24, color: '#333' },
});