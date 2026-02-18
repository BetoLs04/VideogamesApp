import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ReviewItem = ({ review }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{review.title}</Text>
      <Text style={styles.metadata}>
        {review.developer} • {review.year}
      </Text>
      <View style={styles.ratingBadge}>
        <Text style={styles.ratingText}>{review.rating}/10</Text>
      </View>
      <Text style={styles.reviewText}>{review.review}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  metadata: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  ratingBadge: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 5,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  ratingText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  reviewText: {
    fontSize: 15,
    color: '#444',
    lineHeight: 22,
  },
});

export default ReviewItem;