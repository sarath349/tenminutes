// App.js
import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import WaveHeader from '../components/WaveHeader';

const { width } = Dimensions.get('window');

const images = [
  require('../../assets/fruit.png'),
  require('../../assets/fruit.png'),
  require('../../assets/fruit.png'),
  require('../../assets/fruit.png'),
  require('../../assets/fruit.png'),
  require('../../assets/fruit.png'),
  // repeat if needed
];

export default function App() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef();
  const scrollViewRef1 = useRef();
  useEffect(() => {
    let position = 0;
    const interval = setInterval(() => {
      position += 1;
      scrollViewRef.current?.scrollTo({ x: position, animated: false });
      if (position > width) {
        position = 0;
        scrollViewRef.current?.scrollTo({ x: 0, animated: false });
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    let position = 0;
    const interval = setInterval(() => {
      position += 1;
      scrollViewRef1.current?.scrollTo({ x: position, animated: false });
      if (position > width) {
        position = 0;
        scrollViewRef1.current?.scrollTo({ x: 0, animated: false });
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);
  return (
    <View style={styles.container}>
        <WaveHeader/>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollContainer}
      >
        
        {images.concat(images).map((img, index) => (
            
          <Image key={index} source={img} style={styles.image} />

        ))}
        
      </ScrollView>
      <ScrollView
        ref={scrollViewRef1}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollContainer}
      >
        {images.concat(images).map((img, index) => (
          <Image key={index} source={img} style={styles.image} />
        ))}
      </ScrollView>
      <View style={styles.loginBox}>
        <Text style={styles.title}>Uae's last minute app</Text>
        <Text style={styles.subtitle}>Log in or sign up</Text>

        <View style={styles.inputRow}>
          <Text style={styles.flag}>🇮🇳 +91</Text>
          <TextInput
            placeholder="Enter mobile number"
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>

        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Send OTP via WhatsApp</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.smsText}>Send OTP via SMS</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
    },
    scrollContainer: {
      
      
    },
    image: {
      width: 80,
      height: 80,
      resizeMode: 'contain',
      marginHorizontal: 15,
      borderRadius: 10,
      backgroundColor:'#f1f8ff'
    },
    loginBox: {
      padding: 20,
      alignItems: 'center',
    },
    title: {
      fontSize: 20,
      fontFamily:'OpenSans-Bold',
      marginTop: 10,
    },
    subtitle: {
      fontSize: 14,
      color: '#666',
      marginBottom: 20,
      fontFamily:'OpenSans-Medium',
    },
    inputRow: {
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 10,
      padding: 10,
      alignItems: 'center',
      width: '100%',
      marginBottom: 20,
    },
    flag: {
      marginRight: 10,
      fontSize: 16,
    },
    input: {
      flex: 1,
      fontSize: 16,
    },
    btn: {
      backgroundColor: '#ccc',
      borderRadius: 10,
      paddingVertical: 12,
      paddingHorizontal: 20,
      width: '100%',
      alignItems: 'center',
    },
    btnText: {
      color: '#333',
      fontFamily:'OpenSans-Bold',
    },
    smsText: {
      marginTop: 15,
      color: '#888',
      fontFamily:'OpenSans-Medium',
    },
  });
  