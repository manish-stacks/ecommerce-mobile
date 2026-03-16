import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CartItem } from '../types';
import { useCart } from '../context/CartContext';

interface CartItemCardProps {
  item: CartItem;
  onRemove: () => void;
}

const CartItemCard: React.FC<CartItemCardProps> = ({ item, onRemove }) => {
  const { updateQuantity } = useCart();

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.product.id, item.quantity - 1);
    }
  };

  const handleIncrement = () => {
    updateQuantity(item.product.id, item.quantity + 1);
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginHorizontal: 16,
        marginBottom: 12,
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        gap: 12,
      }}
    >
      {/* Product Image Placeholder */}
      <View
        style={{
          width: 80,
          height: 80,
          backgroundColor: '#E5E7EB',
          borderRadius: 8,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={{ fontSize: 32 }}>📦</Text>
      </View>

      {/* Product Info */}
      <View style={{ flex: 1, justifyContent: 'space-between' }}>
        {/* Name and Price */}
        <View style={{ marginBottom: 8 }}>
          <Text
            numberOfLines={2}
            style={{
              fontSize: 13,
              fontFamily: 'Inter-SemiBold',
              color: '#1F2937',
              marginBottom: 4,
            }}
          >
            {item.product.name}
          </Text>
          <Text
            style={{
              fontSize: 12,
              fontFamily: 'Inter-Regular',
              color: '#6B7280',
            }}
          >
            ${item.product.price.toFixed(2)} each
          </Text>
        </View>

        {/* Quantity Controls */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            backgroundColor: '#FFFFFF',
            borderRadius: 6,
            borderWidth: 1,
            borderColor: '#E5E7EB',
            overflow: 'hidden',
            width: 100,
          }}
        >
          <TouchableOpacity
            onPress={handleDecrement}
            style={{
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          >
            <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
              −
            </Text>
          </TouchableOpacity>
          <Text
            style={{
              flex: 1,
              textAlign: 'center',
              fontSize: 12,
              fontFamily: 'Inter-SemiBold',
              color: '#1F2937',
            }}
          >
            {item.quantity}
          </Text>
          <TouchableOpacity
            onPress={handleIncrement}
            style={{
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          >
            <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
              +
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Right Column - Price and Remove */}
      <View
        style={{
          justifyContent: 'space-between',
          alignItems: 'flex-end',
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontFamily: 'Inter-Bold',
            color: '#2563EB',
          }}
        >
          ${(item.product.price * item.quantity).toFixed(2)}
        </Text>
        <TouchableOpacity
          onPress={onRemove}
          style={{
            paddingHorizontal: 8,
            paddingVertical: 4,
            backgroundColor: '#FEE2E2',
            borderRadius: 4,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              fontFamily: 'Inter-SemiBold',
              color: '#DC2626',
            }}
          >
            Remove
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CartItemCard;
