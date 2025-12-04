import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { db } from '../config/firebaseConfig';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';

export default function HomeScreen() {
    const navigation = useNavigation();
    const [memories, setMemories] = useState([]);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        useCallback(() => {
        const fetchMemories = async () => {
            {/* Sacar de la bd intentando por fecha jsjsj */}
            try {
            const q = query(collection(db, "memories"), orderBy("createdAt", "desc"));
            
            const querySnapshot = await getDocs(q);
            const memoriesArray = [];
            
            querySnapshot.forEach((doc) => {
                memoriesArray.push({
                id: doc.id,
                ...doc.data()
                });
            });

            setMemories(memoriesArray);
            } catch (error) {
            console.error("Error cargando recuerdos:", error);
            } finally {
            setLoading(false);
            }
        };

        fetchMemories();
        }, [])
    );

    const renderItem = ({ item }) => (
        <TouchableOpacity 
        style={styles.card} 
        onPress={() => navigation.navigate('Detail', { memory: item })}
        >
        {/* Verificación de seguridad por si la imagen viene vacía */}
        {item.imageUri ? (
            <Image source={{ uri: item.imageUri }} style={styles.cardImage} />
        ) : (
            <View style={[styles.cardImage, { backgroundColor: '#ccc', justifyContent: 'center', alignItems: 'center' }]}>
            <Text>Sin imagen</Text>
            </View>
        )}
        
        <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDate}>📅 {item.date}</Text>
            <Text numberOfLines={2} style={styles.cardDescription}>{item.description}</Text>
        </View>
        </TouchableOpacity>
    );

    if (loading) {
        return (
        <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#4a90e2" />
            <Text style={{ marginTop: 10 }}>Cargando tus recuerdos...</Text>
        </View>
        );
    }

    return (
        <View style={styles.container}>
        {memories.length === 0 ? (
            <View style={styles.centerContainer}>
            <Text style={styles.emptyText}>No hay recuerdos.</Text>
            <Text style={styles.emptySubText}>Intenta agregar uno nuevo.</Text>
            </View>
        ) : (
            <FlatList
            data={memories}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.list}
            // Esto ayuda a forzar la actualización visual youtube 
            extraData={memories} 
            />
        )}

        <TouchableOpacity 
            style={styles.fab} 
            onPress={() => navigation.navigate('AddMemory')}
        >
            <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f2f5' },
    centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    list: { padding: 15 },
    card: { backgroundColor: '#fff', borderRadius: 12, marginBottom: 20, overflow: 'hidden', elevation: 4 },
    cardImage: { width: '100%', height: 180, resizeMode: 'cover' },
    cardContent: { padding: 15 },
    cardTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 5 },
    cardDate: { fontSize: 14, color: '#4a90e2', marginBottom: 8, fontWeight: '600' },
    cardDescription: { fontSize: 14, color: '#666', lineHeight: 20 },
    emptyText: { fontSize: 20, fontWeight: 'bold', color: '#ccc' },
    emptySubText: { fontSize: 16, color: '#ccc', marginTop: 5 },
    fab: { position: 'absolute', width: 60, height: 60, alignItems: 'center', justifyContent: 'center', right: 25, bottom: 25, backgroundColor: '#4a90e2', borderRadius: 30, elevation: 8 },
    fabText: { fontSize: 30, color: '#fff', fontWeight: 'bold', lineHeight: 32 },
});