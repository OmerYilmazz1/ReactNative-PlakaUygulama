import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { View, StyleSheet, SectionList , Text } from 'react-native';
import Navigator from './components/Navigator';


export default function App() {
  return (
    <NavigationContainer>
      <Navigator/>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({});
