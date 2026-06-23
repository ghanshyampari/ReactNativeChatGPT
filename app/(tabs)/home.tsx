import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoidingView}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🤖 Google Gemini</Text>
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Welcome Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Welcome!</Text>
          <Text style={styles.description}>
            Experience the power of AI conversations right at your fingertips. Our Google Gemini Chat App brings intelligent,
            responsive, and engaging conversations to your mobile device.
          </Text>
        </View>

        {/* Features Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>✨ Features</Text>
          <View style={styles.featureItem}>
            <Text style={styles.featureDot}>•</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Intelligent Conversations</Text>
              <Text style={styles.featureDesc}>
                Chat with AI powered by advanced language models for helpful and thoughtful responses.
              </Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureDot}>•</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Real-Time Responses</Text>
              <Text style={styles.featureDesc}>
                Get instant replies to your questions and have dynamic conversations.
              </Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureDot}>•</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>User-Friendly Interface</Text>
              <Text style={styles.featureDesc}>
                Clean and intuitive design for seamless messaging experience.
              </Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureDot}>•</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Multi-Purpose Assistant</Text>
              <Text style={styles.featureDesc}>
                Ask questions, get help, brainstorm ideas, or just have a casual chat.
              </Text>
            </View>
          </View>
        </View>

        {/* How to Use Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🚀 How to Use</Text>
          <View style={styles.stepItem}>
            <Text style={styles.stepNumber}>1</Text>
            <Text style={styles.stepText}>Navigate to the Chat tab</Text>
          </View>
          <View style={styles.stepItem}>
            <Text style={styles.stepNumber}>2</Text>
            <Text style={styles.stepText}>Type your message in the input field</Text>
          </View>
          <View style={styles.stepItem}>
            <Text style={styles.stepNumber}>3</Text>
            <Text style={styles.stepText}>Tap the Send button to get AI responses</Text>
          </View>
          <View style={styles.stepItem}>
            <Text style={styles.stepNumber}>4</Text>
            <Text style={styles.stepText}>Continue the conversation naturally</Text>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💡 About</Text>
          <Text style={styles.description}>
            This Google Gemini Chat App is built with React Native and powered by Google's advanced Gemini AI technology. It demonstrates how
            modern mobile applications can seamlessly integrate AI capabilities to provide users with intelligent,
            responsive, and helpful virtual assistant experiences.
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Version 1.0.0</Text>
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FC",
  },

  keyboardAvoidingView: {
    flex: 1,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 30,
  },

  header: {
    padding: 18,
    backgroundColor: "#4F46E5",
    alignItems: "center",
  },

  headerTitle: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "bold",
  },

  section: {
    padding: 16,
    marginHorizontal: 12,
    marginTop: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    color: "#6B7280",
    lineHeight: 22,
  },

  featureItem: {
    flexDirection: "row",
    marginBottom: 16,
  },

  featureDot: {
    fontSize: 20,
    color: "#4F46E5",
    marginRight: 12,
    fontWeight: "bold",
  },

  featureText: {
    flex: 1,
  },

  featureTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },

  featureDesc: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 20,
  },

  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 14,
  },

  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#4F46E5",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 28,
    fontWeight: "bold",
    marginRight: 12,
  },

  stepText: {
    flex: 1,
    fontSize: 15,
    color: "#1F2937",
    lineHeight: 28,
  },

  footer: {
    marginTop: 30,
    alignItems: "center",
    paddingBottom: 20,
  },

  footerText: {
    fontSize: 12,
    color: "#9CA3AF",
  },
});
