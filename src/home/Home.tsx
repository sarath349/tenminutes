// import React, { useRef, useState, useCallback } from 'react';
// import { 
//   View, 
//   Text, 
//   Image, 
//   ScrollView, 
//   StyleSheet, 
//   TouchableOpacity,
//   Dimensions,
//   Animated
// } from 'react-native';
// import { Home, ShoppingCart, Grid, User } from 'lucide-react-native';
// import { useNavigation } from '@react-navigation/native';
// import Header from '../components/Header';
// import Banner from '../components/Banners';

// // Constants
// const { width } = Dimensions.get('window');

// // Category Card Component
// const CategoryCard = ({ category, onPress }) => (
//   <TouchableOpacity 
//     style={styles.categoryCard}
//     onPress={onPress}
//     activeOpacity={0.7}
//   >
//     <View style={styles.categoryItemsContainer}>
//       {category.items.map((item, itemIndex) => (
//         <Image 
//           key={itemIndex} 
//           source={item} 
//           style={styles.categoryImage} 
//         />
//       ))}
//     </View>
//     <Text style={styles.categoryTitle} numberOfLines={2}>{category.title}</Text>
//     <Text style={styles.moreItemsText}>
//       +{category.moreCount} more
//     </Text>
//   </TouchableOpacity>
// );

// // Section Component
// const Section = ({ title, data, navigation, numColumns = 3 }) => (
//   <View style={styles.sectionContainer}>
//     {title && <Text style={styles.sectionTitle}>{title}</Text>}
//     <View style={[styles.categoriesRow, { gap: numColumns === 3 ? 10 : 15 }]}>
//       {data.map((category, index) => (
//         <CategoryCard
//           key={index}
//           category={category}
//           onPress={() => navigation.navigate('CatagoryList', { categoryId: index, title: category.title })}
//         />
//       ))}
//     </View>
//   </View>
// );

// // Bottom Navigation Component
// const BottomNavigation = ({ navigation }) => {
//   const navItems = [
//     { icon: Home, label: 'Home', route: 'HomeScreen' },
//     { icon: ShoppingCart, label: 'Order Again', route: 'OrderAgain' },
//     { icon: Grid, label: 'Categories', route: 'Catagories' },
//     { icon: User, label: 'Profile', route: 'Profile' },
//   ];

//   return (
//     <View style={styles.bottomNavContainer}>
//       {navItems.map((item, index) => (
//         <TouchableOpacity 
//           key={index} 
//           style={styles.navItem}
//           onPress={() => item.route && navigation.navigate(item.route)}
//           activeOpacity={0.7}
//         >
//           <item.icon size={24} color="#4b98ef" />
//           <Text style={styles.navItemText}>{item.label}</Text>
//         </TouchableOpacity>
//       ))}
//     </View>
//   );
// };

// const HomeScreen = () => {
//   const navigation = useNavigation();
//   const scrollY = useRef(new Animated.Value(0)).current;
//   const [scrollOffset, setScrollOffset] = useState(0);
//   const translateY = useRef(new Animated.Value(0)).current;

//   // Mock data - in a real app, this would be fetched from an API
//   const bestsellers = [
//     {
//       title: 'Vegetables & Fruits',
//       items: [
//         require('../../assets/fruit.png'),
//         require('../../assets/fruit.png'),
//       ],
//       moreCount: 80
//     },
//     {
//       title: 'Dairy, Bread & Eggs',
//       items: [
//         require('../../assets/eggs.png'),
//         require('../../assets/eggs.png'),
//       ],
//       moreCount: 7
//     },
//     {
//       title: 'Drinks & Juices',
//       items: [
//         require('../../assets/juice.png'),
//         require('../../assets/juice.png'),
//       ],
//       moreCount: 79
//     },
//     {
//       title: 'Snacks & Biscuits',
//       items: [
//         require('../../assets/juice.png'),
//         require('../../assets/juice.png'),
//       ],
//       moreCount: 65
//     },
//     {
//       title: 'Home Essentials',
//       items: [
//         require('../../assets/juice.png'),
//         require('../../assets/juice.png'),
//       ],
//       moreCount: 42
//     },
//     {
//       title: 'Personal Care',
//       items: [
//         require('../../assets/juice.png'),
//         require('../../assets/juice.png'),
//       ],
//       moreCount: 53
//     }
//   ];

//   const kitchenItems = [
//     {
//       title: 'Chips & Namkeen',
//       items: [
//         require('../../assets/chips.png'),
//         require('../../assets/chips.png'),
//       ],
//       moreCount: 180
//     },
//     {
//       title: 'Oil, Ghee & Masala',
//       items: [
//         require('../../assets/oil.png'),
//         require('../../assets/oil.png'),
//       ],
//       moreCount: 109
//     },
//     {
//       title: 'Bakery & Biscuits',
//       items: [
//         require('../../assets/bakery.png'),
//         require('../../assets/bakery.png'),
//       ],
//       moreCount: 71
//     }
//   ];

