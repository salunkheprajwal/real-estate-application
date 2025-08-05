import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Heart, 
  MapPin, 
  Home, 
  Trash2, 
  Bed, 
  Bath, 
  Square,
  Plus,
  X
} from 'lucide-react-native';

// TypeScript interfaces
interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  imageUrl: string;
  propertyType: 'apartment' | 'house' | 'condo' | 'villa';
  addedToWishlistAt: Date;
}

interface WishlistPageProps {
  navigation: any;
}

const WishlistPage: React.FC<WishlistPageProps> = ({ navigation }) => {
  const [wishlistProperties, setWishlistProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // Mock data for demonstration
  const mockWishlistData: Property[] = [
    {
      id: '1',
      title: 'Modern Downtown Apartment',
      price: 450000,
      location: 'Downtown, New York',
      bedrooms: 2,
      bathrooms: 2,
      area: 1200,
      imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
      propertyType: 'apartment',
      addedToWishlistAt: new Date('2024-01-15'),
    },
    {
      id: '2',
      title: 'Luxury Villa with Pool',
      price: 850000,
      location: 'Beverly Hills, CA',
      bedrooms: 4,
      bathrooms: 3,
      area: 2800,
      imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400',
      propertyType: 'villa',
      addedToWishlistAt: new Date('2024-01-10'),
    },
    {
      id: '3',
      title: 'Cozy Suburban House',
      price: 320000,
      location: 'Austin, TX',
      bedrooms: 3,
      bathrooms: 2,
      area: 1800,
      imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400',
      propertyType: 'house',
      addedToWishlistAt: new Date('2024-01-08'),
    },
  ];

  useEffect(() => {
    loadWishlistProperties();
  }, []);

  const loadWishlistProperties = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setWishlistProperties(mockWishlistData);
    } catch (error) {
      console.error('Error loading wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadWishlistProperties();
    setRefreshing(false);
  };

  const removeFromWishlist = (propertyId: string) => {
    Alert.alert(
      'Remove from Wishlist',
      'Are you sure you want to remove this property from your wishlist?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            setWishlistProperties(prev => 
              prev.filter(property => property.id !== propertyId)
            );
          },
        },
      ]
    );
  };

  const formatPrice = (price: number): string => {
    return `$${price.toLocaleString()}`;
  };

  const renderPropertyCard = (property: Property) => (
    <TouchableOpacity
      key={property.id}
      className="bg-white rounded-xl shadow-sm border border-gray-100 mb-4 overflow-hidden"
      onPress={() => navigation.navigate('PropertyDetails', { propertyId: property.id })}
    >
      <View className="relative">
        <Image
          source={{ uri: property.imageUrl }}
          className="w-full h-48"
          resizeMode="cover"
        />
        <TouchableOpacity
          className="absolute top-3 right-3 bg-white/90 rounded-full p-2"
          onPress={() => removeFromWishlist(property.id)}
        >
          <Heart size={20} color="#ef4444" fill="#ef4444" />
        </TouchableOpacity>
        <View className="absolute bottom-3 left-3 bg-black/70 px-3 py-1 rounded-full flex-row items-center">
          <Home size={14} color="white" />
          <Text className="text-white text-sm font-medium ml-1">
            {property.propertyType.charAt(0).toUpperCase() + property.propertyType.slice(1)}
          </Text>
        </View>
      </View>
      
      <View className="p-4">
        <View className="flex-row justify-between items-start mb-2">
          <Text className="text-lg font-bold text-gray-900 flex-1" numberOfLines={2}>
            {property.title}
          </Text>
          <TouchableOpacity
            className="ml-2 p-1"
            onPress={() => removeFromWishlist(property.id)}
          >
            <Trash2 size={18} color="#9ca3af" />
          </TouchableOpacity>
        </View>
        
        <Text className="text-2xl font-bold text-blue-600 mb-2">
          {formatPrice(property.price)}
        </Text>
        
        <View className="flex-row items-center mb-3">
          <MapPin size={16} color="#6b7280" />
          <Text className="text-gray-600 text-sm flex-1 ml-1" numberOfLines={1}>
            {property.location}
          </Text>
        </View>
        
        <View className="flex-row justify-between items-center border-t border-gray-100 pt-3">
          <View className="flex-row space-x-4">
            <View className="flex-row items-center">
              <Bed size={16} color="#6b7280" />
              <Text className="text-gray-900 font-medium text-sm ml-1">
                {property.bedrooms}
              </Text>
              <Text className="text-gray-500 text-sm ml-1">bed</Text>
            </View>
            <View className="flex-row items-center">
              <Bath size={16} color="#6b7280" />
              <Text className="text-gray-900 font-medium text-sm ml-1">
                {property.bathrooms}
              </Text>
              <Text className="text-gray-500 text-sm ml-1">bath</Text>
            </View>
            <View className="flex-row items-center">
              <Square size={16} color="#6b7280" />
              <Text className="text-gray-900 font-medium text-sm ml-1">
                {property.area.toLocaleString()}
              </Text>
              <Text className="text-gray-500 text-sm ml-1">sqft</Text>
            </View>
          </View>
          
          <Text className="text-gray-400 text-xs">
            Added {property.addedToWishlistAt.toLocaleDateString()}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View className="flex-1 justify-center items-center px-6 py-12">
      <View className="bg-gray-100 rounded-full p-6 mb-4">
        <Heart size={48} color="#9ca3af" />
      </View>
      <Text className="text-xl font-bold text-gray-900 mb-2 text-center">
        Your Wishlist is Empty
      </Text>
      <Text className="text-gray-600 text-center mb-6 leading-relaxed">
        Start browsing properties and add your favorites to see them here.
      </Text>
      <TouchableOpacity
        className="bg-blue-600 px-6 py-3 rounded-xl flex-row items-center"
        onPress={() => navigation.navigate('Search')}
      >
        <Plus size={18} color="white" />
        <Text className="text-white font-semibold ml-2">Browse Properties</Text>
      </TouchableOpacity>
    </View>
  );

  const renderHeader = () => (
    <View className="flex-row justify-between items-center px-6 py-4 bg-white border-b border-gray-100">
      <View>
        <Text className="text-2xl font-bold text-gray-900">Wishlist</Text>
        {wishlistProperties.length > 0 && (
          <Text className="text-gray-600">
            {wishlistProperties.length} propert{wishlistProperties.length === 1 ? 'y' : 'ies'} saved
          </Text>
        )}
      </View>
      {wishlistProperties.length > 0 && (
        <TouchableOpacity
          className="bg-gray-100 px-4 py-2 rounded-lg flex-row items-center"
          onPress={() => {
            Alert.alert(
              'Clear Wishlist',
              'Are you sure you want to remove all properties from your wishlist?',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Clear All',
                  style: 'destructive',
                  onPress: () => setWishlistProperties([]),
                },
              ]
            );
          }}
        >
          <X size={16} color="#374151" />
          <Text className="text-gray-700 font-medium ml-1">Clear All</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        {renderHeader()}
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#2563eb" />
          <Text className="text-gray-600 mt-4">Loading your wishlist...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {renderHeader()}
      
      {wishlistProperties.length === 0 ? (
        renderEmptyState()
      ) : (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 16 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {wishlistProperties.map(renderPropertyCard)}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default WishlistPage;
