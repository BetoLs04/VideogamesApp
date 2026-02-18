import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { gamesData } from '../data/gamesData';

/**
 * Detail screen - Shows full game review
 * @param {Object} props
 * @param {Object} props.navigation - For going back
 * @param {Object} props.route - Contains the selected game
 */

const ReviewsScreen = ({ navigation, route }) => {
  const { selectedGame } = route.params;
  const game = selectedGame;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Return</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.gameTitle}>{game.title}</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Creator:</Text>
          <Text style={styles.value}>{game.developer}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Year:</Text>
          <Text style={styles.value}>{game.year}</Text>
        </View>
        
        <View style={styles.ratingContainer}>
          <Text style={styles.ratingLabel}>Calification:</Text>
          <Text style={styles.rating}>{game.rating}/10</Text>
        </View>
        
        <View style={styles.reviewContainer}>
          <Text style={styles.reviewTitle}>Review:</Text>
          <Text style={styles.reviewText}>{game.review}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  backButton: {
    alignSelf: 'flex-start',
  },
  backButtonText: {
    fontSize: 16,
    color: '#000',
  },
  content: {
    padding: 20,
  },
  gameTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#000',
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 10,
    flexWrap: 'wrap', 
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    width: 100,
    color: '#333',
  },
  value: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
    padding: 10,
    backgroundColor: '#f0f0f0',
  },
  ratingLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
    color: '#333',
  },
  rating: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  reviewContainer: {
    marginTop: 10,
  },
  reviewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  reviewText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
});

export default ReviewsScreen;