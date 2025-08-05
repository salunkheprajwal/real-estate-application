import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';
import {
  Search,
  Bell,
  Home,
  MapPin,
  Building,
  Hotel,
  Star,
  Heart,
  ChevronRight,
} from 'lucide-react-native';
import Footer from '../Components/Footer';

const { width } = Dimensions.get('window');

// Get status bar height
const getStatusBarHeight = () => {
  return Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 24;
};

interface Property {
  id: number;
  title: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  rating: number;
  reviews: number;
  image: string;
  forSale: boolean;
}

interface Category {
  name: string;
  icon: any;
}

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Home');
  const [selectedCategory, setSelectedCategory] = useState<string>('House');

  const categories: Category[] = [
    { name: 'House', icon: Home },
    { name: 'Villa', icon: Building },
    { name: 'Apart...', icon: Building },
    { name: 'Hotel', icon: Hotel },
  ];

  const properties: Property[] = [
    {
      id: 1,
      title: 'Whispering Pines Lakeview Estate',
      price: '$850,000',
      beds: 4,
      baths: 3,
      sqft: '7,500 sqft',
      rating: 4.9,
      reviews: 123,
      image:
        'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&h=250&fit=crop',
      forSale: true,
    },
    {
      id: 2,
      title: 'Modern Brick Estate',
      price: '$1,200,000',
      beds: 5,
      baths: 4,
      sqft: '8,200 sqft',
      rating: 4.8,
      reviews: 89,
      image:
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=250&fit=crop',
      forSale: true,
    },
  ];

  const CategoryIcon = ({
    iconComponent: IconComponent,
    isSelected,
  }: {
    iconComponent: any;
    isSelected: boolean;
  }) => <IconComponent size={24} color={isSelected ? '#10B981' : '#6B7280'} />;

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View
          className="bg-green-500 px-4 pb-6 rounded-b-3xl"
          style={{ paddingTop: getStatusBarHeight() + 16 }}
        >
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-white rounded-full items-center justify-center mr-3">
                <View className="w-8 h-8 bg-gray-300 rounded-full" />
              </View>
              <View>
                <Text className="text-white text-xs opacity-80">Good Morning</Text>
                <Text className="text-white font-semibold text-base">
                  Budiarto Siregar
                </Text>
              </View>
            </View>
            <View className="relative">
              <Bell size={24} color="white" />
              <View className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
            </View>
          </View>

          {/* Search Bar */}
          <View className="bg-white rounded-xl px-4 py-3 flex-row items-center">
            <Search size={20} color="#9CA3AF" />
            <TextInput
              placeholder="Search"
              className="flex-1 ml-3 text-gray-700 text-base"
              placeholderTextColor="#9CA3AF"
            />
            <View className="flex-row items-center ml-2">
              <MapPin size={16} color="#6B7280" />
              <Text className="text-sm text-gray-600 ml-1">Villa</Text>
            </View>
          </View>
        </View>

        {/* Category Pills */}
        <View className="px-4 py-6">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
            <View className="flex-row space-x-3">
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.name}
                  onPress={() => setSelectedCategory(category.name)}
                  className={`items-center p-3 rounded-xl min-w-[70px] ${
                    selectedCategory === category.name
                      ? 'bg-green-50 border-2 border-green-500'
                      : 'bg-gray-50 border-2 border-transparent'
                  }`}
                >
                  <CategoryIcon
                    iconComponent={category.icon}
                    isSelected={selectedCategory === category.name}
                  />
                  <Text
                    className={`text-xs mt-1 ${
                      selectedCategory === category.name
                        ? 'text-green-500 font-medium'
                        : 'text-gray-600'
                    }`}
                  >
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* All Category */}
          <TouchableOpacity className="flex-row items-center justify-between py-2">
            <Text className="text-gray-700 font-medium text-base">All Category</Text>
            <ChevronRight size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* Property Cards */}
        <View className="px-4 pb-20">
          {properties.map((property) => (
            <TouchableOpacity
              key={property.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-4 overflow-hidden"
            >
              <View className="relative">
                <Image
                  source={{ uri: property.image }}
                  className="w-full h-48"
                  resizeMode="cover"
                />
                {property.forSale && (
                  <View className="absolute top-3 left-3 bg-green-500 px-3 py-1 rounded-full flex-row items-center">
                    <View className="w-2 h-2 bg-white rounded-full mr-1" />
                    <Text className="text-white text-xs font-medium">For Sale</Text>
                  </View>
                )}
                <TouchableOpacity className="absolute top-3 right-3 w-8 h-8 bg-white bg-opacity-80 rounded-full items-center justify-center">
                  <Heart size={16} color="#6B7280" />
                </TouchableOpacity>
              </View>

              <View className="p-4">
                <Text className="font-semibold text-gray-900 text-base mb-1">
                  {property.title}
                </Text>
                <Text className="text-lg font-bold text-gray-900 mb-3">
                  {property.price}
                </Text>

                <View className="flex-row items-center justify-between mb-2">
                  <View className="flex-row items-center space-x-4">
                    <Text className="text-sm text-gray-600">{property.beds} Bed</Text>
                    <Text className="text-sm text-gray-600">{property.baths} Bath</Text>
                    <Text className="text-sm text-gray-600">{property.sqft}</Text>
                  </View>
                </View>

                <View className="flex-row items-center">
                  <Star size={16} color="#FCD34D" fill="#FCD34D" />
                  <Text className="text-sm text-gray-600 ml-1">
                    {property.rating} Rating ({property.reviews} review)
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      
    </View>
  );
};

export default Dashboard;
