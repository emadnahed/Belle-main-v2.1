import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const mockActivity = [
  {
    id: '0',
    type: 'pending',
    name: 'Jessica Miller',
    description: 'You\'ve a new connection request from Jessica Miller',
    time: 'Just now',
    profilePicture: 'https://randomuser.me/api/portraits/women/1.jpg',
    color: '#FFA500',
  },
  {
    id: '1',
    type: 'pending',
    name: 'David Chen',
    description: "You've a new connection request from David Chen",
    time: '1 hour ago',
    profilePicture: 'https://randomuser.me/api/portraits/men/2.jpg',
    color: '#FFA500',
  },
  {
    id: '2',
    type: 'connection',
    name: 'Sarah Johnson',
    description: 'You matched with Sarah Johnson',
    time: '2 hours ago',
    profilePicture: 'https://randomuser.me/api/portraits/women/3.jpg',
    icon: 'heart',
    color: '#ff4444',
  },
  {
    id: '3',
    type: 'connection',
    name: 'Alex Rodriguez',
    description: 'You matched with Alex Rodriguez',
    time: '1 day ago',
    profilePicture: 'https://randomuser.me/api/portraits/men/4.jpg',
    icon: 'heart',
    color: '#ff4444',
  },
  {
    id: '4',
    type: 'connection',
    name: 'Emma Wilson',
    description: 'You matched with Emma Wilson',
    time: '2 days ago',
    profilePicture: 'https://randomuser.me/api/portraits/women/5.jpg',
    icon: 'heart',
    color: '#ff4444',
  },
];

export default function ActivityScreen({ navigation }) {
  const handleActivityPress = (item) => {
    if (item.type === 'pending') {
      navigation.navigate('RequestReview', { request: item });
    }
  };

  const renderActivityItem = ({ item }) => {
    const ItemComponent = item.type === 'pending' ? TouchableOpacity : View;

    return (
      <ItemComponent
        style={styles.activityItem}
        onPress={item.type === 'pending' ? () => handleActivityPress(item) : undefined}
      >
        <Image
          source={{ uri: item.profilePicture }}
          style={styles.profilePicture}
        />
        <View style={styles.activityInfo}>
          <Text style={styles.activityTitle}>
            {item.type === 'pending' ? 'Pending Request' : 'New Connection'}
          </Text>
          <Text style={styles.activityDescription}>{item.description}</Text>
          <Text style={styles.activityTime}>{item.time}</Text>
        </View>
        {item.type === 'pending' && (
          <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
        )}
      </ItemComponent>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Activity</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="filter" size={20} color="#000000" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {mockActivity.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="notifications-outline" size={80} color="#cccccc" />
            <Text style={styles.emptyStateText}>No activity yet</Text>
            <Text style={styles.emptyStateSubtext}>
              Your connections and interactions will appear here
            </Text>
          </View>
        ) : (
          <FlatList
            data={mockActivity}
            renderItem={renderActivityItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.activityList}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },
  filterButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#8E8E93',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  activityList: {
    paddingBottom: 20,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profilePicture: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 16,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  activityDescription: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
    color: '#8E8E93',
  },
});
