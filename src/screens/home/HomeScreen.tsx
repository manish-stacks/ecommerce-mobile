import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { PRODUCTS, searchProducts } from '../../data/products';
import { Product } from '../../types';
import ProductCard from '../../components/ProductCard';

const HomeScreen = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      // Reset search when screen is focused
      setSearchQuery('');
      setProducts(PRODUCTS);
    }, [])
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setProducts(PRODUCTS);
    } else {
      setProducts(searchProducts(query));
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API refresh
    await new Promise((resolve) => setTimeout(resolve, 500));
    setProducts(PRODUCTS);
    setSearchQuery('');
    setIsRefreshing(false);
  };

  const handleProductPress = (productId: string) => {
    navigation.navigate('ProductDetails', { productId });
  };

  const renderHeader = () => (
    <View style={{ paddingHorizontal: 16, paddingVertical: 16, backgroundColor: '#FFFFFF' }}>
      {/* Logo/Title */}
      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontSize: 28, fontFamily: 'Inter-Bold', color: '#1F2937' }}>
          ShopHub
        </Text>
        <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular', marginTop: 4 }}>
          Discover amazing products
        </Text>
      </View>

      {/* Search Bar */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#F3F4F6',
          borderRadius: 8,
          paddingHorizontal: 12,
          height: 48,
        }}
      >
        <Text style={{ fontSize: 18, marginRight: 8 }}>🔍</Text>
        <TextInput
          value={searchQuery}
          onChangeText={handleSearch}
          placeholder="Search products..."
          placeholderTextColor="#9CA3AF"
          style={{
            flex: 1,
            fontSize: 16,
            fontFamily: 'Inter-Regular',
            color: '#1F2937',
          }}
        />
      </View>

      {/* Featured Banner */}
      <View
        style={{
          backgroundColor: '#2563EB',
          borderRadius: 12,
          padding: 16,
          marginTop: 20,
          marginBottom: 4,
        }}
      >
        <Text style={{ fontSize: 18, fontFamily: 'Inter-Bold', color: '#FFFFFF', marginBottom: 4 }}>
          Summer Sale
        </Text>
        <Text style={{ fontSize: 14, color: '#DBEAFE', fontFamily: 'Inter-Regular' }}>
          Up to 50% off on selected items
        </Text>
      </View>

      {/* Section Title */}
      <View style={{ marginTop: 24, marginBottom: 12 }}>
        <Text
          style={{
            fontSize: 18,
            fontFamily: 'Inter-SemiBold',
            color: '#1F2937',
          }}
        >
          {searchQuery ? 'Search Results' : 'Featured Products'}
        </Text>
        <Text style={{ fontSize: 13, color: '#6B7280', fontFamily: 'Inter-Regular', marginTop: 4 }}>
          {products.length} product{products.length !== 1 ? 's' : ''} found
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
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={['#2563EB']}
          />
        }
        ListEmptyComponent={
          <View style={{ alignItems: 'center', paddingVertical: 40 }}>
            <Text style={{ fontSize: 18, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 8 }}>
              No products found
            </Text>
            <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
              Try adjusting your search query
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
