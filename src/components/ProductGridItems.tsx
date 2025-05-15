import { StyleSheet, Text, View,ScrollView,TouchableOpacity,Animated ,Image} from 'react-native'
import React,{useState} from 'react'
import {useNavigation} from '@react-navigation/native';
import {ChevronRight, X, ShoppingCart} from 'lucide-react-native';
const ProductGridItems = () => {
    const navigation = useNavigation();
    const [activeCategory, setActiveCategory] = useState('All');
    const [cartItems, setCartItems] = useState(0);
    const [showCartButton, setShowCartButton] = useState(false);
    const [cartButtonAnimation] = useState(new Animated.Value(0));
    const [cartQuantities, setCartQuantities] = useState({});
    const products = [
        {
          id: '1',
          name: 'Onion (Savala)',
          weight: '0.95 - 1.05 kg',
          price: '₹29',
          mrp: '₹40',
          discount: '27% OFF',
          image: require('../../assets/kitchen.png'),
          deliveryTime: '14 MINS',
          options: 2,
        },
        {
          id: '2',
          name: 'Nendran Banana (Nendrapazham)',
          weight: '500 g',
          price: '₹52',
          mrp: '₹71',
          discount: '26% OFF',
          image: require('../../assets/kitchen.png'),
          deliveryTime: '14 MINS',
          options: 0,
        },
        {
          id: '3',
          name: 'Hybrid Tomato 500 g (Thakkali)',
          weight: '500 g',
          price: '₹21',
          mrp: '₹28',
          discount: '25% OFF',
          image: require('../../assets/kitchen.png'),
          deliveryTime: '14 MINS',
          options: 0,
        },
        {
          id: '4',
          name: 'Yellaki Banana (Cheru Pazham)',
          weight: '500 - 550 g',
          price: '₹48',
          mrp: '₹63',
          discount: '23% OFF',
          image: require('../../assets/kitchen.png'),
          deliveryTime: '14 MINS',
          options: 0,
        },
        {
          id: '5',
          name: 'Yellaki Banana (Cheru Pazham)',
          weight: '500 - 550 g',
          price: '₹48',
          mrp: '₹63',
          discount: '23% OFF',
          image: require('../../assets/kitchen.png'),
          deliveryTime: '14 MINS',
          options: 0,
        },
        {
          id: '6',
          name: 'Yellaki Banana (Cheru Pazham)',
          weight: '500 - 550 g',
          price: '₹48',
          mrp: '₹63',
          discount: '23% OFF',
          image: require('../../assets/kitchen.png'),
          deliveryTime: '14 MINS',
          options: 0,
        },
      ];
      const handleAddToCart = productId => {
        setCartQuantities(prev => ({
          ...prev,
          [productId]: 1,
        }));
        setCartItems(prev => prev + 1);
    
        if (!showCartButton) {
          setShowCartButton(true);
          Animated.timing(cartButtonAnimation, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }).start();
        }
      };
    
      const handleIncrement = productId => {
        setCartQuantities(prev => ({
          ...prev,
          [productId]: prev[productId] + 1,
        }));
        setCartItems(prev => prev + 1);
      };
    
      const handleDecrement = productId => {
        setCartQuantities(prev => {
          const currentQty = prev[productId];
          const newQty = currentQty - 1;
          if (newQty <= 0) {
            const updated = {...prev};
            delete updated[productId];
            return updated;
          } else {
            return {...prev, [productId]: newQty};
          }
        });
        setCartItems(prev => (prev > 0 ? prev - 1 : 0));
      };
    
      const handleViewCart = () => {
        // Navigate to cart screen
        navigation.navigate('CartLineItems');
        console.log('Navigate to cart screen');
      };
  return (
  
       <View style={styles.productsContainer}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Products grid */}
            <View style={styles.productsGrid}>
              {products.map((product, index) => (
                <View key={product.id} style={styles.productCard}>
                  <Image source={product.image} style={styles.productImage} />

                  {!cartQuantities[product.id] ? (
                    <TouchableOpacity
                      style={styles.addButton}
                      onPress={() => handleAddToCart(product.id)}>
                      <Text style={styles.addButtonText}>ADD</Text>
                      {product.options > 0 && (
                        <Text style={styles.optionsText}>
                          {product.options} options
                        </Text>
                      )}
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.counterContainer}>
                      <TouchableOpacity
                        onPress={() => handleDecrement(product.id)}>
                        <Text style={styles.counterButton}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.counterValue}>
                        {cartQuantities[product.id]}
                      </Text>
                      <TouchableOpacity
                        onPress={() => handleIncrement(product.id)}>
                        <Text style={styles.counterButton}>+</Text>
                      </TouchableOpacity>
                    </View>
                  )}

                  <Text style={styles.productWeight}>{product.weight}</Text>
                  <Text style={styles.productName}>{product.name}</Text>

                  <View style={styles.deliveryRow}>
                    <View style={styles.deliveryBadge}>
                      <Text style={styles.deliveryTime}>
                        {product.deliveryTime}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.priceRow}>
                    <Text style={styles.discountText}>{product.discount}</Text>
                  </View>

                  <View style={styles.priceContainer}>
                    <Text style={styles.price}>{product.price}</Text>
                    <Text style={styles.mrp}>MRP {product.mrp}</Text>
                  </View>

                  {/* Recipe section */}
                  {index % 2 === 0 && (
                    <TouchableOpacity style={styles.recipeButton}>
                      <Text style={styles.recipeText}>See 30 recipes</Text>
                      <ChevronRight size={13} color="#000" />
                    </TouchableOpacity>
                  )}

                  {index % 2 !== 0 && (
                    <TouchableOpacity style={styles.recipeButton}>
                      <Text style={styles.recipeText}>See 19 recipes</Text>
                      <ChevronRight size={13} color="#000" />
                    </TouchableOpacity>
                  )}
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
  
  )
}

