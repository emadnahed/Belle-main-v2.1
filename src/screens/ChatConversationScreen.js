import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Image,
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { Audio } from 'expo-av';

// Mock messages data
const mockMessages = [
  {
    id: '1',
    text: 'Hey there! How are you doing?',
    time: '10:30 AM',
    isMe: false,
  },
  {
    id: '2',
    text: 'I\'m doing great, thanks for asking! How about you?',
    time: '10:32 AM',
    isMe: true,
  },
  {
    id: '3',
    text: 'I\'m good too! Just working on some new features for our app.',
    time: '10:33 AM',
    isMe: false,
  },
  {
    id: '4',
    text: 'That sounds interesting! What kind of features?',
    time: '10:35 AM',
    isMe: true,
  },
  {
    id: '5',
    text: 'We\'re building a real-time chat system with end-to-end encryption. It\'s been quite a challenge but really exciting!',
    time: '10:36 AM',
    isMe: false,
  },
  {
    id: '6',
    text: 'Wow, that sounds amazing! What tech stack are you using for that?',
    time: '10:38 AM',
    isMe: true,
  },
  {
    id: '7',
    text: 'We\'re using React Native for the mobile app, Node.js with Socket.IO for the backend, and MongoDB for the database. The encryption is handled by the Web Crypto API.',
    time: '10:40 AM',
    isMe: false,
  },
  {
    id: '8',
    text: 'That\'s impressive! Have you run into any major challenges so far?',
    time: '10:42 AM',
    isMe: true,
  },
  {
    id: '9',
    text: 'The biggest challenge has been ensuring message delivery in poor network conditions. We had to implement a robust retry mechanism and offline queuing system.',
    time: '10:45 AM',
    isMe: false,
  },
  {
    id: '10',
    text: 'Makes sense. Are you using any specific libraries for the offline support?',
    time: '10:47 AM',
    isMe: true,
  },
  {
    id: '11',
    text: 'Yes! We\'re using Redux Persist for state management and local storage. For the network layer, we built a custom solution on top of Axios with retry logic and request queuing.',
    time: '10:50 AM',
    isMe: false,
  },
  {
    id: '12',
    text: 'That sounds like a solid approach. When are you planning to launch the beta?',
    time: '10:52 AM',
    isMe: true,
  },
  {
    id: '13',
    text: 'We\'re aiming for a closed beta next month. Would you be interested in testing it out?',
    time: '10:55 AM',
    isMe: false,
  },
  {
    id: '14',
    text: 'Absolutely! I\'d love to test it. Let me know when it\'s ready.',
    time: '10:56 AM',
    isMe: true,
  },
  {
    id: '15',
    text: 'Great! I\'ll add you to our testers list. Thanks for your interest!',
    time: '10:57 AM',
    isMe: false,
  },
];

