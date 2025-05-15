import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

const {width, height} = Dimensions.get('window');

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
};

const PrimaryButton = ({title, onPress}: PrimaryButtonProps) => {
  return (
    <View>
      <TouchableOpacity style={styles.nextButton} onPress={onPress}>
        <Text style={styles.nextButtonText}>{title}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  nextButton: {
    backgroundColor: '#4b98ef',
    height: Math.min(50, height * 0.06),
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: height * 0.04,
    marginHorizontal: 10,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: Math.min(16, width * 0.04),
    fontFamily:'OpenSans-Bold'
  },
});
