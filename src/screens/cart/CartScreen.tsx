import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Alert,
} from 'react-native';
import { useCart } from '../../context/CartContext';
import CartItemCard from '../../components/CartItemCard';

const CartScreen = ({ navigation }: any) => {
  const { cart, removeFromCart, getTotalPrice, getTotalItems } = useCart();

  const handleCheckout = () => {
    if (cart.items.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart before checkout');
      return;
    }
    navigation.navigate('Checkout');
  };

  const handleContinueShopping = () => {
    navigation.navigate('Home');
  };

  const renderCartItem = ({ item }: { item: any }) => (
    <CartItemCard
      item={item}
      onRemove={() => removeFromCart(item.product.id)}
    />
  );

  const renderHeader = () => (
    <View style={{ paddingHorizontal: 16, paddingVertical: 16 }}>
      <Text
        style={{
          fontSize: 24,
          fontFamily: 'Inter-Bold',
          color: '#1F2937',
          marginBottom: 4,
        }}
      >
        Shopping Cart
      </Text>
      <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
        {getTotalItems()} item{getTotalItems() !== 1 ? 's' : ''} in cart
      </Text>
    </View>
  );

  const renderFooter = () => (
    <View style={{ paddingHorizontal: 16, paddingVertical: 16, gap: 12 }}>
      {/* Order Summary */}
      <View
        style={{
          backgroundColor: '#F9FAFB',
          borderRadius: 12,
          padding: 16,
          gap: 12,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
            Subtotal
          </Text>
          <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
            ${getTotalPrice().toFixed(2)}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
            Shipping
          </Text>
          <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#059669' }}>
            Free
          </Text>
        </View>
        <View style={{ borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingTopVertical: 12 }} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 16, fontFamily: 'Inter-Bold', color: '#1F2937' }}>
            Total
          </Text>
          <Text style={{ fontSize: 18, fontFamily: 'Inter-Bold', color: '#2563EB' }}>
            ${getTotalPrice().toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Buttons */}
      <TouchableOpacity
        onPress={handleCheckout}
        disabled={cart.items.length === 0}
        style={{
          backgroundColor: cart.items.length === 0 ? '#D1D5DB' : '#2563EB',
          paddingVertical: 14,
          borderRadius: 8,
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <Text style={{ fontSize: 16, fontFamily: 'Inter-SemiBold', color: '#FFFFFF' }}>
          Proceed to Checkout
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleContinueShopping}
        style={{
          backgroundColor: '#F3F4F6',
          paddingVertical: 14,
          borderRadius: 8,
          alignItems: 'center',
        }}
      >
        <Text style={{ fontSize: 16, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
          Continue Shopping
        </Text>
      </TouchableOpacity>
    </View>
  );

  if (cart.items.length === 0) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 48, marginBottom: 16 }}>🛒</Text>
          <Text
            style={{
              fontSize: 20,
              fontFamily: 'Inter-Bold',
              color: '#1F2937',
              marginBottom: 8,
              textAlign: 'center',
            }}
          >
            Your Cart is Empty
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: '#6B7280',
              fontFamily: 'Inter-Regular',
              marginBottom: 24,
              textAlign: 'center',
            }}
          >
            Start adding items to your cart to get started
          </Text>
          <TouchableOpacity
            onPress={handleContinueShopping}
            style={{
              backgroundColor: '#2563EB',
              paddingVertical: 12,
              paddingHorizontal: 24,
              borderRadius: 8,
            }}
          >
            <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#FFFFFF' }}>
              Start Shopping
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <FlatList
        data={cart.items}
        keyExtractor={(item) => item.product.id}
        renderItem={renderCartItem}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        scrollEnabled={cart.items.length > 3}
      />
    </SafeAreaView>
  );
};

export default CartScreen;
