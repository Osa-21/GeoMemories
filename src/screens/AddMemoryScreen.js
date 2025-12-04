import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Image, ActivityIndicator, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker'; 
import { db } from '../config/firebaseConfig';
import { collection, addDoc } from 'firebase/firestore'; 

export default function AddMemoryScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [imageUri, setImageUri] = useState(null);
    const [imageBase64, setImageBase64] = useState(null);
    const [loading, setLoading] = useState(false);

    // --- 1. Lógica del Hardware (Cámara y Galería) ---
    const pickImage = async (useCamera = false) => {
        let result;
        
        // Opciones para que la foto sea ligera (IMPORTANTE para Base64) (Unica forma de guardado funcional)
        const options = {
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.2, // Calidad baja (20%) para que el texto base64 no sea gigante ayuda a no gastar el espacio de la bd (No noto la bajada de calidad 1 es la mejor calidad)
        base64: true, // ¡Esto es el truco! Pedimos la foto como texto
        };

        if (useCamera) {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            alert('Necesitamos permiso para usar la cámara.');
            return;
        }
        result = await ImagePicker.launchCameraAsync(options);
        } else {
        result = await ImagePicker.launchImageLibraryAsync(options);
        }

        if (!result.canceled) {
        setImageUri(result.assets[0].uri); 
        setImageBase64(result.assets[0].base64); // Para guardarla en la BD después
        }
    };

    // Guardar en Firebase
    const handleSave = async () => {
        if (!title || !description || !imageBase64) {
        Alert.alert("Faltan datos", "Por favor completa todos los campos y añade una foto.");
        return;
        }

        setLoading(true);

        try {
        // Construimos la imagen como texto
        // El formato es: data:image/jpeg;base64, + el código
        const imageString = `data:image/jpeg;base64,${imageBase64}`;

        // Guardamos todo directamente en Firestore
        await addDoc(collection(db, "memories"), {
            title: title,
            description: description,
            imageUri: imageString, // Guardamos la foto
            date: new Date().toISOString().split('T')[0],
            createdAt: new Date()
        });

        Alert.alert("¡Éxito!", "Tu recuerdo se ha guardado correctamente.");
        navigation.goBack(); 
        } catch (error) {
        console.error(error);
        // Si la foto es muy grande, Firestore dará error, muy poco probable pero sino truena esto terribleee
        Alert.alert("Error", "No se pudo guardar. Intenta con una foto menos pesada.");
        } finally {
        setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container}>
        <Text style={styles.label}>Título</Text>
        <TextInput
            style={styles.input}
            placeholder="Ej: Viaje a la playa"
            value={title}
            onChangeText={setTitle}
        />

        <Text style={styles.label}>Descripción</Text>
        <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="¿Qué tal estuvo?"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
        />

        <Text style={styles.label}>Foto del Recuerdo</Text>
        
        {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.previewImage} />
        ) : (
            <View style={styles.placeholder}>
            <Text style={{ color: '#aaa' }}>Sin foto seleccionada</Text>
            </View>
        )}

        <View style={styles.row}>
            <TouchableOpacity style={styles.optionButton} onPress={() => pickImage(true)}>
            <Text style={styles.optionText}>Cámara</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton} onPress={() => pickImage(false)}>
            <Text style={styles.optionText}>Galería</Text>
            </TouchableOpacity>
        </View>

        <TouchableOpacity 
            style={[styles.saveButton, loading && styles.disabledButton]} 
            onPress={handleSave}
            disabled={loading}
        >
            {loading ? (
            <ActivityIndicator color="#fff" />
            ) : (
            <Text style={styles.saveButtonText}>Guardar Recuerdo</Text>
            )}
        </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    label: { fontSize: 16, fontWeight: 'bold', marginBottom: 5, color: '#333' },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 10,
        borderRadius: 8,
        marginBottom: 20,
        fontSize: 16,
        backgroundColor: '#f9f9f9'
    },
    textArea: { height: 100, textAlignVertical: 'top' },
    placeholder: {
        height: 200,
        backgroundColor: '#f0f0f0',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    previewImage: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        marginBottom: 10,
    },
    row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
    optionButton: {
        flex: 0.48,
        padding: 12,
        backgroundColor: '#e1e4e8',
        borderRadius: 8,
        alignItems: 'center',
    },
    optionText: { fontWeight: '600', color: '#333' },
    saveButton: {
        backgroundColor: '#4a90e2',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 40,
    },
    disabledButton: { backgroundColor: '#a0c4eb' },
    saveButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});