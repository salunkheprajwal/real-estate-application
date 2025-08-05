// components/PropertyCard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { 
  Heart, 
  MapPin, 
  Trash2, 
  Bed, 
  Bath, 
  Square,
  Home 
} from 'lucide-react-native';

// Define the Property type if not imported from elsewhere
export interface Property {
  id: string;
  imageUrl: string;
  title: string;
  price: number;
  location: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  addedToWishlistAt: Date;
}

interface PropertyCardProps {
  property: Property;
  onPress: () => void;
  onRemove: (id: string) => void;
  showRemoveButton?: boolean;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onPress,
  onRemove,
  showRemoveButton = true,
}) => {
  const formatPrice = (price: number): string => {
    return `$${price.toLocaleString()}`;
  };

  return (
    <TouchableOpacity
      className="bg-white rounded-xl shadow-sm border border-gray-100 mb-4 overflow-hidden"
      onPress={onPress}
    >
      <View className="relative">
        <Image
          source={{ uri: property.imageUrl }}
          className="w-full h-48"
          resizeMode="cover"
        />
        {showRemoveButton && (
          <TouchableOpacity
            className="absolute top-3 right-3 bg-white/90 rounded-full p-2"
            onPress={() => onRemove(property.id)}
          >
            <Heart size={20} color="#ef4444" fill="#ef4444" />
          </TouchableOpacity>
        )}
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
          {showRemoveButton && (
            <TouchableOpacity
              className="ml-2 p-1"
              onPress={() => onRemove(property.id)}
            >
              <Trash2 size={18} color="#9ca3af" />
            </TouchableOpacity>
          )}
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
};
