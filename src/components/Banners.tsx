import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';

const { width } = Dimensions.get('window');

const Banner = () => {
  // For automatic scrolling animation
  const scrollX = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef(null);
  
  // Banner items data
  const bannerItems = [
    {
      id: '1',
      backgroundColor: '#96D6D9', // Light teal background
      title: 'Discover the Jockey range',
      subtitle: 'Get innerwear, towels and more',
      buttonText: 'Shop now',
      image: require('../../assets/juice.png'), // Replace with your actual image path
      // logo: require('../../assets/juice.png'), // Replace with your actual logo path
    },
    {
      id: '2',
      backgroundColor: '#85C7FF', // Light blue background
      title: 'Summer collection',
      subtitle: 'Explore our entire range',
      buttonText: 'Shop now',
      image: require('../../assets/juice.png'), // Replace with your actual image path
      logo: null,
    },
    {
      id: '3',
      backgroundColor: '#FFA587', // Light orange background
      title: 'New arrivals',
      subtitle: 'Refresh your wardrobe',
      buttonText: 'Shop now',
      image: require('../../assets/juice.png'), // Replace with your actual image path
      logo: null,
    },
  ];

  // Auto-scroll animation
  useEffect(() => {
    let scrollPosition = 0;
    
    const autoScroll = () => {
      scrollPosition += width;
      if (scrollPosition >= width * bannerItems.length) {
        scrollPosition = 0;
      }
      
      if (scrollViewRef.current) {
        scrollViewRef.current.scrollTo({
          x: scrollPosition,
          animated: true,
        });
      }
    };

    // Scroll every 3 seconds
    const intervalId = setInterval(autoScroll, 3000);
    
    return () => clearInterval(intervalId);
  }, [bannerItems.length]);

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
      >
        {bannerItems.map((item) => (
          <View 
            key={item.id} 
            style={[
              styles.bannerItem, 
              { backgroundColor: item.backgroundColor }
            ]}
          >
            <View style={styles.contentContainer}>
              <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
                <TouchableOpacity style={styles.button}>
                  <Text style={styles.buttonText}>{item.buttonText}</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.imageContainer}>
                <Image
                  source={item.image}
                  style={styles.productImage}
                  resizeMode="contain"
                  borderRadius={10}
                />
                {item.logo && (
                  <Image
                    source={item.logo}
                    style={styles.logo}
                    resizeMode="contain"
                  />
                )}
              </View>
            </View>
            <View style={styles.adBadge}>
              <Text style={styles.adText}>Ad</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      
      {/* Pagination dots */}
      <View style={styles.paginationContainer}>
        {bannerItems.map((_, index) => {
          const inputRange = [
            (index - 1) * width,
            index * width,
            (index + 1) * width,
          ];
          
          const dotWidth = scrollX.interpolate({
            inputRange,
            outputRange: [8, 16, 8],
            extrapolate: 'clamp',
          });
          
          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });
          
          return (
            <Animated.View
              key={index}
              style={[
                styles.dot,
                { width: dotWidth, opacity },
              ]}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical:10
  },
  bannerItem: {
    width:width-40,
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    marginHorizontal:10
  },
  contentContainer: {
    flexDirection: 'row',
    padding: 20,
    height: '100%',
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#444',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#222',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    
  },
  productImage: {
    width: '100%',
    height: '100%',
    borderRadius:10
  },
  logo: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 60,
    height: 24,
  },
  adBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  adText: {
    color: 'white',
    fontSize: 12,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4b98ef',
    marginHorizontal: 4,
  },
});

export default Banner;

