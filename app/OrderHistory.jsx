// app/orders/index.js
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Dimensions } from 'react-native';
import { Link, router } from 'expo-router';
import { AntDesign, Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get("window");
const OrderHistory = () => {
  // Mock data - replace with your actual data source
  const orders = [
    {
      id: '#244545',
      date: 'Aug 13 2024',
      amount: 3982.5,
      status: 'in progress',
      products: [
        { id: 1, name: 'Product 1', price: 1500, quantity: 1 },
        { id: 2, name: 'Product 2', price: 2482.5, quantity: 1 },
      ]
    },
    {
      id: '#214545',
      date: 'Aug 13 2024',
      amount: 43982.5,
      status: 'approved',
      products: [
        { id: 3, name: 'Product 3', price: 25000, quantity: 1 },
        { id: 4, name: 'Product 4', price: 18482.5, quantity: 1 },
      ]
    },
    // Add more orders as needed
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'in progress':
        return '#FFB800';
      case 'approved':
        return '#4CAF50';
      case 'decline':
        return '#FF0000';
      default:
        return '#000000';
    }
  };

  const renderOrder = ({ item }) => (
    <Link
      href={{
        pathname: "/OrderDetails",
        params: { id: item.id, data: JSON.stringify(item) }
      }}
      asChild
    >
      <TouchableOpacity style={styles.orderCard}>
        <View style={styles.orderIconContainer}>
          <Ionicons name="cube-outline" size={24} color="#666" />
        </View>
        <View style={styles.orderInfo}>
          <Text style={styles.orderId}>{item.id}</Text>
          <Text style={styles.orderDate}>{item.date}</Text>
        </View>
        <View style={styles.orderDetails}>
          <Text style={styles.orderAmount}>₦{item.amount.toLocaleString()}</Text>
          <Text style={[styles.orderStatus, { color: getStatusColor(item.status) }]}>
            {item.status}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <AntDesign name="arrowleft" size={24} color="black" />
      </TouchableOpacity>
        <Text style={styles.title}>Order History</Text>
      </View>
      <FlatList
        data={orders}
        renderItem={renderOrder}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    marginTop:50
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    justifyContent:'space-between',
    alignItems: 'center',
    flexDirection:'row',
    width: width * 0.99
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 16,
  },
  orderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0096FF',
  },
  orderDate: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  orderDetails: {
    alignItems: 'flex-end',
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  orderStatus: {
    fontSize: 14,
    marginTop: 4,
    textTransform: 'capitalize',
  },
});

export default OrderHistory;