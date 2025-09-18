import React from 'react';
import { StyleSheet, View, ImageBackground, TouchableOpacity } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  const handlePress = () => {
    navigation.navigate('UserSelectionScreen');
  };

  return (
    <ImageBackground
      source={require('../../assets/images/welcome_background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <TouchableOpacity 
        style={styles.fullScreenButton} 
        onPress={handlePress} 
      >
        <View />
      </TouchableOpacity>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenButton: {
    ...StyleSheet.absoluteFillObject,
  },
});