//   // Memoized scroll handler to prevent unnecessary re-renders
//   const handleScroll = useCallback(
//     Animated.event(
//       [{ nativeEvent: { contentOffset: { y: scrollY } } }],
//       { 
//         useNativeDriver: false,
//         listener: (event) => {
//           const currentOffset = event.nativeEvent.contentOffset.y;
//           const direction = currentOffset > scrollOffset ? 'down' : 'up';
//           setScrollOffset(currentOffset);
          
//           Animated.timing(translateY, {
//             toValue: direction === 'down' ? 100 : 0,
//             duration: 200,
//             useNativeDriver: true,
//           }).start();
//         }
//       }
//     ),
//     [scrollOffset, translateY]
//   );

//   return (
//     <View style={styles.container}>
//       <Header pageId={true} catagory={true} />
      
//       <ScrollView
//         style={styles.scrollView}
//         showsVerticalScrollIndicator={false}
//         onScroll={handleScroll}
//         scrollEventThrottle={16}
//       >
//         <Section title="Bestseller" data={bestsellers} navigation={navigation} />
//         <Section title="Grocery & Kitchen" data={kitchenItems} navigation={navigation} />
//         <Banner />
//         <Section title="Featured" data={bestsellers.slice(0, 3)} navigation={navigation} />
//         <Section title="Kitchen Essentials" data={kitchenItems} navigation={navigation} />
//       </ScrollView>
      
//       {/* Animated Bottom Navigation */}
//       <Animated.View 
//         style={[
//           styles.animatedBottomNav, 
//           { transform: [{ translateY }] }
//         ]}
//       >
//         <BottomNavigation navigation={navigation} />
//       </Animated.View>
//     </View>
//   );
// };

