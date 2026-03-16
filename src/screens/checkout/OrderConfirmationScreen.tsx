import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Animated,
} from 'react-native';

const OrderConfirmationScreen = ({ route, navigation }: any) => {
  const { orderData } = route.params;
  const scaleAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 8,
    }).start();
  }, []);

  const handleContinueShopping = () => {
    navigation.navigate('Home');
  };

  const handleViewOrders = () => {
    navigation.navigate('Profile');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 }}>
        {/* Success Icon */}
        <Animated.View
          style={{
            transform: [{ scale: scaleAnim }],
            marginBottom: 32,
          }}
        >
          <View
            style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              backgroundColor: '#DBEAFE',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 50 }}>✓</Text>
          </View>
        </Animated.View>

        {/* Order Confirmation Message */}
        <Text
          style={{
            fontSize: 28,
            fontFamily: 'Inter-Bold',
            color: '#1F2937',
            marginBottom: 12,
            textAlign: 'center',
          }}
        >
          Order Confirmed!
        </Text>

        <Text
          style={{
            fontSize: 16,
            color: '#6B7280',
            fontFamily: 'Inter-Regular',
            textAlign: 'center',
            marginBottom: 32,
            lineHeight: 24,
          }}
        >
          Your order has been successfully placed. We'll send you a confirmation email shortly.
        </Text>

        {/* Order Details */}
        <View
          style={{
            backgroundColor: '#F9FAFB',
            borderRadius: 12,
            padding: 20,
            width: '100%',
            marginBottom: 32,
            gap: 12,
          }}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
              Order ID
            </Text>
            <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
              #{orderData.orderId.slice(-8)}
            </Text>
          </View>

          <View
            style={{
              borderTopWidth: 1,
              borderTopColor: '#E5E7EB',
              paddingTopVertical: 12,
            }}
          />

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
              Total Amount
            </Text>
            <Text style={{ fontSize: 16, fontFamily: 'Inter-Bold', color: '#2563EB' }}>
              ${orderData.total.toFixed(2)}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
              Number of Items
            </Text>
            <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
              {orderData.itemCount} item{orderData.itemCount !== 1 ? 's' : ''}
            </Text>
          </View>

          <View
            style={{
              borderTopWidth: 1,
              borderTopColor: '#E5E7EB',
              paddingTopVertical: 12,
            }}
          />

          <View>
            <Text style={{ fontSize: 12, color: '#6B7280', fontFamily: 'Inter-Regular', marginBottom: 4 }}>
              Shipping Address
            </Text>
            <Text style={{ fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
              {orderData.address}
            </Text>
          </View>
        </View>

        {/* Info Box */}
        <View
          style={{
            backgroundColor: '#DBEAFE',
            borderRadius: 8,
            padding: 12,
            width: '100%',
            marginBottom: 32,
          }}
        >
          <Text style={{ fontSize: 13, color: '#0369A1', fontFamily: 'Inter-SemiBold', marginBottom: 4 }}>
            📦 Expected Delivery
          </Text>
          <Text style={{ fontSize: 13, color: '#0369A1', fontFamily: 'Inter-Regular' }}>
            Your order will be delivered within 3-5 business days
          </Text>
        </View>

        {/* Action Buttons */}
        <TouchableOpacity
          onPress={handleViewOrders}
          style={{
            backgroundColor: '#2563EB',
            paddingVertical: 14,
            borderRadius: 8,
            alignItems: 'center',
            width: '100%',
            marginBottom: 12,
          }}
        >
          <Text style={{ fontSize: 16, fontFamily: 'Inter-SemiBold', color: '#FFFFFF' }}>
            View Orders
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleContinueShopping}
          style={{
            backgroundColor: '#F3F4F6',
            paddingVertical: 14,
            borderRadius: 8,
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Text style={{ fontSize: 16, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
            Continue Shopping
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OrderConfirmationScreen;
