import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>A little about Ember</Text>
        <Text style={styles.body}>
          Ember helps people take their first steps in coding with friendly, bite-sized challenges.
        </Text>
        <Text style={styles.body}>
          Group challenges and an AI tutor that offers hints, not answers, are part of the plan. For
          now, explore the challenges and edit the starter code; running code and AI hints are not
          available yet.
        </Text>
      </View>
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
});
