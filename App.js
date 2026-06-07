import React from 'react';
import { SafeAreaView, StyleSheet, Text, View, Image } from 'react-native';
import WelcomeCard from './components/WelcomeCard';
import { colors } from './styles/colors';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* TODO #1: Custom welcome message - COMPLETED */}
        <Text style={styles.title}>Sup! My First React Native App ??</Text>
        
        {/* TODO #3: Custom image - COMPLETED */}
        <Image
          source={{ uri: 'https://picsum.photos/200/200' }}
          style={styles.logo}
        />
        
        <WelcomeCard />
        
        {/* TODO #4: Additional text component - COMPLETED */}
        <Text style={styles.subtitle}>
          Just learning how to build mobile apps!{'\n'}
          One line of code at a time ??
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 20,
    textAlign: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text,
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 24,
  },
});
