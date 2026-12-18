import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { CodeKeyboard } from '../../src/components/CodeKeyboard';
import { getChallenge } from '../../src/lib/challenges';

export default function ChallengeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const challenge = getChallenge(id);
  const [code, setCode] = useState(challenge?.starterCode ?? '');

  if (!challenge) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={styles.title}>Challenge not found</Text>
          <Text style={styles.body}>
            This challenge may have moved. Go back and choose another one.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: challenge.title }} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>
          {challenge.language} · {challenge.level}
        </Text>
        <Text style={styles.title}>{challenge.title}</Text>
        <Text style={styles.body}>{challenge.description}</Text>

        <Text accessibilityRole="header" style={styles.sectionTitle}>
          Your code
        </Text>
        <TextInput
          accessibilityLabel="Your code"
          multiline
          onChangeText={setCode}
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          style={styles.editor}
          textAlignVertical="top"
          value={code}
        />
        <CodeKeyboard onKeyPress={(key) => setCode((currentCode) => `${currentCode}${key}`)} />
        {/* TODO: Connect this placeholder to a tutor that offers hints, not completed answers. */}
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            Alert.alert(
              'Hints are coming soon',
              'The AI tutor is not available yet. Try reading the challenge description again.',
            )
          }
          style={({ pressed }) => [styles.hintButton, pressed && styles.hintButtonPressed]}
        >
          <Text style={styles.hintButtonText}>Hint</Text>
        </Pressable>
        {/* TODO: Add a reviewed, safe way to check code before offering a run button. */}
        <Text style={styles.note}>
          You can edit your code here, but running code is not available yet.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    gap: 16,
    padding: 20,
    paddingBottom: 36,
  },
  eyebrow: {
    color: '#536987',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  title: {
    color: '#183153',
    fontSize: 27,
    fontWeight: '700',
  },
  body: {
    color: '#46566b',
    fontSize: 16,
    lineHeight: 24,
  },
  sectionTitle: {
    color: '#183153',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  editor: {
    backgroundColor: '#172234',
    borderRadius: 12,
    color: '#f6f7fb',
    fontFamily: 'monospace',
    fontSize: 15,
    minHeight: 150,
    padding: 16,
  },
  hintButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#375fa5',
    borderRadius: 10,
    paddingHorizontal: 22,
    paddingVertical: 13,
  },
  hintButtonPressed: {
    backgroundColor: '#294c8c',
  },
  hintButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  note: {
    color: '#536174',
    fontSize: 13,
    lineHeight: 19,
  },
});
