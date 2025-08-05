import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { Search, Heart, Home } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface FooterProps {
  activeTab: string;
  onTabPress: (tab: string) => void;
}

const TabIcon: React.FC<{ iconName: string; isSelected: boolean }> = ({ iconName, isSelected }) => {
  const color = isSelected ? '#10B981' : '#9CA3AF';

  switch (iconName) {
    case 'Home':
      return <Home size={20} color={color} />;
    case 'Explore':
      return <Search size={20} color={color} />;
    case 'Wishlist':
      return <Heart size={20} color={color} />;
    case 'Account':
      return (
        <View
          style={{
            width: 20,
            height: 20,
            backgroundColor: '#D1D5DB',
            borderRadius: 999,
          }}
        />
      );
    default:
      return null;
  }
};

const Footer: React.FC<FooterProps> = ({ activeTab, onTabPress }) => {
  const router = useRouter();

  const handleTabPress = (tab: string) => {
    onTabPress(tab);
    
    // Handle navigation based on tab
    switch (tab) {
      case 'Home':
        router.push('/');
        break;
      case 'Explore':
        router.push('/explore');
        break;
      case 'Wishlist':
        router.push('../screens/WishlistPage');
        break;
      case 'Account':
        router.push('../screens/Account');
        break;
      default:
        break;
    }
  };

  return (
    <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: '#E5E7EB' }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 8 }}>
        {['Home', 'Explore', 'Wishlist', 'Account'].map((tab) => (
          <TouchableOpacity key={tab} onPress={() => handleTabPress(tab)} style={{ alignItems: 'center', paddingVertical: 4, paddingHorizontal: 12 }}>
            <TabIcon iconName={tab} isSelected={activeTab === tab} />
            <Text style={{ marginTop: 4, fontSize: 10, color: activeTab === tab ? '#10B981' : '#9CA3AF' }}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View
        style={{
          width: 128,
          height: 4,
          backgroundColor: 'black',
          borderRadius: 999,
          alignSelf: 'center',
          marginBottom: 6,
        }}
      />
    </View>
  );
};

export default Footer;