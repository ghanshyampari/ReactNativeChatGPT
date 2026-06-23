import React, { useState, useRef, useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { generateResponse } from "@/hooks/aiService";

type ChatMessage = {
  id: string;
  text: string;
  sender: "ai" | "user";
};

const CHAT_MESSAGES_STORAGE_KEY = "gemini-chat-messages";

const DEFAULT_MESSAGES: ChatMessage[] = [
  {
    id: "1",
    text: "Hello 👋 Welcome to Google Gemini! Ask me anything.",
    sender: "ai",
  },
];

const isChatMessage = (value: unknown): value is ChatMessage => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const message = value as Partial<ChatMessage>;

  return (
    typeof message.id === "string" &&
    typeof message.text === "string" &&
    (message.sender === "ai" || message.sender === "user")
  );
};

const parseStoredMessages = (value: string | null) => {
  if (!value) {
    return null;
  }

  const parsedValue = JSON.parse(value);

  if (!Array.isArray(parsedValue)) {
    return null;
  }

  const messages = parsedValue.filter(isChatMessage);
  return messages.length > 0 ? messages : null;
};

export default function ChatScreen() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(DEFAULT_MESSAGES);
  const [loading, setLoading] = useState(false);
  const [hasLoadedStoredMessages, setHasLoadedStoredMessages] = useState(false);
  const flatListRef = useRef<FlatList<ChatMessage> | null>(null);
  const textInputRef = useRef<TextInput | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadStoredMessages = async () => {
      try {
        const storedMessages = await AsyncStorage.getItem(CHAT_MESSAGES_STORAGE_KEY);
        const parsedMessages = parseStoredMessages(storedMessages);

        if (isMounted && parsedMessages) {
          setMessages(parsedMessages);
        }
      } catch (error) {
        console.error("Error loading saved messages:", error);
      } finally {
        if (isMounted) {
          setHasLoadedStoredMessages(true);
        }
      }
    };

    loadStoredMessages();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hasLoadedStoredMessages) {
      return;
    }

    const saveMessages = async () => {
      try {
        await AsyncStorage.setItem(
          CHAT_MESSAGES_STORAGE_KEY,
          JSON.stringify(messages)
        );
      } catch (error) {
        console.error("Error saving messages:", error);
      }
    };

    saveMessages();
  }, [hasLoadedStoredMessages, messages]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (flatListRef.current && messages.length > 0) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const messageText = message; // Store message before clearing

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: messageText,
      sender: "user",
    };

    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setMessage(""); // Clear input state
    textInputRef.current?.clear(); // Clear TextInput directly
    Keyboard.dismiss(); // Hide keyboard

    try {
      setLoading(true);
      const aiResponse = await generateResponse(messageText);

      // Add AI response
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: "ai",
      };

      setMessages((prevMessages) => [...prevMessages, aiMessage]);
    } catch (error) {
      console.error("Error getting AI response:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoidingView}
      >
        <View style={styles.contentContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>🤖 Google Gemini</Text>
          </View>

          {/* Messages */}
          <FlatList
            ref={flatListRef}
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
                <Text
                  style={[
                    styles.messageText,
                    item.sender === "user" && styles.userMessageText,
                  ]}
                >
                  {item.text}
                </Text>
              </View>
            )}
          />

          {/* Loading Indicator */}
          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#4F46E5" />
              <Text style={styles.loadingText}>Google Gemini is thinking...</Text>
            </View>
          )}
        </View>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TextInput
            ref={textInputRef}
            placeholder="Type a message..."
            value={message}
            onChangeText={setMessage}
            style={styles.input}
            editable={!loading}
          />

          <TouchableOpacity
            style={[styles.sendButton, loading && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#FFF" />
            ) : (
              <Text style={styles.sendText}>Send</Text>
            )}
          </TouchableOpacity>
        </View>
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
    marginBottom: -30,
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

  userMessageText: {
    color: "#FFFFFF",
  },

  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },

  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: "#6B7280",
    fontStyle: "italic",
  },

  inputContainer: {
    flexDirection: "row",
    padding: 10,
    paddingBottom: 5,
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

  sendButtonDisabled: {
    backgroundColor: "#9CA3AF",
  },

  sendText: {
    color: "#FFF",
    fontWeight: "bold",
  },
});
