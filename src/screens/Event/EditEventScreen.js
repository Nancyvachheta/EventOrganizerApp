import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '../../config/firebaseConfig';

export default function EditEventScreen({ route, navigation }) {
  const { eventId } = route.params;
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const ref = doc(db, 'events', eventId);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data();
        setTitle(data.title);
        setDescription(data.description);
        setDate(data.date);

        // Check favorite status from AsyncStorage
        const key = `favorite-${eventId}`;
        const exists = await AsyncStorage.getItem(key);
        setIsFavorite(!!exists);
      }
    };
    fetchData();
  }, [eventId]);

  const toggleFavorite = async () => {
    const key = `favorite-${eventId}`;
    if (isFavorite) {
      await AsyncStorage.removeItem(key);
    } else {
      await AsyncStorage.setItem(key, 'true');
    }
    setIsFavorite(!isFavorite);
  };

  const handleUpdate = async () => {
    if (!title || !description || !date) {
      Alert.alert('Validation', 'Please fill in all fields.');
      return;
    }

    try {
      await updateDoc(doc(db, 'events', eventId), {
        title,
        description,
        date,
      });
      Alert.alert('Success', 'The event has been updated successfully!', [{ text: 'OK' }]);

      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={toggleFavorite} style={styles.starWrapper}>
        <Text style={styles.star}>{isFavorite ? '⭐' : '☆'}</Text>
      </TouchableOpacity>

      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Event Title"
        style={styles.input}
      />
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Description"
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <TextInput
        value={date}
        onChangeText={setDate}
        placeholder="Date (YYYY-MM-DD)"
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Update Event</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },

  starWrapper: {
    alignSelf: 'flex-end',
    marginBottom: 15,
  },

  star: {
    fontSize: 32,
    color: '#FFD700', // gold color
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
