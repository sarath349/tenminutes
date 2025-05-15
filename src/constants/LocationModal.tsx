import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import {
  Search,
  ChevronRight,
  X,
  MapPin,
  MoreHorizontal,
  Share,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import debounce from 'lodash/debounce';

// Mock location data for real-time search results
const mockLocations = [
  {
    id: '1',
    name: 'Al Noor Masjid',
    address:
      'Nafees Road, Batla House, Jamia Nagar, Okhla, New Delhi, Delhi, India',
    icon: '🕌',
  },
  {
    id: '2',
    name: 'Al Nihar',
    address: 'Jamia Nagar, Okhla, Delhi, India',
    icon: '🏢',
  },
  {
    id: '3',
    name: 'Nazri Resort & Lawns',
    address: "Tito's Lane, Saunta Vaddo, Baga, Goa, India",
    icon: '🏨',
  },
  {
    id: '4',
    name: 'Nai Sarak',
    address: 'Vaidwara, Jogiwara, Old Delhi, Delhi, India',
    icon: '🛣️',
  },
  {
    id: '5',
    name: 'Narayani Dham Road',
    address:
      'Badharivishal Society, Parsi Colony, Lohavala, Maharashtra, India',
    icon: '🛣️',
  },
  {
    id: '6',
    name: 'Home',
    address: 'Tower Venus, 15 D Venus, Floor 15, Trinity World, Kakkanad',
    icon: '🏠',
    isSaved: true,
  },
];

// Mock function to simulate API call for real-time search
const searchLocationsAPI = async (query) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  if (!query.trim()) return [];
  
  // Filter locations based on search query
  return mockLocations.filter(
    location =>
      location.name.toLowerCase().includes(query.toLowerCase()) ||
      location.address.toLowerCase().includes(query.toLowerCase()),
  );
};

