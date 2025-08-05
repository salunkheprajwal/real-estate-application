// components/WishlistButton.tsx
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Heart } from 'lucide-react-native';

interface WishlistButtonProps {
  isInWishlist: boolean;
  onToggle: () => void;
  size?: number;
  className?: string;
}

export const WishlistButton: React.FC<WishlistButtonProps> = ({
  isInWishlist,
  onToggle,
  size = 24,
  className = "bg-white/90 rounded-full p-2",
}) => {
  return (
    <TouchableOpacity className={className} onPress={onToggle}>
      <Heart 
        size={size} 
        color={isInWishlist ? "#ef4444" : "#6b7280"} 
        fill={isInWishlist ? "#ef4444" : "transparent"} 
      />
    </TouchableOpacity>
  );
};
