import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Switch,
  ActivityIndicator,
  Alert,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScreenHeader } from "../components";
import { Slider } from "@miblanchard/react-native-slider";

const MOCK_PREFERENCES = {
  ageRange: [22, 35],
  maxDistance: 50, // in miles
  interestedIn: "Everyone", // 'Men', 'Women', 'Everyone'
  intent: "Dating", // 'Dating', 'Friendship', 'Networking'
  showOnDiscovery: true,
};
// -----------------

const ACCENT_COLOR = "#000000"; // Black
const LIGHT_GRAY = "#E5E7EB";
const MEDIUM_GRAY = "#6B7280";
const BACKGROUND_GRAY = "#f3f4f6";

const SCREEN_WIDTH = Dimensions.get("window").width;

export default function PreferencesScreen({ navigation }) {
  const [isLoading, setIsLoading] = useState(false);

  // --- Preferences State ---
  const [ageRange, setAgeRange] = useState(MOCK_PREFERENCES.ageRange);
  const [maxDistance, setMaxDistance] = useState(MOCK_PREFERENCES.maxDistance);
  const [interestedIn, setInterestedIn] = useState(
    MOCK_PREFERENCES.interestedIn
  );
  const [intent, setIntent] = useState(MOCK_PREFERENCES.intent);
  const [showOnDiscovery, setShowOnDiscovery] = useState(
    MOCK_PREFERENCES.showOnDiscovery
  );

  // --- Handlers ---
  const handleSave = () => {
    setIsLoading(true);
    console.log("--- SAVING PREFERENCES ---");
    console.log({
      ageRange,
      maxDistance,
      interestedIn,
      intent, // <-- ADDED
      showOnDiscovery,
    });
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        "Preferences Saved",
        "Your discovery settings have been updated."
      );
      navigation.goBack();
    }, 1500);
  };

  const renderGenderOption = (option) => {
    const isSelected = interestedIn === option;
    return (
      <TouchableOpacity
        style={[styles.optionButton, isSelected && styles.optionButtonSelected]}
        onPress={() => setInterestedIn(option)}
      >
        <Text
          style={[
            styles.optionButtonText,
            isSelected && styles.optionButtonTextSelected,
          ]}
        >
          {option}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderIntentOption = (option) => {
    const isSelected = intent === option;
    return (
      <TouchableOpacity
        style={[styles.optionButtonWrap, isSelected && styles.optionButtonSelected]}
        onPress={() => setIntent(option)}
      >
        <Text
          style={[
            styles.optionButtonText,
            isSelected && styles.optionButtonTextSelected,
          ]}
        >
          {option}
        </Text>
      </TouchableOpacity>
    );
  };

  // Custom thumb component for the slider
  const renderThumb = () => (
    <View style={styles.sliderThumb}>
      <View style={styles.sliderThumbInner} />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* --- Header --- */}
      <ScreenHeader title="Preferences" navigation={navigation} showBack={true}/>

      {/* --- Scrollable Content --- */}
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.contentContainer}>
          {/* --- Intent Section --- */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Connection Type</Text>
            <View style={styles.optionsContainerWrap}>
              {renderIntentOption("Dating")}
              {renderIntentOption("Friendship")}
              {renderIntentOption("Networking")}
              {/* {renderIntentOption("A long-term relationship")}
              {renderIntentOption("Fun/casual dates")}
              {renderIntentOption("Marriage")}
              {renderIntentOption("Intimacy")}
              {renderIntentOption("Intimacy without commitment")}
              {renderIntentOption("A life partner")}
              {renderIntentOption("Ethical non-monogamy")} */}
            </View>
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Looking For</Text>
            <View style={styles.optionsContainerWrap}>
              {/* {renderIntentOption("Dating")}
              {renderIntentOption("Friendship")}
              {renderIntentOption("Networking")} */}
              {renderIntentOption("A long-term relationship")}
              {renderIntentOption("Casual Dates")}
              {renderIntentOption("Marriage")}
              {renderIntentOption("Intimacy")}
              {renderIntentOption("Intimacy Without Commitment")}
              {renderIntentOption("Life Partner")}
              {renderIntentOption("Ethical Non-Monogamy")}
            </View>
          </View>

          {/* --- Interested In Section --- */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Interested In</Text>
            <View style={styles.optionsContainer}>
              {renderGenderOption("Men")}
              {renderGenderOption("Women")}
              {renderGenderOption("Everyone")}
            </View>
          </View>

          {/* --- Age Range Section --- */}
          <View style={styles.section}>
            <View style={styles.labelRow}>
              <Text style={styles.sectionTitle}>Age Range</Text>
              <Text style={styles.sliderValue}>
                {ageRange[0]} - {ageRange[1]}
              </Text>
            </View>
            <Slider
              containerStyle={styles.sliderComponentContainer}
              value={ageRange}
              onValueChange={(value) => setAgeRange(value)}
              minimumValue={18}
              maximumValue={65}
              step={1}
              minimumTrackTintColor={ACCENT_COLOR}
              maximumTrackTintColor={BACKGROUND_GRAY}
              renderThumbComponent={renderThumb}
              trackStyle={styles.sliderTrack}
            />
          </View>

          {/* --- Distance Section --- */}
          <View style={styles.section}>
            <View style={styles.labelRow}>
              <Text style={styles.sectionTitle}>Maximum Distance</Text>
              <Text style={styles.sliderValue}>
                {Math.round(maxDistance)} mi.
              </Text>
            </View>
            <Slider
              containerStyle={styles.sliderComponentContainer}
              value={maxDistance}
              onValueChange={(value) => setMaxDistance(value)}
              minimumValue={1}
              maximumValue={100}
              step={1}
              minimumTrackTintColor={ACCENT_COLOR}
              maximumTrackTintColor={BACKGROUND_GRAY}
              renderThumbComponent={renderThumb}
              trackStyle={styles.sliderTrack}
            />
          </View>

          {/* --- Discovery Toggle Section --- */}
          <View style={[styles.section, styles.toggleRow]}>
            <View style={styles.toggleTextContainer}>
              <Text style={styles.sectionTitle}>Show me on Discovery</Text>
              <Text style={styles.sectionSubtitle}>
                While this is off, you won't be shown to anyone. You can still
                chat with your matches.
              </Text>
            </View>
            <Switch
              value={showOnDiscovery}
              onValueChange={setShowOnDiscovery}
              trackColor={{ false: LIGHT_GRAY, true: ACCENT_COLOR }}
              thumbColor={"#ffffff"}
              ios_backgroundColor={LIGHT_GRAY}
            />
          </View>
        </View>
      </ScrollView>

      {/* --- Sticky Save Button --- */}
      <View style={styles.saveButtonContainer}>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <Text style={styles.saveButtonText}>Save</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  scrollContainer: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 120,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: MEDIUM_GRAY,
    lineHeight: 20,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sliderValue: {
    fontSize: 16,
    fontWeight: "500",
    color: MEDIUM_GRAY,
  },
  optionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    
  },
  optionsContainerWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    alignItems: "center",
    marginHorizontal: -4,

  },
  optionButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: LIGHT_GRAY,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 4,
    textAlign: "center",
    textAlignVertical: "center",
    
  },
  optionButtonWrap: {
    width: (SCREEN_WIDTH - 48) / 3 - 8,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: LIGHT_GRAY,
    alignItems: "center",
    marginHorizontal: 4,
    marginVertical: 4,
  },
  optionButtonSelected: {
    backgroundColor: ACCENT_COLOR,
    borderColor: ACCENT_COLOR,
  },
  optionButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: MEDIUM_GRAY,
    textAlign: "center",
    textAlignVertical: "center",
  },
  optionButtonTextSelected: {
    color: "#ffffff",
    textAlign: "center",
    textAlignVertical: "center",
  },
  // --- New Slider Styles ---
  sliderComponentContainer: {
    height: 30,
    width: "100%",
  },
  sliderTrack: {
    height: 4,
    borderRadius: 2,
  },
  sliderThumb: {
    backgroundColor: ACCENT_COLOR,
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    elevation: 2, // Android shadow
    shadowOpacity: 0.1, // iOS shadow
    shadowRadius: 2,
    shadowOffset: { height: 1, width: 0 },
    justifyContent: "center",
    alignItems: "center",
  },
  sliderThumbInner: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: ACCENT_COLOR,
  },
  // --- End New Slider Styles ---
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  toggleTextContainer: {
    flex: 1,
    marginRight: 16,
  },
  saveButtonContainer: {
    padding: 20,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderColor: "#f3f4f6",
  },
  saveButton: {
    backgroundColor: ACCENT_COLOR,
    padding: 16,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },
});
