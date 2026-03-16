import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { CATEGORIES, getProductsByCategory } from '../../data/products';
import { Product } from '../../types';
import ProductCard from '../../components/ProductCard';

const CategoriesScreen = ({ navigation }: any) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [products, setProducts] = useState<Product[]>(getProductsByCategory('all'));

  useFocusEffect(
    useCallback(() => {
      // Reset to 'all' category when screen is focused
      setSelectedCategory('all');
      setProducts(getProductsByCategory('all'));
    }, [])
  );

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setProducts(getProductsByCategory(categoryId));
  };

  const handleProductPress = (productId: string) => {
    navigation.navigate('ProductDetails', { productId });
  };

  const renderCategoryButton = ({ item }: { item: (typeof CATEGORIES)[0] }) => (
    <TouchableOpacity
      onPress={() => handleCategorySelect(item.id)}
      style={{
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginHorizontal: 6,
        backgroundColor: selectedCategory === item.id ? '#2563EB' : '#F3F4F6',
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
      }}
    >
      <Text style={{ fontSize: 16 }}>{item.icon}</Text>
      <Text
        style={{
          fontSize: 13,
          fontFamily: 'Inter-SemiBold',
          color: selectedCategory === item.id ? '#FFFFFF' : '#1F2937',
        }}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderHeader = () => (
    <View style={{ paddingVertical: 16, gap: 16 }}>
      {/* Section Title */}
      <View style={{ paddingHorizontal: 16 }}>
        <Text
          style={{
            fontSize: 24,
            fontFamily: 'Inter-Bold',
            color: '#1F2937',
            marginBottom: 4,
          }}
        >
          Categories
        </Text>
        <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
          Browse by category
        </Text>
      </View>

      {/* Category List */}
      <FlatList
        data={CATEGORIES}
        renderItem={renderCategoryButton}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 10 }}
        scrollEnabled={true}
      />

      {/* Results Info */}
      <View style={{ paddingHorizontal: 16 }}>
        <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
          {products.length} Product{products.length !== 1 ? 's' : ''} in{' '}
          {CATEGORIES.find((c) => c.id === selectedCategory)?.name || 'All'}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{
          paddingHorizontal: 16,
          marginBottom: 16,
          gap: 12,
        }}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => handleProductPress(item.id)}
            style={{ flex: 1 }}
          />
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', paddingVertical: 40 }}>
            <Text
              style={{
                fontSize: 18,
                fontFamily: 'Inter-SemiBold',
                color: '#1F2937',
                marginBottom: 8,
              }}
            >
              No products found
            </Text>
            <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
              Try selecting a different category
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default CategoriesScreen;
