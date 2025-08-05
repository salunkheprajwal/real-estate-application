import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'

export default function Account() {
  return (
    <ScrollView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row justify-between items-center px-6 pt-12 pb-6">
        <Text className="text-black text-2xl font-bold">My Profile</Text>
        <View className="flex-row space-x-4">
          <TouchableOpacity>
            <Ionicons name="search" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity className="relative">
            <Ionicons name="notifications" size={24} color="black" />
            <View className="absolute -top-1 -right-1 bg-red-500 rounded-full w-3 h-3" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="settings" size={24} color="black" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Profile Section */}
      <View className="mx-6 mb-6">
        <View className="flex-row items-center mb-4">
          <View className="w-16 h-16 bg-blue-600 rounded-full items-center justify-center mr-4">
            <Ionicons name="person" size={32} color="white" />
          </View>
          <View className="flex-1">
            <Text className="text-black text-lg font-semibold">Hello Sarah!</Text>
            <Text className="text-black text-sm">Premium membership expires in 15 days</Text>
          </View>
        </View>
        
        <View className="flex-row space-x-3">
          <TouchableOpacity className="bg-gray-700 px-6 py-3 rounded-full">
            <Text className="text-white font-medium">My Account</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-red-600 px-6 py-3 rounded-full">
            <Text className="text-white font-medium">Upgrade Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Action Cards */}
      <View className="flex-row mx-6 mb-8 space-x-3">
        <TouchableOpacity className="bg-red-600 rounded-2xl p-4 flex-1 items-center">
          <Ionicons name="heart" size={24} color="white" className="mb-2" />
          <Text className="text-white font-medium">Saved</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="bg-purple-600 rounded-2xl p-4 flex-1 items-center">
          <Ionicons name="eye" size={24} color="white" className="mb-2" />
          <Text className="text-white font-medium">Recently Viewed</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="bg-blue-600 rounded-2xl p-4 flex-1 items-center">
          <Ionicons name="home" size={24} color="white" className="mb-2" />
          <Text className="text-white font-medium">My Properties</Text>
        </TouchableOpacity>
      </View>

      {/* Browse Categories */}
      <View className="mx-6">
        <Text className="text-black text-lg font-semibold mb-4">Browse by Categories</Text>
        
        <TouchableOpacity className="flex-row items-center justify-between py-4 border-b border-gray-700">
          <View className="flex-row items-center">
            <Ionicons name="home-outline" size={24} color="black" className="mr-4" />
            <Text className="text-black text-base">Properties</Text>
          </View>
          <View className="flex-row items-center">
            <Text className="text-black mr-2">45</Text>
            <Ionicons name="chevron-forward" size={20} color="black" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center justify-between py-4 border-b border-gray-700">
          <View className="flex-row items-center">
            <Ionicons name="business-outline" size={24} color="black" className="mr-4" />
            <Text className="text-black text-base">Commercial</Text>
          </View>
          <View className="flex-row items-center">
            <Text className="text-black mr-2">12</Text>
            <Ionicons name="chevron-forward" size={20} color="black" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center justify-between py-4 border-b border-gray-700">
          <View className="flex-row items-center">
            <Ionicons name="key-outline" size={24} color="black" className="mr-4" />
            <Text className="text-black text-base">Rentals</Text>
          </View>
          <View className="flex-row items-center">
            <Text className="text-black mr-2">28</Text>
            <Ionicons name="chevron-forward" size={20} color="black" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center justify-between py-4 border-b border-gray-700">
          <View className="flex-row items-center">
            <Ionicons name="people-outline" size={24} color="black" className="mr-4" />
            <Text className="text-black text-base">Agents</Text>
          </View>
          <View className="flex-row items-center">
            <Text className="text-black mr-2">8</Text>
            <Ionicons name="chevron-forward" size={20} color="black" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center justify-between py-4">
          <View className="flex-row items-center">
            <Ionicons name="location-outline" size={24} color="black" className="mr-4" />
            <Text className="text-black text-base">Neighborhoods</Text>
          </View>
          <View className="flex-row items-center">
            <Text className="text-black mr-2">15</Text>
            <Ionicons name="chevron-forward" size={20} color="black" />
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}