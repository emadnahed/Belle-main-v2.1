import React, { useState, useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DynamicIcon from '../components/DynamicIcon';
import colors from "../styles/colors";

const FeatureItem = React.memo(({ iconName, text, style }) => (
  <View style={styles.featureBox}>
    <View style={style}>
      <Ionicons name={iconName} size={28} color="black" />
    </View>
    <Text style={styles.featureText}>{text}</Text>
  </View>
));

const PlanOption = React.memo(
  ({
    duration,
    price,
    perMonth,
    isPopular,
    savePercent,
    isSelected,
    onPress,
  }) => (
    <TouchableOpacity
      style={[styles.planBox, isSelected && styles.selectedPlan]}
      onPress={onPress}
    >
      {isPopular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularBadgeText}>POPULAR</Text>
        </View>
      )}
      <Ionicons
        name={isSelected ? "radio-button-on" : "radio-button-off-outline"}
        size={24}
        color={isSelected ? "black" : "#A0A0A0"}
        style={styles.radioIcon}
      />
      <Text style={styles.planDuration}>{duration}</Text>
      <Text style={styles.planPrice}>{price}</Text>
      <Text style={styles.planPerMonth}>{perMonth}</Text>
      {savePercent && (
        <View style={styles.saveBadge}>
          <Text style={styles.saveBadgeText}>Save {savePercent}</Text>
        </View>
      )}
    </TouchableOpacity>
  )
);

const plans = [
  {
    id: "1month",
    duration: "1 Month",
    price: "$29.99",
    perMonth: "$29.99/mo",
  },
  {
    id: "6months",
    duration: "6 Months",
    price: "$129.99",
    perMonth: "$21.67/mo",
    isPopular: true,
    savePercent: "28%",
  },
];

const features = [
  { iconName: "options", text: "Advanced Filters" },
  { iconName: "flash", text: "Priority Matching" },
  { iconName: "eye", text: "See Who Likes You" },
  { iconName: "chatbubbles", text: "Unlimited Messages" },
  { iconName: "star", text: "Profile Boost" },
  { iconName: "heart", text: "Unlimited Likes" },
];

export default function Subscription({ navigation }) {
  const [selectedPlan, setSelectedPlan] = useState("6months");

  const handlePlanSelect = useCallback((planId) => {
    setSelectedPlan(planId);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <DynamicIcon
            iconName="arrow-back"
            iconFamily="MaterialIcons"
            iconColor={colors.black}
            iconSize={26}
          />  
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Premium</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.upgradeSection}>
          <View style={styles.diamondIconBg}>
            <Ionicons name="diamond-outline" size={30} color="#000" />
          </View>
          <View>
            <Text style={styles.upgradeTitle}>Upgrade to Premium</Text>
            <Text style={styles.upgradeSubtitle}>
              Enhanced matching with advanced filters
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Choose Your Plan</Text>
        <View style={styles.planContainer}>
          {plans.map((plan) => (
            <PlanOption
              key={plan.id}
              {...plan}
              isSelected={selectedPlan === plan.id}
              onPress={() => handlePlanSelect(plan.id)}
            />
          ))}
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 32 }]}>
          What's Included
        </Text>
        <View style={styles.featuresGrid}>
          {features.map((feature) => (
            <FeatureItem
              key={feature.text}
              iconName={feature.iconName}
              text={feature.text}
              style={styles.featureIconCircle}
            />
          ))}
        </View>

        <Text style={styles.footerNote}>
          Auto-renews unless cancelled 24h before period ends. Manage in
          Settings.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.continueButton}>
          <Text style={styles.continueButtonText}>Continue</Text>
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
  header: {
    marginTop: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000",
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },

  upgradeSection: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  diamondIconBg: {
    backgroundColor: "#F3F4F6",
    padding: 16,
    borderRadius: 50,
    marginRight: 16,
  },
  upgradeTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },
  upgradeSubtitle: {
    fontSize: 15,
    color: "#6B7280",
    marginTop: 2,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },

  planContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  planBox: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    marginHorizontal: 6,
    position: "relative",
  },
  selectedPlan: {
    borderColor: "#000000",
    borderWidth: 2,
  },
  popularBadge: {
    position: "absolute",
    top: -12,
    backgroundColor: "#000000",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
  },
  radioIcon: {
    marginBottom: 12,
  },
  planDuration: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  planPrice: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginVertical: 4,
  },
  planPerMonth: {
    fontSize: 14,
    color: "#6B7280",
  },
  saveBadge: {
    backgroundColor: "#111827",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginTop: 12,
  },
  saveBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },

  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  featureBox: {
    width: "48%",
    backgroundColor: "#F3F4F6",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,

    alignItems: "center",
  },
  featureIconCircle: {
    backgroundColor: "#FFFFFF",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  featureText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",

    textAlign: "center",
  },

  footerNote: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
    paddingHorizontal: 20,
    marginTop: 16,
  },

  footer: {
    padding: 16,
    paddingBottom: 24,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  continueButton: {
    backgroundColor: "#000000",
    padding: 16,
    borderRadius: 30,
    alignItems: "center",
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
