import React, { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ChatScreen() {
  const [message, setMessage] = useState("");

  const messages = [
    {
      id: "1",
      text: "Hello 👋 Welcome to AI Chat!",
      sender: "ai",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoidingView}
      >
        <View style={styles.contentContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>🤖 ChatGPT</Text>
          </View>

          {/* Messages */}
          <FlatList
            data={messages}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.chatContainer}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.messageBubble,
                  item.sender === "ai"
                    ? styles.aiMessage
                    : styles.userMessage,
                ]}
              >
                <Text style={styles.messageText}>{item.text}</Text>
              </View>
            )}
          />
        </View>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Type a message..."
            value={message}
            onChangeText={setMessage}
            style={styles.input}
          />

          <TouchableOpacity style={styles.sendButton}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fcf4f5",
  },

  keyboardAvoidingView: {
    // backgroundColor: "#4f2328",
    flex: 1,
    marginBottom:-30
    // justifyContent: 'space-between',
  },

  contentContainer: {
    flex: 1,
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

  chatContainer: {
    padding: 15,
    paddingBottom: 10,
    flexGrow: 1,
  },

  messageBubble: {
    maxWidth: "80%",
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,
  },

  aiMessage: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
  },

  userMessage: {
    backgroundColor: "#4F46E5",
    alignSelf: "flex-end",
  },

  messageText: {
    fontSize: 16,
  },

  inputContainer: {
    flexDirection: "row",
    padding: 10,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFF",
  },

  input: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 50,
  },

  sendButton: {
    marginLeft: 10,
    backgroundColor: "#4F46E5",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 18,
    borderRadius: 25,
  },

  sendText: {
    color: "#FFF",
    fontWeight: "bold",
  },
});