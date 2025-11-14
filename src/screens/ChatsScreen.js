import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ChatItem, EmptyState, ScreenHeader } from '../components';

const mockMatches = [
  {
    id: '1',
    name: 'Sarah',
    lastMessage: 'Hey! How was your day?',
    time: '2m ago',
    unread: 2,
    isOnline: true,
  },
  {
    id: '2',
    name: 'Mike',
    lastMessage: 'Thanks for the great conversation!',
    time: '1h ago',
    unread: 0,
    isOnline: false,
  },
  {
    id: '3',
    name: 'Emma',
    lastMessage: 'Looking forward to meeting you',
    time: '3h ago',
    unread: 1,
    isOnline: true,
  },
  {
    id: '4',
    name: 'Alex',
    lastMessage: 'Have a great weekend!',
    time: '1d ago',
    unread: 0,
    isOnline: false,
  },
];


export default function ChatsScreen({ navigation }) {
  const handleChatPress = (item) => {
    navigation.navigate('ChatConversation', {
      chatId: item.id,
      chatName: item.name,
      isOnline: item.isOnline
    });
  };

  const handleSearchPress = () => {
    console.log('Search pressed');
  };

  const renderChatItem = ({ item }) => (
    <ChatItem item={item} onPress={handleChatPress} />
  );

  const searchButton = (
    <TouchableOpacity style={styles.searchButton} onPress={handleSearchPress}>
      <Ionicons name="search" size={20} color="#000000" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Chats" rightButton={searchButton} />

      <View style={styles.content}>
        {mockMatches.length === 0 ? (
          <EmptyState
            icon="chatbubbles-outline"
            title="No matches yet"
            subtitle="Start matching to see your conversations here"
          />
        ) : (
          <FlatList
            data={mockMatches}
            renderItem={renderChatItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.matchesList}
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
  searchButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  matchesList: {
    paddingBottom: 20,
  },
});
