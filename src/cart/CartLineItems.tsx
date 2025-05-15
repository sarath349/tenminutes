import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {Minus, Plus, Clock} from 'lucide-react-native';
import {useNavigation} from '@react-navigation/native';
import Header from '../components/Header';
import PrimaryButton from '../components/PrimaryButton';
import ProductGridItems from '../components/ProductGridItems';
import BillDetails from '../components/BillDetails';
const CartLineItems = () => {
  const navigation = useNavigation();
  // Sample cart items
  const [cartItems, setCartItems] = useState([
    {
      id: '1',
      name: 'Onion',
      weight: '(0.95-1.05) kg',
      price: '₹29',
      originalPrice: '₹40',
      quantity: 1,
      image: require('../../assets/kitchen.png'),
    },
    {
      id: '2',
      name: 'Nendran Banana',
      weight: '500 g',
      price: '₹52',
      originalPrice: '₹71',
      quantity: 1,
      image: require('../../assets/kitchen.png'),
    },
  ]);
  // Functions to handle quantity changes
  const decreaseQuantity = (itemId: string) => {
    setCartItems(
      cartItems.map(item => {
        if (item.id === itemId && item.quantity > 1) {
          return {...item, quantity: item.quantity - 1};
        }
        return item;
      }),
    );
  };
  const handleLogin = () => {
    navigation.navigate('Login');
  };
  const increaseQuantity = (itemId: string) => {
    setCartItems(
      cartItems.map(item => {
        if (item.id === itemId) {
          return {...item, quantity: item.quantity + 1};
        }
        return item;
      }),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <Header title={'Cart'} share={true} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Ordering for someone else */}
        <View style={styles.orderingForSection}>
          <Text style={styles.orderingForText}>Ordering for someone else?</Text>
          <TouchableOpacity>
            <Text style={styles.addDetailsText}>Add details</Text>
          </TouchableOpacity>
        </View>

        {/* Delivery info */}
        <View style={styles.deliveryContainer}>
          <View style={styles.deliveryHeader}>
            <View style={styles.deliveryIconContainer}>
              <Clock size={24} color="#4b98ef" />
            </View>
            <View style={styles.deliveryInfo}>
              <Text style={styles.deliveryTitle}>Delivery in 10 minutes</Text>
              <Text style={styles.shipmentText}>
                Shipment of {cartItems.length} items
              </Text>
            </View>
          </View>

          {/* Cart items */}
          {cartItems.map(item => (
            <View key={item.id} style={styles.cartItemContainer}>
              <Image source={item.image} style={styles.cartItemImage} />
              <View style={styles.cartItemDetails}>
                <Text style={styles.cartItemName}>{item.name}</Text>
                <Text style={styles.cartItemWeight}>{item.weight}</Text>
              </View>
              <View style={styles.cartItemPriceContainer}>
                <View style={styles.quantityControl}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => decreaseQuantity(item.id)}>
                    <Minus size={18} color="#fff" />
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{item.quantity}</Text>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => increaseQuantity(item.id)}>
                    <Plus size={18} color="#fff" />
                  </TouchableOpacity>
                </View>
                <View style={styles.priceContainer}>
                  <Text style={styles.originalPrice}>{item.originalPrice}</Text>
                  <Text style={styles.currentPrice}>{item.price}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* You might also like */}
        <Text style={styles.recommendedTitle}>You might also like</Text>
        <ProductGridItems />
        <BillDetails />
      </ScrollView>
      <PrimaryButton title="Login to proceed" onPress={handleLogin} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shareText: {
    color: '#4b98ef',
    marginLeft: 4,
    fontWeight: '600',
  },
  orderingForSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 8,
    marginBottom: 8,
    borderRadius: 8,
    marginHorizontal: 12,
  },
  orderingForText: {
    fontSize: 16,
    fontFamily:'OpenSans-SemiBold',
    color: '#333',
  },
  addDetailsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4b98ef',
  },
  deliveryContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  deliveryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  deliveryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e8f5e9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  deliveryInfo: {
    flex: 1,
  },
  deliveryTitle: {
    fontSize: 18,
    fontFamily:'OpenSans-Bold',
    color: '#333',
  },
  shipmentText: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
    fontFamily:'OpenSans-Regular',
  },
  cartItemContainer: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  cartItemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  cartItemDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  cartItemName: {
    fontSize: 16,
    fontFamily:'OpenSans-Bold',
    marginBottom: 4,
  },
  cartItemWeight: {
    fontSize: 14,
    color: '#666',
    fontFamily:'OpenSans-Regular',
  },
  cartItemPriceContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4b98ef',
    borderRadius: 4,
    overflow: 'hidden',
  },
  quantityButton: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    color: '#fff',
    fontWeight: 'bold',
    paddingHorizontal: 12,
  },
  priceContainer: {
    alignItems: 'flex-end',
    marginTop: 8,
  },
  originalPrice: {
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
    fontFamily:'OpenSans-Regular',
  },
  currentPrice: {
    fontSize: 18,
    fontFamily:'OpenSans-Bold',
  },
  recommendedTitle:{
    marginLeft:10,
    fontWeight:'bold',
    fontSize:18
  }
});

export default CartLineItems;
