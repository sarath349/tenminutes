import React,{useRef,useState} from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity,
  Dimensions,
  Animated
} from 'react-native';
import { Home, ShoppingCart, Grid, Printer, LogIn, User } from 'lucide-react-native';
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';
// Bestsellers Component
const BestsellerSection = ({title,navigation}) => {
  const bestsellers = [
    {
      title: 'Vegetables & Fruits',
      items: [
        require('../../assets/fruit.png'),
        require('../../assets/fruit.png'),
      ],
      moreCount: 80
    },
    {
      title: 'Dairy, Bread & Eggs',
      items: [
        require('../../assets/eggs.png'),
        require('../../assets/eggs.png'),
      ],
      moreCount: 7
    },
    {
      title: 'Drinks & Juices',
      items: [
        require('../../assets/juice.png'),
        require('../../assets/juice.png'),
      ],
      moreCount: 79
    },
    {
      title: 'Drinks & Juices',
      items: [
        require('../../assets/juice.png'),
        require('../../assets/juice.png'),
      ],
      moreCount: 79
    },
    {
      title: 'Drinks & Juices',
      items: [
        require('../../assets/juice.png'),
        require('../../assets/juice.png'),
      ],
      moreCount: 79
    },
    {
      title: 'Drinks & Juices',
      items: [
        require('../../assets/juice.png'),
        require('../../assets/juice.png'),
      ],
      moreCount: 79
    },
    {
      title: 'Drinks & Juices',
      items: [
        require('../../assets/juice.png'),
        require('../../assets/juice.png'),
      ],
      moreCount: 79
    },
    
  ];

  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.bestsellersRow}>
        {bestsellers.map((category, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.bestsellerCard}
            
            onPress={()=>{navigation.navigate('CatagoryList')}}
          >
            <View style={styles.bestsellerItemsContainer}>
              {category.items.map((item, itemIndex) => (
                <Image 
                  key={itemIndex} 
                  source={item} 
                  style={styles.bestsellerImage} 
                />
              ))}
            </View>
            <Text style={styles.bestsellerTitle}>{category.title}</Text>
            <Text style={styles.moreItemsText}>
              +{category.moreCount} more
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// More Categories Component
const MoreCategoriesSection = () => {
  const categories = [
    {
      title: 'Chips & Namkeen',
      items: [
        require('../../assets/chips.png'),
        require('../../assets/chips.png'),
      ],
      moreCount: 180
    },
    {
      title: 'Oil, Ghee & Masala',
      items: [
        require('../../assets/oil.png'),
        require('../../assets/oil.png'),
      ],
      moreCount: 109
    },
    {
      title: 'Bakery & Biscuits',
      items: [
        require('../../assets/bakery.png'),
        require('../../assets/bakery.png'),
      ],
      moreCount: 71
    }
  ];

  return (
    <View style={styles.sectionContainer}>
      <View style={styles.bestsellersRow}>
        {categories.map((category, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.bestsellerCard}
          >
            <View style={styles.bestsellerItemsContainer}>
              {category.items.map((item, itemIndex) => (
                <Image 
                  key={itemIndex} 
                  source={item} 
                  style={styles.bestsellerImage} 
                />
              ))}
            </View>
            <Text style={styles.bestsellerTitle}>{category.title}</Text>
            <Text style={styles.moreItemsText}>
              +{category.moreCount} more
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// Grocery & Kitchen Section
const GroceryKitchenSection = () => {
  const groceryItems = [
    require('../../assets/kitchen.png'),
    require('../../assets/kitchen.png'),
    require('../../assets/kitchen.png'),
    require('../../assets/kitchen.png'),
  ];

  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Grocery & Kitchen</Text>
      <View style={styles.groceryContainer}>
        {groceryItems.map((item, index) => (
          <Image 
            key={index} 
            source={item} 
            style={styles.groceryImage} 
          />
        ))}
      </View>
    </View>
  );
};

// Bottom Navigation Component
const BottomNavigation = ({ navigation }) => {
  const navItems = [
    { icon: Home, label: 'Home' },
    { icon: ShoppingCart, label: 'Order Again' },
    { icon: Grid, label: 'Categories', route: 'Catagories' },
    { icon: User, label: 'Login', route: 'Profile' }, // Assuming you have a LoginScreen
  ];

  return (
    <View style={styles.bottomNavContainer}>
      {navItems.map((item, index) => (
        <TouchableOpacity 
          key={index} 
          style={styles.navItem}
          onPress={() => {
            if (item.route) {
              navigation.navigate(item.route);
            }
          }}
        >
          <item.icon size={24} color="#4b98ef" />
          <Text style={styles.navItemText}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const Catagories = () => {
  const navigation = useNavigation();
  const scrollY = useRef(new Animated.Value(0)).current;
  const [scrollOffset, setScrollOffset] = useState(0);
  const translateY = useRef(new Animated.Value(0)).current;

  const handleScroll = (event) => {
    const currentOffset = event.nativeEvent.contentOffset.y;
    const direction = currentOffset > scrollOffset ? 'down' : 'up';
    setScrollOffset(currentOffset);

    Animated.timing(translateY, {
      toValue: direction === 'down' ? 100 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <Header pageId={true} catagory={false}/>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <BestsellerSection title={'Bestseller'} navigation={navigation}/>
      </ScrollView>
      
      {/* Animated Bottom Navigation */}
      <Animated.View style={[styles.animatedBottomNav, { transform: [{ translateY }] }]}>
        <BottomNavigation navigation={navigation} />
      </Animated.View>
    </View>
  );
};

// Styles
const { width } = Dimensions.get('window');
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
    paddingBottom:150
  },
  sectionContainer: {
    marginVertical: 10,
   
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 15,
    marginBottom: 10,
    fontFamily:'OpenSans-Regular'
  },
  bestsellersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    flexWrap:'wrap',
    gap:10,
    
  },
  bestsellerCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    width: '30%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bestsellerItemsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  
  },
  bestsellerImage: {
    width: 40,
    height: 50,
    marginHorizontal: 5,
    resizeMode: 'contain',
    borderRadius:10
  },
  bestsellerTitle: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  moreItemsText: {
    fontSize: 10,
    color: '#888',
    marginTop: 5,
  },
  groceryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  groceryImage: {
    width: width / 4 - 20,
    height: width / 4 - 20,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  navItem: {
    alignItems: 'center',
  },
  navItemText: {
    fontSize: 10,
    marginTop: 5,
  },
  bottomNavContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
  },
  animatedBottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  
});

export default Catagories;