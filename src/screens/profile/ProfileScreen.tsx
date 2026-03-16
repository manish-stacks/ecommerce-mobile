import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  FlatList,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Order {
  id: string;
  total: number;
  itemCount: number;
  date: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
}

const ProfileScreen = ({ navigation }: any) => {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [])
  );

  const loadOrders = async () => {
    try {
      const savedOrders = await AsyncStorage.getItem('user_orders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Logout',
        onPress: async () => {
          await logout();
        },
        style: 'destructive',
      },
    ]);
  };

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Profile editing coming soon');
  };

  const renderOrderItem = ({ item }: { item: Order }) => (
    <View
      style={{
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#1F2937', marginBottom: 4 }}>
          Order #{item.id.slice(-8)}
        </Text>
        <Text style={{ fontSize: 12, color: '#6B7280', fontFamily: 'Inter-Regular', marginBottom: 2 }}>
          {item.itemCount} item{item.itemCount !== 1 ? 's' : ''}
        </Text>
        <Text style={{ fontSize: 12, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
          {new Date(item.date).toLocaleDateString()}
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={{ fontSize: 14, fontFamily: 'Inter-Bold', color: '#2563EB', marginBottom: 4 }}>
          ${item.total.toFixed(2)}
        </Text>
        <View
          style={{
            backgroundColor:
              item.status === 'delivered'
                ? '#DBEAFE'
                : item.status === 'shipped'
                  ? '#FEF3C7'
                  : item.status === 'confirmed'
                    ? '#D1FAE5'
                    : '#FEE2E2',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 4,
          }}
        >
          <Text
            style={{
              fontSize: 11,
              fontFamily: 'Inter-SemiBold',
              color:
                item.status === 'delivered'
                  ? '#0369A1'
                  : item.status === 'shipped'
                    ? '#92400E'
                    : item.status === 'confirmed'
                      ? '#065F46'
                      : '#991B1B',
              textTransform: 'capitalize',
            }}
          >
            {item.status}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* User Profile Card */}
        <View style={{ paddingHorizontal: 16, paddingVertical: 16 }}>
          <View
            style={{
              backgroundColor: '#F9FAFB',
              borderRadius: 12,
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 16,
            }}
          >
            {/* Avatar */}
            <View
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: '#2563EB',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 24 }}>👤</Text>
            </View>

            {/* User Info */}
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 18, fontFamily: 'Inter-Bold', color: '#1F2937', marginBottom: 4 }}>
                {user?.name || 'Guest'}
              </Text>
              <Text style={{ fontSize: 13, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
                {user?.email || 'No email'}
              </Text>
            </View>
          </View>
        </View>

        {/* Account Section */}
        <View style={{ paddingHorizontal: 16, paddingTop: 24, paddingBottom: 8 }}>
          <Text
            style={{
              fontSize: 16,
              fontFamily: 'Inter-SemiBold',
              color: '#1F2937',
              marginBottom: 12,
            }}
          >
            Account
          </Text>

          <TouchableOpacity
            onPress={handleEditProfile}
            style={{
              backgroundColor: '#FFFFFF',
              borderWidth: 1,
              borderColor: '#E5E7EB',
              borderRadius: 8,
              paddingHorizontal: 16,
              paddingVertical: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Text style={{ fontSize: 18 }}>✏️</Text>
              <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
                Edit Profile
              </Text>
            </View>
            <Text style={{ fontSize: 16, color: '#9CA3AF' }}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor: '#FFFFFF',
              borderWidth: 1,
              borderColor: '#E5E7EB',
              borderRadius: 8,
              paddingHorizontal: 16,
              paddingVertical: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Text style={{ fontSize: 18 }}>🔐</Text>
              <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
                Change Password
              </Text>
            </View>
            <Text style={{ fontSize: 16, color: '#9CA3AF' }}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Orders Section */}
        <View style={{ paddingHorizontal: 16, paddingTop: 24, paddingBottom: 8 }}>
          <Text
            style={{
              fontSize: 16,
              fontFamily: 'Inter-SemiBold',
              color: '#1F2937',
              marginBottom: 12,
            }}
          >
            Recent Orders ({orders.length})
          </Text>

          {orders.length > 0 ? (
            <FlatList
              data={orders.slice(0, 5)}
              renderItem={renderOrderItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          ) : (
            <View
              style={{
                backgroundColor: '#F9FAFB',
                borderRadius: 8,
                padding: 16,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 14, color: '#6B7280', fontFamily: 'Inter-Regular' }}>
                No orders yet
              </Text>
              <Text style={{ fontSize: 12, color: '#9CA3AF', fontFamily: 'Inter-Regular', marginTop: 4 }}>
                Start shopping to see your orders here
              </Text>
            </View>
          )}
        </View>

        {/* Support Section */}
        <View style={{ paddingHorizontal: 16, paddingTop: 24, paddingBottom: 8 }}>
          <Text
            style={{
              fontSize: 16,
              fontFamily: 'Inter-SemiBold',
              color: '#1F2937',
              marginBottom: 12,
            }}
          >
            Support
          </Text>

          <TouchableOpacity
            style={{
              backgroundColor: '#FFFFFF',
              borderWidth: 1,
              borderColor: '#E5E7EB',
              borderRadius: 8,
              paddingHorizontal: 16,
              paddingVertical: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Text style={{ fontSize: 18 }}>❓</Text>
              <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
                Help Center
              </Text>
            </View>
            <Text style={{ fontSize: 16, color: '#9CA3AF' }}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor: '#FFFFFF',
              borderWidth: 1,
              borderColor: '#E5E7EB',
              borderRadius: 8,
              paddingHorizontal: 16,
              paddingVertical: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Text style={{ fontSize: 18 }}>📧</Text>
              <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#1F2937' }}>
                Contact Us
              </Text>
            </View>
            <Text style={{ fontSize: 16, color: '#9CA3AF' }}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View style={{ paddingHorizontal: 16, paddingTop: 32 }}>
          <TouchableOpacity
            onPress={handleLogout}
            style={{
              backgroundColor: '#FEE2E2',
              borderWidth: 1,
              borderColor: '#FECACA',
              borderRadius: 8,
              paddingVertical: 14,
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 16, fontFamily: 'Inter-SemiBold', color: '#DC2626' }}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
