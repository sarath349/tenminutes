import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  FlatList,
  ViewToken,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../Routes';
import {useNavigation} from '@react-navigation/native';
import WaveHeader from '../components/WaveHeader';
import PrimaryButton from '../components/PrimaryButton';

const {width, height} = Dimensions.get('window');

type OnBoardingScreenProp = NativeStackNavigationProp<
  RootStackParamList,
  'OnBoarding'
>;

const slides = [
  {
    id: 1,
    title: 'Hey! 😀',
    subtitle: 'Welcome Onboard.',
    description: `Let's start quickly. It's very easy to start and process. We'll help guide you to begin your journey with us as a Delivery Boy.`,
    image: require('../../assets/deliveryboy.png'),
  },
  {
    id: 2,
    title: 'Hey! 😀',
    subtitle: 'Welcome Onboard.',
    description: `Let's start quickly. It's very easy to start and process. We'll help guide you to begin your journey with us as a Delivery Boy.`,
    image: require('../../assets/delivered.png'),
  },
  {
    id: 3,
    title: 'Let’s Start Now',
    subtitle: '',
    description: `You are ready to start your journey. Tap below to begin!`,
    image: require('../../assets/delivered.png'),
  },
];

export default function OnBoarding() {
  const navigation = useNavigation<OnBoardingScreenProp>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const viewConfigRef = useRef({viewAreaCoveragePercentThreshold: 50});

  const onViewableItemsChanged = useRef(
    ({viewableItems}: {viewableItems: ViewToken[]}) => {
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index || 0);
      }
    },
  );

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({index: currentIndex + 1});
    } else {
      navigation.navigate('Home');
    }
  };

  const renderItem = ({item}: {item: (typeof slides)[0]}) => (
    <View style={styles.slide}>
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.textContent}>
        <Text style={styles.title}>{item.title}</Text>
        {item.subtitle ? (
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        ) : null}
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <WaveHeader />
      <View style={{margin: 10}}>
        <View style={styles.topRow}>
          <Text style={styles.logo}>ExampleApp</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <Text style={styles.skip}>Skip</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          ref={flatListRef}
          data={slides}
          renderItem={renderItem}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, index) => index.toString()}
          onViewableItemsChanged={onViewableItemsChanged.current}
          viewabilityConfig={viewConfigRef.current}
        />

        <View style={styles.dotsContainer}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, currentIndex === index && styles.activeDot]}
            />
          ))}
        </View>
        <PrimaryButton
          title={currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
        />
      </View>
    </SafeAreaView>
  );
}

const standardPadding = width * 0.05;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: height * 0.03,
    paddingBottom: height * 0.02,
  },
  logo: {
    fontFamily: 'OpenSans-Bold',
    fontSize: 18,
  },
  skip: {
    backgroundColor: '#f1f1f1',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 15,
    fontSize: 14,
    fontFamily:'OpenSans-Regular'
  },
  slide: {
    width: width,
  },
  imageContainer: {
    height: height * 0.25,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: height * 0.02,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textContent: {
    paddingHorizontal: standardPadding,
    marginVertical: height * 0.02,
  },
  title: {
    fontSize: Math.min(22, width * 0.06),
    fontFamily: 'OpenSans-Medium'
  },
  subtitle: {
    fontSize: Math.min(22, width * 0.06),
    fontFamily: 'OpenSans-Medium',
    marginBottom: height * 0.01,
  },
  description: {
    fontSize: Math.min(16, width * 0.04),
    color: '#555',
    lineHeight: Math.min(22, width * 0.055),
    fontFamily: 'OpenSans-Regular'
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: height * 0.03,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#4b98ef',
    width: 16,
  },
  nextButton: {
    backgroundColor: '#4b98ef',
    width: '100%',
    height: Math.min(50, height * 0.06),
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: height * 0.04,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: Math.min(16, width * 0.04),
    fontWeight: '500',
  },
});
