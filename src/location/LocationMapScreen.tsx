import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Platform,
  ActivityIndicator,
  Image, // Added Image import which was missing
} from 'react-native';
import { ChevronLeft, Search, MapPin } from 'lucide-react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import { useNavigation } from '@react-navigation/native';
import { PermissionsAndroid } from 'react-native';

const requestLocationPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: "Location Permission",
          message: "This app needs access to your location.",
          buttonNeutral: "Ask Me Later",
          buttonNegative: "Cancel",
          buttonPositive: "OK"
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  } else {
    return true;
  }
};

const LocationMapScreen = ({ route }) => {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(true);
  const [region, setRegion] = useState({
    latitude: 25.3562,  // Default coordinates for Dubai
    longitude: 55.4272,
    latitudeDelta: 0.005,
    longitudeDelta: 0.005,
  });
  const [markerCoordinate, setMarkerCoordinate] = useState({
    latitude: 25.3562,
    longitude: 55.4272,
  });
  const [address, setAddress] = useState('');
  const [error, setError] = useState(null);
console.log('address',address)
const retroMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#ebe3cd" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#523735" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#f5f1e6" }] },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#c5dac6" }],
  },
];


  useEffect(() => {
    // Fix: Convert string to boolean with double negation if needed
    const shouldUseCurrentLocation = route?.params?.useCurrentLocation === true || 
                                     route?.params?.useCurrentLocation === 'true';
    
    if (shouldUseCurrentLocation) {
      getCurrentLocation();
    } else {
      setIsLoading(false);
    }
  }, []);

  const getCurrentLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      setError('Location permission was not granted.');
      return;
    }
  
    setIsLoading(true);
    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        console.log('position.coords', position.coords)
        const newRegion = {
          latitude,
          longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        };
        setRegion(newRegion);
        setMarkerCoordinate({ latitude, longitude });
        fetchAddress(latitude, longitude);
        setIsLoading(false);
      },
      error => {
        console.error(error);
        setError('Unable to get your current location');
        setIsLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 20000,
        maximumAge: 10000,
        distanceFilter: 10,
        forceRequestLocation: true,
        showLocationDialog: true,
      }
    );
  };
  

  const fetchAddress = async (latitude, longitude) => {
    try {
      // This should be replaced with actual reverse geocoding
      const simulatedAddress = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}, Dubai, UAE`;
      setAddress(simulatedAddress);
    } catch (error) {
      console.error('Error fetching address:', error);
      setAddress('Unknown location');
    }
  };
  
  

  const onRegionChangeComplete = (newRegion) => {
    setRegion(newRegion);
    setMarkerCoordinate({
      latitude: newRegion.latitude,
      longitude: newRegion.longitude,
    });
    fetchAddress(newRegion.latitude, newRegion.longitude);
  };

  const confirmLocation = () => {
    // Pass back the selected location to the previous screen
    navigation.navigate('Home', {
      selectedLocation: {
        coordinates: markerCoordinate,
        address: address,
      },
    });
  };

  const onMapPress = (e) => {
    const { coordinate } = e.nativeEvent;
    setMarkerCoordinate(coordinate);
    fetchAddress(coordinate.latitude, coordinate.longitude);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select location</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color="#888" />
          <TextInput
            placeholder="Search for area, street name..."
            style={styles.searchInput}
            placeholderTextColor="#888"
          />
        </View>
      </View>

      {/* Map */}
      <View style={styles.mapContainer}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4CAF50" />
            <Text style={styles.loadingText}>Getting your location...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity 
              style={styles.retryButton}
              onPress={getCurrentLocation}
            >
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <MapView
  provider={PROVIDER_GOOGLE}
  style={styles.map}
  region={region}
  customMapStyle={retroMapStyle} // Add this line
  onRegionChangeComplete={onRegionChangeComplete}
  onPress={onMapPress}
>
  {/* Marker code */}
</MapView>

        )}
      </View>

      {/* Location Pin Centered */}
      {!isLoading && !error && (
        <View style={styles.centerMarker}>
          <MapPin size={40} color="#4CAF50" />
        </View>
      )}

      {/* Address Display and Confirmation */}
      <View style={styles.bottomContainer}>
        <View style={styles.addressContainer}>
          <Text style={styles.addressTitle}>Delivery Location</Text>
          <Text style={styles.addressText}>{address}</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.confirmButton}
          onPress={confirmLocation}
          disabled={isLoading || error ? true : false}
        >
          <Text style={styles.confirmButtonText}>
            Confirm Location
          </Text>
        </TouchableOpacity>
      </View>

      {/* Error Message Screen */}
      {error && typeof error === 'string' && error.includes('Blinkit is not available') && (
        <View style={styles.errorOverlay}>
          <View style={styles.errorContent}>
            <Image 
              source={require('../../assets/fruit.png')} 
              style={styles.errorImage}
            />
            <Text style={styles.errorTitle}>Oops!</Text>
            <Text style={styles.errorMessage}>
              Blinkit is not available at this location at the moment. 
              Please select a different location.
            </Text>
            <TouchableOpacity 
              style={styles.primaryButton}
              onPress={getCurrentLocation}
            >
              <Text style={styles.primaryButtonText}>
                Go to current location
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.secondaryButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.secondaryButtonText}>
                Select location manually
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f2',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  searchContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f2',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#333',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#e53935',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#4b98ef',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  centerMarker: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -20,
    marginTop: -40,
    zIndex: 1,
  },
  markerContainer: {
    alignItems: 'center',
  },
  marker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#4b98ef',
    borderWidth: 3,
    borderColor: 'white',
  },
  markerPointer: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 16,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#4CAF50',
    transform: [{ rotate: '180deg' }],
    marginTop: -4,
  },
  bottomContainer: {
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    padding: 16,
  },
  addressContainer: {
    marginBottom: 16,
  },
  addressTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: '#666',
  },
  confirmButton: {
    backgroundColor: '#4b98ef',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  errorContent: {
    width: '80%',
    alignItems: 'center',
  },
  errorImage: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  errorMessage: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 24,
  },
  primaryButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 16,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    padding: 16,
    width: '100%',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LocationMapScreen;