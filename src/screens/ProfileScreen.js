import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const settingsItems = [
  {
    id: '1',
    title: 'Edit Profile',
    icon: 'person-outline',
    hasArrow: true,
  },
  {
    id: '2',
    title: 'Premium',
    icon: 'diamond-outline',
    hasArrow: true,
  },
  {
    id: '3',
    title: 'Preferences',
    icon: 'settings-outline',
    hasArrow: true,
  },
  {
    id: '4',
    title: 'Privacy & Safety',
    icon: 'shield-outline',
    hasArrow: true,
  },
  {
    id: '5',
    title: 'Notifications',
    icon: 'notifications-outline',
    hasArrow: true,
  },
  {
    id: '6',
    title: 'Help & Support',
    icon: 'help-circle-outline',
    hasArrow: true,
  },
  {
    id: '7',
    title: 'About',
    icon: 'information-circle-outline',
    hasArrow: true,
  },
  {
    id: '8',
    title: 'Logout',
    icon: 'log-out-outline',
    hasArrow: false,
    isDestructive: true,
  },
];

export default function ProfileScreen({ navigation }) {
  const handleSettingPress = (item) => {
    if (item.id === '1') {
      navigation.navigate('EditProfile');
    } else if (item.id === '2') {
      navigation.navigate('Subscription');
    } else if (item.id === '3') {
      navigation.navigate('PreferenceScreen');
    } else if (item.id === '4') {
      navigation.navigate('PrivacyScreen');
    } else if (item.id === '5') {
      navigation.navigate('NotificationsScreen');
    } else if (item.id === '6') {
      navigation.navigate('Help');
    } else if (item.id === '8') {
      // Handle logout
      console.log('Logout pressed');
    } else {
      console.log(`${item.title} pressed`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.editButton}>
          <Ionicons name="person-circle" size={32} color="#000000" />
        </TouchableOpacity>
      </View> */}

      <ScrollView style={styles.content}>
        <View style={styles.profileSection}>
          <View style={styles.profileImageCircle}>
            <Ionicons name="person" size={45} color="#8E8E93" />            
          </View>
          <Text style={styles.profileName}>John Doe</Text>                    
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Settings</Text>
          {settingsItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.settingItem}
              onPress={() => handleSettingPress(item)}
            >
              <View style={styles.settingLeft}>
                <Ionicons
                  name={item.icon}
                  size={20}
                  color={item.isDestructive ? '#FF3B30' : '#000000'}
                />
                <Text
                  style={[
                    styles.settingTitle,
                    item.isDestructive && styles.destructiveText,
                  ]}
                >
                  {item.title}
                </Text>
              </View>
              {item.hasArrow && (
                <Ionicons name="chevron-forward" size={16} color="#cccccc" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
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
  editButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  profileSection: {
    alignItems: 'left',
    paddingVertical: 30,
    // paddingLeft: 2,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20
  },
  profileImageCircle: {
    width: 60,
    height: 60,
    borderRadius: 60,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  profileInfo: {
    alignItems: 'left',
  },
  datingTag: {
    backgroundColor: '#000000',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  datingTagText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',    
    color: '#000000',
    marginBottom: 4,
  },
  settingsSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 16,
    color: '#000000',
    marginLeft: 16,
  },
  destructiveText: {
    color: '#FF3B30',
  },
});