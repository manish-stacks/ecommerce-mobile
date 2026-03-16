import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

const ProductDetailsScreen = ({ route, navigation }: any) => {
  const { productId } = route.params;
  const product = PRODUCTS.find((p) => p.id === productId);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 18, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
            Product not found
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = async () => {
    if (!product.inStock) {
      Alert.alert('Out of Stock', 'This product is currently unavailable');
      return;
    }

    setIsAdding(true);
    try {
      addToCart(product, quantity);
      Alert.alert(
        'Added to Cart',
        `${quantity} x ${product.name} added to your cart`,
        [
          {
            text: 'Continue Shopping',
            onPress: () => {
              navigation.goBack();
            },
          },
          {
            text: 'Go to Cart',
            onPress: () => {
              navigation.navigate('Cart');
            },
          },
        ]
      );
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* Product Image Section */}
        <View
          style={{
            backgroundColor: '#F9FAFB',
            padding: 24,
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 300,
            position: 'relative',
          }}
        >
          <View style={{ width: 150, height: 150, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 80 }}>📦</Text>
          </View>

          {/* Badges */}
          {!product.inStock && (
            <View
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                backgroundColor: '#FEE2E2',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 6,
              }}
            >
              <Text style={{ fontSize: 12, fontFamily: 'Inter-SemiBold', color: '#DC2626' }}>
                Out of Stock
              </Text>
            </View>
          )}

          {discountPercentage > 0 && (
            <View
              style={{
                position: 'absolute',
                top: 16,
                left: 16,
                backgroundColor: '#EF4444',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 6,
              }}
            >
              <Text style={{ fontSize: 12, fontFamily: 'Inter-Bold', color: '#FFFFFF' }}>
                Save {discountPercentage}%
              </Text>
            </View>
          )}
        </View>

        {/* Product Info Section */}
        <View style={{ paddingHorizontal: 16, paddingTop: 24 }}>
          {/* Title */}
          <Text
            style={{
              fontSize: 24,
              fontFamily: 'Inter-Bold',
              color: '#1F2937',
              marginBottom: 12,
            }}
          >
            {product.name}
          </Text>

          {/* Rating */}
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 8 }}>
            <Text style={{ fontSize: 14, fontFamily: 'Inter-Regular', color: '#1F2937' }}>
              ⭐ {product.rating}
            </Text>
            <Text style={{ fontSize: 14, fontFamily: 'Inter-Regular', color: '#6B7280' }}>
              ({product.reviews} reviews)
            </Text>
          </View>

          {/* Price Section */}
          <View
            style={{
              backgroundColor: '#F9FAFB',
              padding: 16,
              borderRadius: 12,
              marginBottom: 24,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 12, marginBottom: 8 }}>
              <Text
                style={{
                  fontSize: 32,
                  fontFamily: 'Inter-Bold',
                  color: '#2563EB',
                }}
              >
                ${product.price.toFixed(2)}
              </Text>
              {product.originalPrice && (
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily: 'Inter-Regular',
                    color: '#9CA3AF',
                    textDecorationLine: 'line-through',
                  }}
                >
                  ${product.originalPrice.toFixed(2)}
                </Text>
              )}
            </View>
            <Text style={{ fontSize: 13, fontFamily: 'Inter-Regular', color: '#059669' }}>
              {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
            </Text>
          </View>

          {/* Description */}
          <View style={{ marginBottom: 24 }}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: 'Inter-SemiBold',
                color: '#1F2937',
                marginBottom: 8,
              }}
            >
              Description
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontFamily: 'Inter-Regular',
                color: '#6B7280',
                lineHeight: 22,
              }}
            >
              {product.description}
            </Text>
          </View>

          {/* Specifications */}
          {product.specs && Object.keys(product.specs).length > 0 && (
            <View style={{ marginBottom: 24 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: 'Inter-SemiBold',
                  color: '#1F2937',
                  marginBottom: 12,
                }}
              >
                Specifications
              </Text>
              {Object.entries(product.specs).map(([key, value]) => (
                <View
                  key={key}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    paddingVertical: 8,
                    borderBottomWidth: 1,
                    borderBottomColor: '#E5E7EB',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontFamily: 'Inter-Regular',
                      color: '#6B7280',
                      textTransform: 'capitalize',
                    }}
                  >
                    {key}
                  </Text>
                  <Text
                    style={{
                      fontSize: 14,
                      fontFamily: 'Inter-SemiBold',
                      color: '#1F2937',
                    }}
                  >
                    {value}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Quantity Selector */}
          <View style={{ marginBottom: 24 }}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: 'Inter-SemiBold',
                color: '#1F2937',
                marginBottom: 12,
              }}
            >
              Quantity
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 8,
                overflow: 'hidden',
              }}
            >
              <TouchableOpacity
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  backgroundColor: '#F9FAFB',
                }}
              >
                <Text style={{ fontSize: 18, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
                  −
                </Text>
              </TouchableOpacity>
              <Text
                style={{
                  flex: 1,
                  textAlign: 'center',
                  fontSize: 16,
                  fontFamily: 'Inter-SemiBold',
                  color: '#1F2937',
                }}
              >
                {quantity}
              </Text>
              <TouchableOpacity
                onPress={() => setQuantity(quantity + 1)}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  backgroundColor: '#F9FAFB',
                }}
              >
                <Text style={{ fontSize: 18, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Add to Cart Button (Fixed at bottom) */}
      <View
        style={{
          paddingHorizontal: 16,
          paddingVertical: 16,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
        }}
      >
        <TouchableOpacity
          onPress={handleAddToCart}
          disabled={isAdding || !product.inStock}
          style={{
            backgroundColor: product.inStock ? '#2563EB' : '#D1D5DB',
            paddingVertical: 14,
            borderRadius: 8,
            alignItems: 'center',
          }}
        >
          {isAdding ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={{ fontSize: 16, fontFamily: 'Inter-SemiBold', color: '#FFFFFF' }}>
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ProductDetailsScreen;
