import React, { useState } from 'react'; 
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TextInput,
} from 'react-native';
import GameCard from '../components/GameCard';
import { gamesData } from '../data/gamesData';

/**
 * Main screen - Shows list of games
 * @param {Object} props
 * @param {Object} props.navigation - For moving between screens
 */

const HomeScreen = ({ navigation }) => {
  const [comment, setComment] = useState(''); 

  /**
   * Go to review screen when a game is selected
   * @param {Object} game - The selected game
   */

  const handleReviewPress = (game) => {
    navigation.navigate('Reviews', { selectedGame: game });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Videogames Tour</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Leave a comment about the page:</Text>
        <TextInput
          style={styles.input}
          placeholder="Write here..."
          value={comment}
          onChangeText={setComment}
        />
      </View>

      <FlatList
        data={gamesData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <GameCard game={item} onPress={handleReviewPress} />
        )}
        contentContainerStyle={styles.list}
      />

      {comment ? (
        <View style={styles.commentDisplay}>
          <Text style={styles.commentText}>Your comment: {comment}</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  inputContainer: {
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  inputLabel: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    fontSize: 16,
    borderRadius: 5,
  },
  list: {
    padding: 10,
  },
  commentDisplay: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  commentText: {
    fontSize: 16,
    color: '#333',
    fontStyle: 'italic',
  },
});

export default HomeScreen;