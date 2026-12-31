import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import * as Speech from 'expo-speech';

export default function App() {
  const [text, setText] = useState('');
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);

  const speak = () => {
    if (!text.trim()) return;

    Speech.stop();
    setPlaying(true);

    Speech.speak(text, {
      rate,
      pitch: 1,
      onDone: () => setPlaying(false),
      onStopped: () => setPlaying(false),
      onError: () => setPlaying(false),
    });
  };

  const stop = () => {
    Speech.stop();
    setPlaying(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#101014" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>
              VOX<Text style={styles.purple}>READ.</Text>
            </Text>
            <Text style={styles.subtitle}>YOUR WORDS, YOUR VOICE.</Text>
          </View>
          <Text style={styles.headerIcon}>◉</Text>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.heading}>Listen to your</Text>
          <Text style={styles.headingPurple}>words.</Text>
          <Text style={styles.description}>
            Turn anything you write into an audio experience.
          </Text>
        </View>

        <View style={styles.editor}>
          <View style={styles.editorHeader}>
            <Text style={styles.label}>YOUR TEXT</Text>
            <Text style={styles.counter}>{text.length} characters</Text>
          </View>

          <TextInput
            style={styles.input}
            multiline
            textAlignVertical="top"
            placeholder="Paste or type something you want to hear..."
            placeholderTextColor="#777783"
            value={text}
            onChangeText={setText}
          />

          <TouchableOpacity onPress={() => setText('')} style={styles.clear}>
            <Text style={styles.clearText}>Clear text</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.voiceCard}>
          <View style={styles.voiceIcon}>
            <Text style={styles.iconText}>◖</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.voiceTitle}>Android Voice</Text>
            <Text style={styles.voiceSubtitle}>
              Built-in system narrator · Free
            </Text>
          </View>
          <Text style={styles.free}>FREE</Text>
        </View>

        <View style={styles.speedSection}>
          <Text style={styles.label}>READING SPEED</Text>
          <View style={styles.speedRow}>
            <Text style={styles.speedValue}>{rate.toFixed(1)}x</Text>
            <View style={styles.speedButtons}>
              <TouchableOpacity
                style={styles.speedButton}
                onPress={() => setRate(Math.max(0.5, rate - 0.1))}>
                <Text style={styles.buttonText}>−</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.speedButton}
                onPress={() => setRate(Math.min(2, rate + 0.1))}>
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.playButton}
          onPress={playing ? stop : speak}>
          <Text style={styles.playText}>
            {playing ? '■   STOP READING' : '▶   START READING'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.aiButton}>
          <Text style={styles.aiText}>✧ EXPLORE AI NARRATORS</Text>
          <Text style={styles.coming}>COMING SOON</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          VOXREAD · MADE FOR THE LOVE OF READING
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101014',
  },
  content: {
    padding: 22,
    paddingTop: 32,
    paddingBottom: 45,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: 25,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  purple: {
    color: '#A78BFA',
  },
  subtitle: {
    color: '#777783',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 4,
  },
  headerIcon: {
    color: '#A78BFA',
    fontSize: 30,
  },
  welcome: {
    marginTop: 48,
    marginBottom: 28,
  },
  heading: {
    fontSize: 35,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  headingPurple: {
    fontSize: 35,
    fontWeight: '800',
    color: '#A78BFA',
  },
  description: {
    color: '#92929F',
    fontSize: 14,
    marginTop: 10,
    lineHeight: 21,
  },
  editor: {
    backgroundColor: '#1B1B23',
    borderRadius: 18,
    padding: 17,
    borderWidth: 1,
    borderColor: '#30303B',
  },
  editorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: '#A78BFA',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  counter: {
    color: '#777783',
    fontSize: 11,
  },
  input: {
    color: '#FFFFFF',
    fontSize: 16,
    minHeight: 155,
    marginTop: 17,
    lineHeight: 25,
  },
  clear: {
    alignSelf: 'flex-end',
    paddingTop: 10,
  },
  clearText: {
    color: '#A78BFA',
    fontSize: 12,
  },
  voiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1B1B23',
    borderRadius: 15,
    padding: 15,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#30303B',
  },
  voiceIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#33264F',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconText: {
    color: '#C4B5FD',
    fontSize: 24,
  },
  voiceTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  voiceSubtitle: {
    color: '#858592',
    fontSize: 11,
    marginTop: 5,
  },
  free: {
    color: '#A78BFA',
    fontSize: 10,
    fontWeight: '800',
  },
  speedSection: {
    marginTop: 25,
  },
  speedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  speedValue: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },
  speedButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  speedButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#252530',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 23,
  },
  playButton: {
    backgroundColor: '#9565EF',
    padding: 19,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 28,
  },
  playText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  },
  aiButton: {
    borderWidth: 1,
    borderColor: '#8054C9',
    borderRadius: 15,
    padding: 17,
    alignItems: 'center',
    marginTop: 14,
    backgroundColor: '#1C1727',
  },
  aiText: {
    color: '#C4B5FD',
    fontWeight: '800',
    fontSize: 12,
  },
  coming: {
    color: '#858092',
    fontSize: 9,
    marginTop: 7,
    letterSpacing: 1.5,
  },
  footer: {
    color: '#656570',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 35,
    letterSpacing: 1,
  },
});
