import { Link } from 'expo-router';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { getChallenges } from '../src/lib/challenges';

export default function HomeScreen() {
  const challenges = getChallenges();

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        contentContainerStyle={styles.content}
        data={challenges}
        keyExtractor={(challenge) => challenge.id}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.eyebrow}>LEARN AT YOUR OWN PACE</Text>
            <Text style={styles.title}>Small steps. Real code.</Text>
            <Text style={styles.description}>
              Choose a challenge and practise one idea at a time.
            </Text>
            <Link href="/about" asChild>
              <Pressable accessibilityRole="button" style={styles.aboutLink}>
                <Text style={styles.aboutText}>About Ember</Text>
              </Pressable>
            </Link>
          </View>
        }
        renderItem={({ item }) => (
          <Link href={`/challenge/${item.id}`} asChild>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            >
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDescription}>{item.description}</Text>
              </View>
              <Text style={styles.level}>{item.level}</Text>
            </Pressable>
          </Link>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    gap: 14,
    padding: 20,
    paddingBottom: 36,
  },
  header: {
    gap: 10,
    marginBottom: 12,
  },
  eyebrow: {
    color: '#536987',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  title: {
    color: '#183153',
    fontSize: 30,
    fontWeight: '700',
  },
  description: {
    color: '#46566b',
    fontSize: 16,
    lineHeight: 23,
  },
  aboutLink: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
  aboutText: {
    color: '#375fa5',
    fontSize: 15,
    fontWeight: '600',
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e1e6ef',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    padding: 16,
  },
  cardPressed: {
    backgroundColor: '#eef3fa',
  },
  cardText: {
    flex: 1,
    gap: 6,
  },
  cardTitle: {
    color: '#183153',
    fontSize: 18,
    fontWeight: '700',
  },
  cardDescription: {
    color: '#536174',
    fontSize: 14,
    lineHeight: 20,
  },
  level: {
    color: '#375fa5',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
});
