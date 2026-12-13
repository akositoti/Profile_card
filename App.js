import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HOBBIES = ["Reading", "Gaming", "Basketball", "Cooking", "Coding", "Music"];

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#2b2b2b" />

      {/* HEADER */}
      <View style={styles.header}>
        {/* Local image */}
        <Image
          source={require("./assets/profile.png")}
          style={styles.avatar}
        />
        <Text style={styles.name}>Justhine Leigh Garcia</Text>
        <Text style={styles.course}>BS Information Technology</Text>
      </View>

      {/* BODY (scrollable) */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
      >
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.paragraph}>
          Hi! I am a third-year IT student who loves building mobile apps and
          learning new tools. I enjoy turning ideas into working projects, and
          I am currently exploring React Native and Expo to build apps that run
          on both Android and iOS.
        </Text>
        <Text style={styles.paragraph}>
          Outside of school, I like to collaborate with classmates on group
          projects, join basketball games, and learn something new every week. My goal
          is to become a full-stack developer who builds useful apps for my
          community.
        </Text>

        <Text style={styles.sectionTitle}>Hobbies</Text>
        {HOBBIES.map((hobby) => (
          <Text key={hobby} style={styles.listItem}>
            {"\u2022"} {hobby}
          </Text>
        ))}

        <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
        {/* Online image: explicit width and height are required */}
        <Image
          source={{ uri: "https://picsum.photos/300/200" }}
          style={styles.onlineImage}
        />
        <Text style={styles.caption}>Image loaded from a URL</Text>
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Justhine Leigh Garcia</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#2b2b2b",
  },

  // Header
  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    backgroundColor: "#2b2b2b",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60, // half of width/height = circle
    borderWidth: 3,
    borderColor: "#ffffff",
  },
  name: {
    marginTop: 12,
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  course: {
    marginTop: 4,
    fontSize: 14,
    color: "#cccccc",
  },

  // Body
  body: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  bodyContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222222",
    marginTop: 12,
    marginBottom: 6,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 20,
    color: "#444444",
    marginBottom: 8,
  },
  listItem: {
    fontSize: 14,
    color: "#444444",
    marginLeft: 8,
    marginVertical: 2,
  },
  onlineImage: {
    width: 300,
    height: 200,
    borderRadius: 12,
    marginTop: 4,
  },
  caption: {
    fontSize: 12,
    color: "#777777",
    marginTop: 6,
    marginBottom: 16,
  },

  // Footer
  footer: {
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2b2b2b",
  },
  footerText: {
    fontSize: 12,
    color: "#ffffff",
  },
});
