// app/orders/[id].js
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const OrderDetails = () => {
  const { id, data } = useLocalSearchParams();
  const router       = useRouter();
  const orderData    = JSON.parse(data);

  // Calculate total amount
  const totalAmount = orderData.products.reduce((sum, product) => sum + product.price, 0);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color="#0096FF" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Order details for - {orderData.id}</Text>
          <Text style={[
            styles.orderStatus, 
            { color: orderData.status.toLowerCase() === 'approved' ? '#4CAF50' : '#000' }
          ]}>
            {orderData.status}
          </Text>
        </View>
      </View>

      {/* Product List */}
      <ScrollView style={styles.productList}>
        {orderData.products.map((product, index) => (
          <View key={index} style={styles.productCard}>
            <Image
              source={require('../assets/images/products/chicken.png')} 
              style={styles.productImage}
              defaultSource={require('../assets/images/products/meat.png')}
            />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productDescription}>2 Pack of Corn flakes</Text>
              <Text style={styles.productPrice}>₦{product.price.toLocaleString()}</Text>
            </View>
          </View>
        ))}
        
        {/* Order Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Payment Status</Text>
            <Text style={[
              styles.summaryValue,
              { color: orderData.status.toLowerCase() === 'approved' ? '#4CAF50' : '#000' }
            ]}>
              {orderData.status}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Date Paid</Text>
            <Text style={styles.summaryValue}>{orderData.date}</Text>
          </View>

          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalAmount}>₦{totalAmount.toLocaleString()}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
    paddingTop: 50, // Adjust for status bar
  },
  backButton: {
    padding: 4,
  },
  headerTextContainer: {
    flex: 1,
    marginLeft: 8,
  },
  headerTitle: {
    fontSize: 16,
    color: '#0096FF',
  },
  orderStatus: {
    fontSize: 14,
    marginTop: 2,
    fontWeight: '500',
  },
  productList: {
    flex: 1,
  },
  productCard: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: '500',
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
  summaryContainer: {
    padding: 16,
    backgroundColor: '#f9f9f9',
    marginTop: 16,
    marginBottom: 32,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default OrderDetails;