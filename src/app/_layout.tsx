import "../global.css";
import { Slot } from "expo-router";
import React, { useState } from 'react';
import { View } from 'react-native';
import Footer from './Components/Footer'; 

export default function Layout() {
  const [activeTab, setActiveTab] = useState('Home');

  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <View style={{ flex: 1 }}>
      <Slot />
      <Footer activeTab={activeTab} onTabPress={handleTabPress} />
    </View>
  );
}