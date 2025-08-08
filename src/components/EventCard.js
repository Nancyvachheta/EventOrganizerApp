import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function EventCard({ item, isOwner, onEdit, onDelete }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const checkFavorite = async () => {
      const key = `favorite-${item.id}`;
      const exists = await AsyncStorage.getItem(key);
      setIsFavorite(!!exists);
    };
    checkFavorite();
  }, [item.id]);

  const toggleFavorite = async () => {
    const key = `favorite-${item.id}`;
    if (isFavorite) {
      await AsyncStorage.removeItem(key);
    } else {
      await AsyncStorage.setItem(key, 'true');
    }
    setIsFavorite(!isFavorite);
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{item.title}</Text>
        <TouchableOpacity onPress={toggleFavorite} activeOpacity={0.7}>
          <Text style={[styles.star, isFavorite ? styles.favStar : styles.nonFavStar]}>
            {isFavorite ? '★' : '☆'}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.date}>{item.date}</Text>
      <Text style={styles.location}>{item.location}</Text>
      <Text style={styles.description}>{item.description}</Text>

      {isOwner && (
        <View style={styles.buttonsRow}>
          <Pressable style={[styles.button, styles.editButton]} onPress={onEdit}>
            <Text style={styles.buttonText}>Edit</Text>
          </Pressable>
          <Pressable style={[styles.button, styles.deleteButton]} onPress={onDelete}>
            <Text style={styles.buttonText}>Delete</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
    color: '#222',
  },
  star: {
    fontSize: 28,
  },
  favStar: {
    color: '#f1c40f', // Gold for favorite
  },
  nonFavStar: {
    color: '#ccc', // Grey for non-favorite
  },
  date: {
    fontSize: 14,
    color: '#555',
    marginBottom: 2,
  },
  location: {
    fontSize: 14,
    color: '#777',
    marginBottom: 2,
  },
  description: {
    fontSize: 15,
    color: '#333',
    marginBottom: 6,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 6,
  },
  editButton: {
    backgroundColor: '#2980b9', // Blue
    marginRight: 10,
  },
  deleteButton: {
    backgroundColor: '#c0392b', // Red
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