// // Styles
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   scrollView: {
//     flex: 1,
//     paddingBottom: 80
//   },
//   sectionContainer: {
//     marginVertical: 15,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     marginHorizontal: 15,
//     marginBottom: 10,
//     fontFamily: 'OpenSans-Medium'
//   },
//   categoriesRow: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     paddingHorizontal: 15,
//     justifyContent: 'flex-start',
//   },
//   categoryCard: {
//     backgroundColor: 'white',
//     borderRadius: 10,
//     padding: 10,
//     width: '30%',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//     marginBottom: 10,
//   },
//   categoryItemsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//   },
//   categoryImage: {
//     width: 40,
//     height: 50,
//     marginHorizontal: 5,
//     resizeMode: 'contain',
//     borderRadius: 10
//   },
//   categoryTitle: {
//     fontSize: 12,
//     textAlign: 'center',
//     fontFamily: 'OpenSans-Medium',
//     marginTop: 5,
//     height: 32, // Fixed height for two lines
//   },
//   moreItemsText: {
//     fontSize: 10,
//     color: '#888',
//     marginTop: 3,
//     fontFamily: 'OpenSans-Light'
//   },
//   bottomNavContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     backgroundColor: '#fff',
//     paddingVertical: 10,
//     borderTopWidth: 1,
//     borderTopColor: '#eee',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: -3 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 5,
//   },
//   navItem: {
//     alignItems: 'center',
//     paddingHorizontal: 15,
//     paddingVertical: 5,
//   },
//   navItemText: {
//     fontSize: 10,
//     marginTop: 5,
//     fontFamily: 'OpenSans-Medium'
//   },
//   animatedBottomNav: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: '#fff',
//   },
// });

// export default HomeScreen;


import React, { useRef, useState, useCallback } from 'react';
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
import { Home, ShoppingCart, Grid, User } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import Banner from '../components/Banners';

// Constants
const { width } = Dimensions.get('window');

/**
 * CategorySection Component - A reusable component for displaying category sections
 * Can be used for Bestsellers, Grocery & Kitchen, Featured, etc.
 */
const CategorySection = ({ title, data, navigation }) => {
  const handleCategoryPress = (category, index) => {
    navigation.navigate('CatagoryList', { 
      categoryId: index, 
      title: category.title,
      itemCount: category.moreCount
    });
  };

  return (
    <View style={styles.sectionContainer}>
      {title && <Text style={styles.sectionTitle}>{title}</Text>}
      <View style={styles.categoriesRow}>
        {data.map((category, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.categoryCard}
            onPress={() => handleCategoryPress(category, index)}
            activeOpacity={0.7}
          >
            <View style={styles.categoryItemsContainer}>
              {category.items.map((item, itemIndex) => (
                <Image 
                  key={itemIndex} 
                  source={item} 
                  style={styles.categoryImage} 
                />
              ))}
            </View>
            <Text style={styles.categoryTitle} numberOfLines={2}>
              {category.title}
            </Text>
            <Text style={styles.moreItemsText}>
              +{category.moreCount} more
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// Bottom Navigation Component
const BottomNavigation = ({ navigation }) => {
  const navItems = [
    { icon: Home, label: 'Home', route: 'HomeScreen' },
    { icon: ShoppingCart, label: 'Order Again', route: 'OrderAgain' },
    { icon: Grid, label: 'Categories', route: 'Catagories' },
    { icon: User, label: 'Profile', route: 'Profile' },
  ];

  return (
    <View style={styles.bottomNavContainer}>
      {navItems.map((item, index) => (
        <TouchableOpacity 
          key={index} 
          style={styles.navItem}
          onPress={() => item.route && navigation.navigate(item.route)}
          activeOpacity={0.7}
        >
          <item.icon size={24} color="#4b98ef" />
          <Text style={styles.navItemText}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const HomeScreen = () => {
  const navigation = useNavigation();
  const scrollY = useRef(new Animated.Value(0)).current;
  const [scrollOffset, setScrollOffset] = useState(0);
  const translateY = useRef(new Animated.Value(0)).current;

  // Mock data - in a real app, this would be fetched from an API
  const categories = {
    bestsellers: [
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
        title: 'Snacks & Biscuits',
        items: [
          require('../../assets/juice.png'),
          require('../../assets/juice.png'),
        ],
        moreCount: 65
      },
      {
        title: 'Home Essentials',
        items: [
          require('../../assets/juice.png'),
          require('../../assets/juice.png'),
        ],
        moreCount: 42
      },
      {
        title: 'Personal Care',
        items: [
          require('../../assets/juice.png'),
          require('../../assets/juice.png'),
        ],
        moreCount: 53
      }
    ],
    kitchen: [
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
    ],
    featured: [
      {
        title: 'Fresh Produce',
        items: [
          require('../../assets/fruit.png'),
          require('../../assets/fruit.png'),
        ],
        moreCount: 45
      },
      {
        title: 'Healthy Snacks',
        items: [
          require('../../assets/chips.png'),
          require('../../assets/chips.png'),
        ],
        moreCount: 32
      },
      {
        title: 'Premium Beverages',
        items: [
          require('../../assets/juice.png'),
          require('../../assets/juice.png'),
        ],
        moreCount: 28
      }
    ]
  };

  // Memoized scroll handler to prevent unnecessary re-renders
  const handleScroll = useCallback(
    Animated.event(
      [{ nativeEvent: { contentOffset: { y: scrollY } } }],
      { 
        useNativeDriver: false,
        listener: (event) => {
          const currentOffset = event.nativeEvent.contentOffset.y;
          const direction = currentOffset > scrollOffset ? 'down' : 'up';
          setScrollOffset(currentOffset);
          
          Animated.timing(translateY, {
            toValue: direction === 'down' ? 100 : 0,
            duration: 200,
            useNativeDriver: true,
          }).start();
        }
      }
    ),
    [scrollOffset, translateY]
  );

  return (
    <View style={styles.container}>
      <Header pageId={true} catagory={true} />
      
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <CategorySection title="Bestseller" data={categories.bestsellers} navigation={navigation} />
        <CategorySection title="Grocery & Kitchen" data={categories.kitchen} navigation={navigation} />
        <Banner />
        <CategorySection title="Featured" data={categories.featured} navigation={navigation} />
        <CategorySection title="Kitchen Essentials" data={categories.kitchen} navigation={navigation} />
      </ScrollView>
      
      {/* Animated Bottom Navigation */}
      <Animated.View 
        style={[
          styles.animatedBottomNav, 
          { transform: [{ translateY }] }
        ]}
      >
        <BottomNavigation navigation={navigation} />
      </Animated.View>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
    paddingBottom: 80
  },
  sectionContainer: {
    marginVertical: 15,
  },
  sectionTitle: {
    fontSize: 18,
    marginHorizontal: 15,
    marginBottom: 10,
    fontFamily: 'OpenSans-Bold'
  },
  categoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
    gap: 10,
  },
  categoryCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    width: '30%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 5,
  },
  categoryItemsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryImage: {
    width: 40,
    height: 50,
    marginHorizontal: 5,
    resizeMode: 'contain',
    borderRadius: 10
  },
  categoryTitle: {
    fontSize: 12,
    textAlign: 'center',
    fontFamily: 'OpenSans-Medium',
    marginTop: 5,
    height: 32,
  },
  moreItemsText: {
    fontSize: 10,
    color: '#888',
    marginTop: 3,
    fontFamily: 'OpenSans-Light'
  },
  bottomNavContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  navItem: {
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  navItemText: {
    fontSize: 10,
    marginTop: 5,
    fontFamily: 'OpenSans-Medium'
  },
  animatedBottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
  },
});

export default HomeScreen;