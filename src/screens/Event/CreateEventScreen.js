import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Switch,
} from 'react-native';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../../config/firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CreateEventScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = async () => {
    setIsFavorite(!isFavorite);
  };

  const handleCreate = async () => {
    if (!title || !description || !date) {
      Alert.alert('Validation', 'Please fill in all fields.');
      return;
    }

    try {
      const docRef = await addDoc(collection(db, 'events'), {
        title,
        description,
        date,
        isPublic,
        userId: auth.currentUser.uid,
        createdAt: serverTimestamp(),
      });

      // Save favorite locally if marked
      if (isFavorite) {
        await AsyncStorage.setItem(`favorite-${docRef.id}`, 'true');
      }

      Alert.alert('Success', 'Event created!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Create New Event</Text>

      <TextInput
        placeholder="Event Title"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        placeholder="Description"
        style={[styles.input, { height: 100 }]}
        value={description}
        onChangeText={setDescription}
        multiline
      />
      <TextInput
        placeholder="Date (YYYY-MM-DD)"
        style={styles.input}
        value={date}
        onChangeText={setDate}
      />

      <View style={styles.switchRow}>
        <Text style={styles.label}>Make Public</Text>
        <Switch
          value={isPublic}
          onValueChange={setIsPublic}
          trackColor={{ false: '#ccc', true: '#2196F3' }}
          thumbColor={isPublic ? '#fff' : '#fff'}
        />
      </View>

      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={toggleFavorite}
        activeOpacity={0.7}
      >
        <Text style={styles.favoriteText}>
          {isFavorite ? '⭐ Favorite' : '☆ Not Favorite'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.createButton}
        onPress={handleCreate}
        activeOpacity={0.8}
      >
        <Text style={styles.createButtonText}>Create Event</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2196F3',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    fontSize: 16,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#555',
  },
  favoriteButton: {
    backgroundColor: '#e3f2fd',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  favoriteText: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '600',
  },
  createButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  createButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
