import React, { useState, useCallback } from 'react';
import { View, FlatList, Button, Alert, Text, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../config/firebaseConfig';
import { useFocusEffect } from '@react-navigation/native';

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      const keys = await AsyncStorage.getAllKeys();
      const favKeys = keys.filter(k => k.startsWith('favorite-'));

      const favEvents = [];

      for (const key of favKeys) {
        const id = key.replace('favorite-', '');
        const docSnap = await getDoc(doc(db, 'events', id));
        if (docSnap.exists()) {
          favEvents.push({ id, ...docSnap.data() });
        }
      }

      setFavorites(favEvents);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const removeFavorite = async (eventId) => {
    Alert.alert('Confirm', 'Remove from favorites?', [
      { text: 'Cancel' },
      {
        text: 'Yes',
        onPress: async () => {
          await AsyncStorage.removeItem(`favorite-${eventId}`);
          setFavorites(prev => prev.filter(e => e.id !== eventId));
        }
      }
    ]);
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text>Loading favorites...</Text>
      </View>
    );
  }

  if (favorites.length === 0) {
    return (
      <View style={styles.centered}>
        <Text>No favorite events found.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favorites}
      keyExtractor={item => item.id}
      contentContainerStyle={{ padding: 10 }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.title}</Text>
          <Text>{item.date}</Text>
          <Text>{item.description}</Text>
          <Button
            title="Remove from Favorite"
            color="red"
            onPress={() => removeFavorite(item.id)}
          />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 6,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});
