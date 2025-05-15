import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar
} from 'react-native';
import { Receipt, ShoppingBag, Truck, ChevronsRight, FileInput } from 'lucide-react-native';

const BillDetails = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f7f7f7" />
      
      <View style={styles.card}>
        <Text style={styles.title}>Bill details</Text>
        
        <View style={styles.row}>
          <View style={styles.leftContainer}>
            <Receipt size={20} color="#444" />
            <Text style={styles.itemLabel}>Items total</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={styles.savedText}>Saved ₹15</Text>
            <Text style={styles.originalPrice}>₹63</Text>
            <Text style={styles.price}>₹48</Text>
          </View>
        </View>
        
        <View style={styles.separator} />
        
        <View style={styles.row}>
          <View style={styles.leftContainer}>
            <ShoppingBag size={18} color="#444" />
            <Text style={styles.itemLabel}>Handling charge</Text>
          </View>
          <Text style={styles.price}>₹2</Text>
        </View>
        
        <View style={styles.separator} />
        
        <View style={styles.row}>
          <View style={styles.leftContainer}>
            <Truck size={18} color="#444" />
            <Text style={styles.itemLabel}>Delivery charge</Text>
          </View>
          <Text style={styles.price}>₹25</Text>
        </View>
        
        <Text style={styles.freeDeliveryText}>
          Shop for ₹51 more to get FREE delivery
        </Text>
        
        <View style={styles.totalRow}>
          <Text style={styles.grandTotal}>Grand total</Text>
          <Text style={styles.grandTotalPrice}>₹75</Text>
        </View>
      </View>
      
      <TouchableOpacity style={styles.gstCard}>
        <View style={styles.gstLeft}>
          <View style={styles.gstIconContainer}>
            <FileInput size={24} color="#2962ff" />
          </View>
          <View>
            <Text style={styles.gstTitle}>Add GSTIN</Text>
            <Text style={styles.gstSubtitle}>
              Claim GST input credit up to 28% on your order
            </Text>
          </View>
        </View>
        <ChevronsRight size={28} color="#666" />
      </TouchableOpacity>
      
      <View style={styles.policyCard}>
        <Text style={styles.policyTitle}>Cancellation Policy</Text>
        <Text style={styles.policyText}>
          Orders cannot be cancelled once packed for delivery. In case of unexpected delays, a refund will be provided, if applicable.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemLabel: {
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
  },
  savedText: {
    fontSize: 14,
    color: '#4CAF50',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 16,
    color: '#888',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 8,
  },
  freeDeliveryText: {
    color: '#ff6d00',
    fontSize: 15,
    marginTop: 4,
    marginBottom: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  grandTotal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  grandTotalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  gstCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  gstLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gstIconContainer: {
    backgroundColor: '#e6efff',
    width: 48,
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  gstTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  gstSubtitle: {
    fontSize: 14,
    color: '#666',
    width: 220,
  },
  policyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  policyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  policyText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#555',
  },
});

export default BillDetails;