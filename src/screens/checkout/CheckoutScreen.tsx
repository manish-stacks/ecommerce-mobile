import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useCart } from '../../context/CartContext';

const CheckoutScreen = ({ navigation }: any) => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    paymentMethod: 'credit-card',
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = () => {
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.street ||
      !formData.city ||
      !formData.state ||
      !formData.zipCode ||
      !formData.country
    ) {
      Alert.alert('Error', 'Please fill in all fields');
      return false;
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);
    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Clear cart and navigate to confirmation
      clearCart();
      navigation.navigate('OrderConfirmation', {
        orderData: {
          orderId: Date.now().toString(),
          total: getTotalPrice(),
          itemCount: cart.items.length,
          address: `${formData.street}, ${formData.city}, ${formData.state}`,
        },
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to process order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* Order Summary */}
        <View style={{ paddingHorizontal: 16, paddingVertical: 16 }}>
          <Text
            style={{
              fontSize: 18,
              fontFamily: 'Inter-Bold',
              color: '#1F2937',
              marginBottom: 12,
            }}
          >
            Order Summary
          </Text>
          <View
            style={{
              backgroundColor: '#F9FAFB',
              borderRadius: 12,
              padding: 16,
              gap: 8,
            }}
          >
            {cart.items.map((item) => (
              <View key={item.product.id} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 13, fontFamily: 'Inter-Regular', color: '#6B7280' }}>
                  {item.quantity}x {item.product.name}
                </Text>
                <Text style={{ fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))}
            <View style={{ borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingTopVertical: 8 }} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 14, fontFamily: 'Inter-Bold', color: '#1F2937' }}>
                Total
              </Text>
              <Text style={{ fontSize: 16, fontFamily: 'Inter-Bold', color: '#2563EB' }}>
                ${getTotalPrice().toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        {/* Shipping Address */}
        <View style={{ paddingHorizontal: 16, paddingTop: 24, paddingBottom: 8 }}>
          <Text
            style={{
              fontSize: 18,
              fontFamily: 'Inter-Bold',
              color: '#1F2937',
              marginBottom: 16,
            }}
          >
            Shipping Address
          </Text>

          <View style={{ gap: 12 }}>
            <View>
              <Text style={{ fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 6 }}>
                Full Name
              </Text>
              <TextInput
                value={formData.fullName}
                onChangeText={(value) => handleInputChange('fullName', value)}
                placeholder="John Doe"
                placeholderTextColor="#D1D5DB"
                editable={!isProcessing}
                style={{
                  borderWidth: 1,
                  borderColor: '#D1D5DB',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  fontFamily: 'Inter-Regular',
                  color: '#1F2937',
                }}
              />
            </View>

            <View>
              <Text style={{ fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 6 }}>
                Email
              </Text>
              <TextInput
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
                placeholder="john@example.com"
                placeholderTextColor="#D1D5DB"
                keyboardType="email-address"
                editable={!isProcessing}
                style={{
                  borderWidth: 1,
                  borderColor: '#D1D5DB',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  fontFamily: 'Inter-Regular',
                  color: '#1F2937',
                }}
              />
            </View>

            <View>
              <Text style={{ fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 6 }}>
                Phone
              </Text>
              <TextInput
                value={formData.phone}
                onChangeText={(value) => handleInputChange('phone', value)}
                placeholder="+1 (555) 123-4567"
                placeholderTextColor="#D1D5DB"
                keyboardType="phone-pad"
                editable={!isProcessing}
                style={{
                  borderWidth: 1,
                  borderColor: '#D1D5DB',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  fontFamily: 'Inter-Regular',
                  color: '#1F2937',
                }}
              />
            </View>

            <View>
              <Text style={{ fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 6 }}>
                Street Address
              </Text>
              <TextInput
                value={formData.street}
                onChangeText={(value) => handleInputChange('street', value)}
                placeholder="123 Main Street"
                placeholderTextColor="#D1D5DB"
                editable={!isProcessing}
                style={{
                  borderWidth: 1,
                  borderColor: '#D1D5DB',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  fontFamily: 'Inter-Regular',
                  color: '#1F2937',
                }}
              />
            </View>

            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 6 }}>
                  City
                </Text>
                <TextInput
                  value={formData.city}
                  onChangeText={(value) => handleInputChange('city', value)}
                  placeholder="New York"
                  placeholderTextColor="#D1D5DB"
                  editable={!isProcessing}
                  style={{
                    borderWidth: 1,
                    borderColor: '#D1D5DB',
                    borderRadius: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 14,
                    fontFamily: 'Inter-Regular',
                    color: '#1F2937',
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 6 }}>
                  State
                </Text>
                <TextInput
                  value={formData.state}
                  onChangeText={(value) => handleInputChange('state', value)}
                  placeholder="NY"
                  placeholderTextColor="#D1D5DB"
                  editable={!isProcessing}
                  style={{
                    borderWidth: 1,
                    borderColor: '#D1D5DB',
                    borderRadius: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 14,
                    fontFamily: 'Inter-Regular',
                    color: '#1F2937',
                  }}
                />
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 6 }}>
                  ZIP Code
                </Text>
                <TextInput
                  value={formData.zipCode}
                  onChangeText={(value) => handleInputChange('zipCode', value)}
                  placeholder="10001"
                  placeholderTextColor="#D1D5DB"
                  editable={!isProcessing}
                  style={{
                    borderWidth: 1,
                    borderColor: '#D1D5DB',
                    borderRadius: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 14,
                    fontFamily: 'Inter-Regular',
                    color: '#1F2937',
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 6 }}>
                  Country
                </Text>
                <TextInput
                  value={formData.country}
                  onChangeText={(value) => handleInputChange('country', value)}
                  placeholder="United States"
                  placeholderTextColor="#D1D5DB"
                  editable={!isProcessing}
                  style={{
                    borderWidth: 1,
                    borderColor: '#D1D5DB',
                    borderRadius: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 14,
                    fontFamily: 'Inter-Regular',
                    color: '#1F2937',
                  }}
                />
              </View>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <View style={{ paddingHorizontal: 16, paddingTop: 24 }}>
          <Text
            style={{
              fontSize: 18,
              fontFamily: 'Inter-Bold',
              color: '#1F2937',
              marginBottom: 12,
            }}
          >
            Payment Method
          </Text>
          <TouchableOpacity
            disabled={isProcessing}
            style={{
              backgroundColor: '#F9FAFB',
              borderWidth: 1,
              borderColor: '#2563EB',
              borderRadius: 8,
              paddingHorizontal: 12,
              paddingVertical: 12,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <View
              style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                borderWidth: 2,
                borderColor: '#2563EB',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <View
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: '#2563EB',
                }}
              />
            </View>
            <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937', flex: 1 }}>
              Credit Card
            </Text>
            <Text style={{ fontSize: 14, color: '#6B7280' }}>💳</Text>
          </TouchableOpacity>
          <Text style={{ fontSize: 12, color: '#6B7280', fontFamily: 'Inter-Regular', marginTop: 8 }}>
            Your payment information is secure and encrypted
          </Text>
        </View>
      </ScrollView>

      {/* Place Order Button */}
      <View style={{ paddingHorizontal: 16, paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#E5E7EB' }}>
        <TouchableOpacity
          onPress={handlePlaceOrder}
          disabled={isProcessing}
          style={{
            backgroundColor: isProcessing ? '#D1D5DB' : '#2563EB',
            paddingVertical: 14,
            borderRadius: 8,
            alignItems: 'center',
          }}
        >
          {isProcessing ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={{ fontSize: 16, fontFamily: 'Inter-SemiBold', color: '#FFFFFF' }}>
              Place Order
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CheckoutScreen;
