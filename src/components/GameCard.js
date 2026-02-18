/**
 * Shows a game card with image and button
 * @param {Object} props
 * @param {Object} props.game - Game data
 * @param {Function} props.onPress - Function when button is clicked
 */
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const GameCard = ({ game, onPress }) => {
  return (
    <View style={styles.card}>
      <Image source={game.image} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{game.title}</Text>
        <Text style={styles.rating}>⭐ {game.rating}/10</Text>
        <TouchableOpacity style={styles.button} onPress={() => onPress(game)}>
          <Text style={styles.buttonText}>See review</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
    padding: 10,
    flexDirection: 'row',
  },
  image: {
    width: 80,
    height: 80,
    marginRight: 10,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#000',
  },
  rating: {
    fontSize: 16,
    marginBottom: 10,
    color: '#333',
  },
  button: {
    backgroundColor: '#000',
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 4,
    minWidth: 100,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default GameCard;