const ChatConversationScreen = ({ route }) => {
  const navigation = useNavigation();
  const { chatId, chatName, isOnline } = route.params || {
    chatId: '1',
    chatName: 'Sarah',
    isOnline: true
  };
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const recordingRef = useRef(null);
  const timerRef = useRef(null);

  // Menu state
  const [showMenu, setShowMenu] = useState(false);

  const handleSend = () => {
    if (message.trim() === '') return;
    
    const newMessage = {
      id: Date.now().toString(),
      text: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
    };
    
    setMessages([...messages, newMessage]);
    setMessage('');
  };

  const startRecording = async () => {
    try {
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      
      recordingRef.current = recording;
      setIsRecording(true);
      setRecordingTime(0);
      
      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  };

  const stopRecording = async () => {
    try {
      clearInterval(timerRef.current);
      setIsRecording(false);
      
      await recordingRef.current.stopAndUnloadAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
      });
      
      // Here you would typically upload the recording to your server
      // For now, we'll just create a mock voice message
      const newMessage = {
        id: Date.now().toString(),
        isVoiceNote: true,
        duration: recordingTime,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true,
      };
      
      setMessages(prev => [...prev, newMessage]);
      
    } catch (err) {
      console.error('Failed to stop recording', err);
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Menu handlers
  const handleMenuPress = () => {
    setShowMenu(true);
  };

  const handleUnmatch = () => {
    setShowMenu(false);
    Alert.alert(
      'Unmatch',
      `Are you sure you want to unmatch with ${chatName}? You will be redirected to Discovery.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'OK',
          style: 'destructive',
          onPress: () => {
            // Reset navigation stack and navigate to Discovery with filters open
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [
                  {
                    name: 'Main',
                    state: {
                      routes: [
                        {
                          name: 'Discovery',
                          params: { openFilters: true }
                        }
                      ],
                      index: 0
                    }
                  }
                ],
              })
            );
          },
        },
      ]
    );
  };

  const handleReport = () => {
    setShowMenu(false);
    Alert.alert(
      'Report User',
      'Are you sure you want to report this user?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Report',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Reported', 'This user has been reported.');
          },
        },
      ]
    );
  };

  const renderMessage = ({ item }) => {
    if (item.isVoiceNote) {
      return (
        <View style={[
          styles.messageContainer,
          styles.myMessage
        ]}>
          <View style={[
            styles.voiceNoteBubble,
            styles.myBubble
          ]}>
            <View style={styles.voiceNoteContent}>
              <Ionicons name="mic" size={20} color="#fff" />
              <View style={styles.voiceNoteWaveform}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((_, i) => (
                  <View 
                    key={i} 
                    style={[
                      styles.voiceNoteBar,
                      { 
                        height: 4 + Math.random() * 16,
                        backgroundColor: '#fff',
                        opacity: 0.8 - (i * 0.1)
                      }
                    ]} 
                  />
                ))}
              </View>
              <Text style={styles.voiceNoteDuration}>
                {formatTime(item.duration || 0)}
              </Text>
            </View>
            <Text style={[styles.timeText, styles.myTimeText]}>
              {item.time}
            </Text>
          </View>
        </View>
      );
    }
    
    return (
      <View style={[
        styles.messageContainer,
        item.isMe ? styles.myMessage : styles.otherMessage
      ]}>
        <View style={[
          styles.messageBubble,
          item.isMe ? styles.myBubble : styles.otherBubble
        ]}>
          <Text style={[
            styles.messageText,
            item.isMe ? styles.myMessageText : styles.otherMessageText
          ]}>
            {item.text}
          </Text>
          <Text style={[
            styles.timeText,
            item.isMe ? styles.myTimeText : styles.otherTimeText
          ]}>
            {item.time}
          </Text>
        </View>
      </View>
    );
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Image 
          source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }} 
          style={styles.avatar} 
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{chatName}</Text>
          <View style={styles.statusContainer}>
            <View style={[styles.statusDot, { backgroundColor: isOnline ? colors.success : colors.gray }]} />
            <Text style={styles.statusText}>{isOnline ? 'Online' : 'Offline'}</Text>
          </View>
        </View>
      </View>
      <View style={styles.headerRight}>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="call-outline" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerButton} onPress={handleMenuPress}>
          <Ionicons name="ellipsis-vertical-outline" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>
    </View>
  );

  // Invert the messages array to show most recent at bottom
  const reversedMessages = [...messages].reverse();
  const flatListRef = useRef(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (flatListRef.current && reversedMessages.length > 0) {
      setTimeout(() => {
        flatListRef.current.scrollToEnd({ animated: false });
      }, 100);
    }
  }, [messages]);

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      
      <View style={styles.messagesContainer}>
        <FlatList
          ref={flatListRef}
          data={reversedMessages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          inverted={false}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => {
            if (flatListRef.current && reversedMessages.length > 0) {
              flatListRef.current.scrollToEnd({ animated: false });
            }
          }}
        />
      </View>

      {isRecording ? (
        <View style={styles.recordingContainer}>
          <View style={styles.recordingActions}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={stopRecording}
            >
              <Ionicons name="close-circle" size={28} color="#ff6b6b" />
            </TouchableOpacity>
            
            <View style={styles.recordingIndicator}>
              <Ionicons name="mic" size={24} color="#fff" style={styles.micIcon} />
              <View style={styles.recordingDot} />
              <Text style={styles.recordingText}>{formatTime(recordingTime)}</Text>
            </View>
            
            <TouchableOpacity
              style={styles.sendButton}
              onPress={stopRecording}
            >
              <Ionicons name="checkmark-circle" size={28} color="#51e3a5" />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.inputContainer}
        >
          <View style={styles.inputWrapper}>
            
            <TextInput
              style={styles.input}
              value={message}
              onChangeText={setMessage}
              placeholder="Type a message..."
              placeholderTextColor={colors.gray}
              multiline
            />
            <TouchableOpacity 
              style={styles.sendButton} 
              onPress={handleSend}
              disabled={!message.trim()}
            >
              <Ionicons 
                name="send" 
                size={24} 
                color={message.trim() ? colors.primary : colors.gray} 
              />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.voiceButton}
              onPress={toggleRecording}
            >
              <Ionicons 
                name="mic-outline" 
                size={24} 
                color={colors.primary} 
              />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      )}

      {/* Menu Modal */}
      <Modal
        visible={showMenu}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowMenu(false)}
      >
        <TouchableOpacity
          style={styles.menuOverlay}
          activeOpacity={1}
          onPress={() => setShowMenu(false)}
        >
          <View style={styles.menuContainer}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={handleUnmatch}
            >
              <Ionicons name="close-circle-outline" size={24} color="#FF3B30" />
              <Text style={[styles.menuText, { color: '#FF3B30' }]}>Unmatch</Text>
            </TouchableOpacity>
            <View style={styles.menuDivider} />
            <TouchableOpacity
              style={styles.menuItem}
              onPress={handleReport}
            >
              <Ionicons name="flag-outline" size={24} color="#FF3B30" />
              <Text style={[styles.menuText, { color: '#FF3B30' }]}>Report</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // Header styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    padding: 4,
    marginRight: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  statusText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    padding: 8,
    marginLeft: 8,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  messagesList: {
    paddingVertical: 16,
  },
  messageContainer: {
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  myMessage: {
    alignItems: 'flex-end',
  },
  otherMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 4,
  },
  myBubble: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: colors.lightGray,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  myMessageText: {
    color: colors.white,
  },
  otherMessageText: {
    color: colors.textPrimary,
  },
  timeText: {
    fontSize: 10,
    marginTop: 4,
    textAlign: 'right',
  },
  myTimeText: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  otherTimeText: {
    color: colors.darkGray,
  },
  inputContainer: {
    padding: 8,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    backgroundColor: colors.background,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.lightGray,
    borderRadius: 24,
    paddingHorizontal: 12,
    marginHorizontal: 16,
    marginBottom: 8,
    minHeight: 48,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 16,
    maxHeight: 120,
    paddingVertical: 12,
    paddingLeft: 0,
    paddingRight: 8,
  },
  sendButton: {
    marginLeft: 8,
    padding: 8,
  },
  voiceButton: {
    marginLeft: 8,
    padding: 8,
  },
  // Voice note styles
  voiceNoteBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 4,
  },
  voiceNoteContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  voiceNoteWaveform: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    flex: 1,
    height: 20,
  },
  voiceNoteBar: {
    width: 3,
    borderRadius: 2,
  },
  voiceNoteDuration: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },
  // Recording UI styles
  recordingContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    backgroundColor: colors.background,
  },
  recordingActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  cancelButton: {
    padding: 8,
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
  },
  micIcon: {
    marginRight: 4,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ff6b6b',
    marginHorizontal: 4,
  },
  recordingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginLeft: 4,
  },
  // Menu styles
  menuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 100,
    paddingRight: 16,
  },
  menuContainer: {
    backgroundColor: colors.background,
    borderRadius: 12,
    minWidth: 180,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: 12,
  },
  menuText: {
    fontSize: 16,
    fontWeight: '500',
  },
  menuDivider: {
    height: 1,
    backgroundColor: colors.lightGray,
    marginHorizontal: 16,
  },
});

export default ChatConversationScreen;
