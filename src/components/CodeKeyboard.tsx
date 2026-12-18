import { Pressable, StyleSheet, Text, View } from 'react-native';

const keys = ['(', ')', '{', '}', '[', ']', ';', ':', '"', "'", '=', '<', '>'];

type CodeKeyboardProps = {
  onKeyPress: (key: string) => void;
};

export function CodeKeyboard({ onKeyPress }: CodeKeyboardProps) {
  return (
    <View accessibilityLabel="Code keys" style={styles.container}>
      {keys.map((key) => (
        <Pressable
          accessibilityLabel={`Insert ${key}`}
          accessibilityRole="button"
          key={key}
          onPress={() => onKeyPress(key)}
          style={({ pressed }) => [styles.key, pressed && styles.keyPressed]}
        >
          <Text style={styles.keyText}>{key}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
    paddingVertical: 12,
  },
  key: {
    alignItems: 'center',
    backgroundColor: '#e8edf5',
    borderRadius: 8,
    minWidth: 42,
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  keyPressed: {
    backgroundColor: '#cbd8ed',
  },
  keyText: {
    color: '#183153',
    fontSize: 17,
    fontWeight: '600',
  },
});