const LocationModal = ({ visible, onClose, onLocationSelect }) => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showRecentSearches, setShowRecentSearches] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);

  // Create a debounced search function to prevent too many API calls
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(
    debounce(async (query) => {
      if (!query.trim()) {
        setSearchResults([]);
        setIsSearching(false);
        setShowRecentSearches(false);
        return;
      }

      try {
        const results = await searchLocationsAPI(query);
        setSearchResults(results);
      } catch (error) {
        console.error('Search error:', error);
        // Handle error state if needed
      } finally {
        setIsSearching(false);
      }
    }, 400),
    []
  );

  useEffect(() => {
    // Load recent searches from storage on component mount
    // In a real app, you would load from AsyncStorage
    // Example: loadRecentSearches();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      setShowRecentSearches(false);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    setShowRecentSearches(true);
    debouncedSearch(searchQuery);

    // Cleanup function to cancel debounced calls if component unmounts
    return () => debouncedSearch.cancel();
  }, [searchQuery, debouncedSearch]);

  const openMap = (useCurrentLocation = true) => {
    // Close the modal first
    onClose();

    // Navigate to the map screen
    navigation.navigate('LocationMapScreen', {
      useCurrentLocation,
    });
  };

  const saveToRecentSearches = (location) => {
    // In a real app, you would save to AsyncStorage
    const updatedRecentSearches = [
      location,
      ...recentSearches.filter(item => item.id !== location.id).slice(0, 4),
    ];
    setRecentSearches(updatedRecentSearches);
    // Example: saveRecentSearchesToStorage(updatedRecentSearches);
  };

  const handleLocationSelect = location => {
    // Save to recent searches
    saveToRecentSearches(location);
    
    // Dismiss keyboard
    Keyboard.dismiss();
    
    // Close modal and pass selection to parent
    onClose();
    if (onLocationSelect) {
      onLocationSelect({
        label: location.name,
        address: location.address,
        coordinates: {
          latitude: 10.0159, // Mock coordinates - in real app would come from geocoding
          longitude: 76.3419,
        },
      });
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setShowRecentSearches(false);
    Keyboard.dismiss();
  };

  const renderSearchResults = () => {
    if (isSearching) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
        </View>
      );
    }

    if (searchResults.length === 0 && searchQuery.trim() !== '') {
      return (
        <View style={styles.noResultsContainer}>
          <Text style={styles.noResultsText}>No locations found</Text>
        </View>
      );
    }

    return (
      <ScrollView 
        style={styles.searchResultsList}
        keyboardShouldPersistTaps="handled">
        {searchResults.map(location => (
          <TouchableOpacity
            key={location.id}
            style={styles.searchResultItem}
            onPress={() => handleLocationSelect(location)}>
            <View style={styles.locationIconContainer}>
              <Text style={styles.locationIcon}>{location.icon}</Text>
            </View>
            <View style={styles.locationDetails}>
              <Text style={styles.locationName}>{location.name}</Text>
              <Text style={styles.locationAddress} numberOfLines={2}>
                {location.address}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  const renderRecentSearches = () => {
    if (recentSearches.length === 0) return null;
    
    return (
      <>
        <Text style={styles.sectionTitle}>Recent searches</Text>
        {recentSearches.map(location => (
          <TouchableOpacity
            key={location.id}
            style={styles.searchResultItem}
            onPress={() => handleLocationSelect(location)}>
            <View style={styles.locationIconContainer}>
              <Text style={styles.locationIcon}>{location.icon}</Text>
            </View>
            <View style={styles.locationDetails}>
              <Text style={styles.locationName}>{location.name}</Text>
              <Text style={styles.locationAddress} numberOfLines={2}>
                {location.address}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
        <View style={styles.divider} />
      </>
    );
  };

  const renderDefaultContent = () => (
    <ScrollView 
      style={styles.optionsList}
      keyboardShouldPersistTaps="handled">
      {/* Recent searches */}
      {renderRecentSearches()}

      {/* Current Location Option */}
      <TouchableOpacity style={styles.optionItem} onPress={() => openMap(true)}>
        <View style={styles.optionLeft}>
          <View style={styles.iconContainer}>
            <MapPin size={20} color="#4CAF50" />
          </View>
          <Text style={styles.optionText}>Use your current location</Text>
        </View>
        <ChevronRight size={20} color="#888" />
      </TouchableOpacity>

      {/* Add Address Option */}
      <TouchableOpacity
        style={styles.optionItem}
        onPress={() => openMap(false)}>
        <View style={styles.optionLeft}>
          <View style={styles.iconContainer}>
            <Text style={styles.plusIcon}>+</Text>
          </View>
          <Text style={styles.optionText}>Add new address</Text>
        </View>
        <ChevronRight size={20} color="#888" />
      </TouchableOpacity>

      <View style={styles.divider} />
      <Text style={styles.sectionTitle}>Your saved addresses</Text>

      {/* Saved Address Item */}
      <TouchableOpacity
        style={styles.addressItem}
        onPress={() => {
          onClose();
          if (onLocationSelect) {
            onLocationSelect({
              label: 'Home',
              address:
                'Tower Venus, 15 D Venus, Floor 15, Trinity World, Kakkanad',
              coordinates: {
                latitude: 10.0159,
                longitude: 76.3419,
              },
            });
          }
        }}>
        <View style={styles.addressContent}>
          <View style={styles.homeIcon}>
            <Text style={styles.homeIconText}>🏠</Text>
          </View>
          <View style={styles.addressDetails}>
            <View style={styles.addressHeader}>
              <Text style={styles.addressLabel}>Home</Text>
              <Text style={styles.distanceText}>2891.07 km away</Text>
            </View>
            <Text style={styles.addressText}>
              Tower Venus, 15 D Venus, Floor 15, Trinity World, Kakkanad
            </Text>
            <View style={styles.addressActions}>
              <TouchableOpacity style={styles.actionButton}>
                <MoreHorizontal size={20} color="#555" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Share size={20} color="#555" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}>
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.modalContent}>
          {/* Modal Header */}
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={24} color="#000" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Select delivery location</Text>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Search size={20} color="#888" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for area, street name..."
              placeholderTextColor="#888"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCorrect={false}
              returnKeyType="search"
              clearButtonMode="while-editing"
              autoCapitalize="none"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={clearSearch}
                style={styles.clearButton}>
                <X size={20} color="#888" />
              </TouchableOpacity>
            )}
          </View>

          {showRecentSearches ? renderSearchResults() : renderDefaultContent()}
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  modalContent: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f2',
  },
  closeButton: {
    padding: 4,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    padding: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  clearButton: {
    padding: 4,
  },
  optionsList: {
    flex: 1,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f2',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f9f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  plusIcon: {
    fontSize: 22,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  divider: {
    height: 8,
    backgroundColor: '#f8f8f8',
  },
  sectionTitle: {
    fontSize: 16,
    color: '#666',
    padding: 16,
  },
  addressItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f2',
  },
  addressContent: {
    flexDirection: 'row',
  },
  homeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF9C4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  homeIconText: {
    fontSize: 20,
  },
  addressDetails: {
    flex: 1,
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  addressLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  distanceText: {
    fontSize: 12,
    color: '#4CAF50',
  },
  addressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  addressActions: {
    flexDirection: 'row',
    marginTop: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  searchResultsList: {
    flex: 1,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f2',
  },
  locationIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF9C4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  locationIcon: {
    fontSize: 18,
  },
  locationDetails: {
    flex: 1,
  },
  locationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  locationAddress: {
    fontSize: 14,
    color: '#666',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  noResultsText: {
    fontSize: 16,
    color: '#666',
  },
});

export default LocationModal;