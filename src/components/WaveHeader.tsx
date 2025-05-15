import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';

const { width } = Dimensions.get('window');

const WaveHeader = ({ 
  height = 180,
  backgroundColor = '#4b98ef', 
  waveColor = '#FFFFFF',
  logoText = 'Example'
}) => {
  return (
    <View style={[styles.container, { height, backgroundColor }]}>
      {/* Logo and text in top left */}
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoIcon}>🛵</Text>
        </View>
        <Text style={styles.logoText}>{logoText}</Text>
      </View>
      
      {/* Wave SVG at the bottom */}
      <View style={styles.wavesContainer}>
        <Svg
          height="100%"
          width={width}
          style={styles.waveSvg}
          viewBox={`0 0 ${width} 100`}
          preserveAspectRatio="none"
        >
          <Path
            d={`
              M0,40
              C${width * 0.1},70 
              ${width * 0.3},60 
              ${width * 0.5},25 
              C${width * 0.7},60 
              ${width * 0.9},70 
              ${width},30
              L${width},100
              L0,100
              Z
            `}
            fill={waveColor}
          />
          
          {/* Small decorative wave */}
          {/* <Path
            d={`
              M${width * 0.7},60
              C${width * 0.75},63
              ${width * 0.8},57
              ${width * 0.85},60
              C${width * 0.9},63
              ${width * 0.95},57
              ${width},60
            `}
            stroke="#A5D8FF"
            strokeWidth="2"
            fill="transparent"
          /> */}
        </Svg>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
    position: 'relative',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 10,
  },
  logoCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
  },
  logoIcon: {
    fontSize: 18,
  },
  logoText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  wavesContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
   
  },
  waveSvg: {
    position: 'absolute',
    bottom: 0,
  },
});

export default WaveHeader;