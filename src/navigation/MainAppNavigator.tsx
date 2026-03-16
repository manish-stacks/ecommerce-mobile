import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';

import HomeScreen from '../screens/home/HomeScreen';
import CategoriesScreen from '../screens/categories/CategoriesScreen';
import CartScreen from '../screens/cart/CartScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import ProductDetailsScreen from '../screens/products/ProductDetailsScreen';
import CheckoutScreen from '../screens/checkout/CheckoutScreen';
import OrderConfirmationScreen from '../screens/checkout/OrderConfirmationScreen';

import { useCart } from '../context/CartContext';
import { BottomTabParamList } from '../types';

const Tab = createBottomTabNavigator<BottomTabParamList>();
const HomeStack = createNativeStackNavigator();
const CategoryStack = createNativeStackNavigator();
const CartStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();

const HomeStackNavigator = () => (
  <HomeStack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <HomeStack.Screen name="HomeScreen" component={HomeScreen} />
    <HomeStack.Screen
      name="ProductDetails"
      component={ProductDetailsScreen}
      options={{
        headerShown: true,
        headerTitle: '',
        headerTintColor: '#1F2937',
      }}
    />
  </HomeStack.Navigator>
);

const CategoryStackNavigator = () => (
  <CategoryStack.Navigator
    screenOptions={{
      headerShown: true,
      headerTitle: 'Categories',
      headerTintColor: '#1F2937',
      headerTitleStyle: {
        fontFamily: 'Inter-SemiBold',
        fontSize: 18,
      },
    }}
  >
    <CategoryStack.Screen name="CategoriesScreen" component={CategoriesScreen} />
    <CategoryStack.Screen
      name="ProductDetails"
      component={ProductDetailsScreen}
      options={{
        headerTitle: '',
      }}
    />
  </CategoryStack.Navigator>
);

const CartStackNavigator = () => (
  <CartStack.Navigator
    screenOptions={{
      headerShown: true,
      headerTitle: 'Shopping Cart',
      headerTintColor: '#1F2937',
      headerTitleStyle: {
        fontFamily: 'Inter-SemiBold',
        fontSize: 18,
      },
    }}
  >
    <CartStack.Screen name="CartScreen" component={CartScreen} />
    <CartStack.Screen
      name="Checkout"
      component={CheckoutScreen}
      options={{
        headerTitle: 'Checkout',
      }}
    />
    <CartStack.Screen
      name="OrderConfirmation"
      component={OrderConfirmationScreen}
      options={{
        headerShown: false,
      }}
    />
  </CartStack.Navigator>
);

const ProfileStackNavigator = () => (
  <ProfileStack.Navigator
    screenOptions={{
      headerShown: true,
      headerTitle: 'Profile',
      headerTintColor: '#1F2937',
      headerTitleStyle: {
        fontFamily: 'Inter-SemiBold',
        fontSize: 18,
      },
    }}
  >
    <ProfileStack.Screen name="ProfileScreen" component={ProfileScreen} />
  </ProfileStack.Navigator>
);

const TabIcon = ({ label, focused }: { label: string; focused: boolean }) => (
  <View style={{ alignItems: 'center', justifyContent: 'center', gap: 4 }}>
    <Text style={{ fontSize: 20 }}>{getIcon(label)}</Text>
    <Text
      style={{
        fontSize: 11,
        fontFamily: 'Inter-Regular',
        color: focused ? '#2563EB' : '#6B7280',
      }}
    >
      {label}
    </Text>
  </View>
);

const getIcon = (label: string) => {
  const icons: Record<string, string> = {
    Home: '🏠',
    Categories: '📁',
    Cart: '🛒',
    Profile: '👤',
  };
  return icons[label] || '•';
};

const MainAppNavigator = () => {
  const { getTotalItems } = useCart();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E7EB',
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 70,
        },
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="Home" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoryStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="Categories" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center', gap: 4 }}>
              <View>
                <Text style={{ fontSize: 20 }}>🛒</Text>
                {getTotalItems() > 0 && (
                  <View
                    style={{
                      position: 'absolute',
                      top: -6,
                      right: -6,
                      backgroundColor: '#EF4444',
                      borderRadius: 10,
                      width: 20,
                      height: 20,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Text
                      style={{
                        color: '#FFFFFF',
                        fontSize: 12,
                        fontFamily: 'Inter-Bold',
                      }}
                    >
                      {getTotalItems()}
                    </Text>
                  </View>
                )}
              </View>
              <Text
                style={{
                  fontSize: 11,
                  fontFamily: 'Inter-Regular',
                  color: focused ? '#2563EB' : '#6B7280',
                }}
              >
                Cart
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="Profile" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
};

export default MainAppNavigator;