export default ProductGridItems

const styles = StyleSheet.create({
    productsContainer: {
        flex: 1,
      },
      productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        padding: 10,
      },
      productCard: {
        width: '48%',
        marginBottom: 20,
        padding: 10,
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F0F0F0',
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 4,
        // Shadow for Android
        elevation: 3,
      },
      productImage: {
        width: '100%',
        height: 120,
        resizeMode: 'contain',
        marginBottom: 10,
      },
      productWeight: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
        fontFamily:'OpenSans-Regular',
      },
      productName: {
        fontSize: 16,
        fontFamily:'OpenSans-Medium',
        marginBottom: 5,
       
      },
      deliveryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
      },
      deliveryBadge: {
        backgroundColor: '#9fcbfc',
        paddingHorizontal: 5,
        paddingVertical: 2,
        borderRadius: 4,
      },
      deliveryTime: {
        fontSize: 12,
        color: '#000',
        fontFamily:'OpenSans-Regular',
      },
      priceRow: {
        flexDirection: 'row',
        marginBottom: 4,
      },
      discountText: {
        fontSize: 14,
        color: 'green',
        fontFamily:'OpenSans-Bold',
      },
      priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      price: {
        fontSize: 18,
        fontFamily:'OpenSans-Bold',
        marginRight: 5,
      },
      mrp: {
        fontSize: 14,
        color: '#999',
        textDecorationLine: 'line-through',
        fontFamily:'OpenSans-Regular',
      },
      addButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#9fcbfc',
        borderRadius: 5,
        paddingVertical: 5,
        paddingHorizontal: 15,
        alignItems: 'center',
      },
      addButtonText: {
        color: '#000',
        fontFamily:'OpenSans-Medium',
      },
      optionsText: {
        fontSize: 10,
        color: '#666',
        fontFamily:'OpenSans-Regular',
      },
      recipeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#9fcbfc',
        borderRadius: 5,
        paddingVertical: 8,
        paddingHorizontal: 15,
        marginTop: 10,
        justifyContent: 'space-between',
      },
      recipeText: {
        color: '#000',
        fontSize: 12,
        fontFamily:'OpenSans-Regular',
      },
      viewCartContainer: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
      },
      viewCartButton: {
        flexDirection: 'row',
        backgroundColor: '#4b98ef',
        borderRadius: 30,
        paddingVertical: 12,
        paddingHorizontal: 20,
        // width: '90%',
        alignItems: 'center',
        justifyContent: 'space-between',
        // Shadow
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
      },
      cartContentLeft: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      cartItemCount: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
        marginHorizontal: 8,
      },
      viewCartText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
      },
      cartPlaceholder: {
        width: 28, // To ensure the text stays centered
      },
      counterContainer: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#4b98ef',
        borderRadius: 5,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 5,
      },
      counterButton: {
        fontSize: 16,
        fontWeight: 'bold',
        paddingHorizontal: 8,
        color: '#4b98ef',
      },
      counterValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#000',
      },
})