import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView,
} from 'react-native';
import {
  MapPin,
  Bell,
  Search,
  Mic,
  ChevronLeft,
  Share2,
  ChevronDown
} from 'lucide-react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import LocationModal from '../constants/LocationModal';
import { useTheme } from '../context/ThemeContext';
// Location Header Component with updated prop handling
const LocationHeader = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [currentLocation, setCurrentLocation] = useState({
    label: null,
    address: 'Dubai, Uae, 682037, Uae',
    coordinates: null
  });
  const route = useRoute();
  
  // Listen for location updates from the LocationMap screen
  useEffect(() => {
    if (route.params?.selectedLocation) {
      const { address, coordinates } = route.params.selectedLocation;
      setCurrentLocation({
        label: null,
        address: address || 'Selected location',
        coordinates: coordinates
      });
    }
  }, [route.params?.selectedLocation]);
  
  const handleLocationSelect = (location) => {
    if (location) {
      setCurrentLocation(location);
    }
  };
  
  return (
    <View style={styles.locationContainer}>
      <View>
        <Text style={styles.blinkitText}>Example in</Text>
        <TouchableOpacity 
          style={styles.locationRow}
          onPress={() => setModalVisible(true)}
        >
          <MapPin size={16} color="#000" />
          <Text style={styles.locationText} numberOfLines={1}>
            {currentLocation.address}
          </Text>
          <ChevronDown size={16} color="#000" />
        </TouchableOpacity>
      </View>
      <TouchableOpacity>
        <Bell size={24} color="#000" />
      </TouchableOpacity>
      
      {/* Location Modal with onLocationSelect callback */}
      <LocationModal 
        visible={modalVisible} 
        onClose={() => setModalVisible(false)}
        onLocationSelect={handleLocationSelect}
      />
    </View>
  );
};

// Search Bar Component
const SearchBar = () => {
  return (
    <View style={styles.searchContainer}>
      <View style={styles.searchInputContainer}>
        <Search size={20} color="#888" />
        <TextInput
          placeholder='Search "milk"'
          style={styles.searchInput}
          placeholderTextColor="#888"
        />
        <Mic size={20} color="#888" />
      </View>
    </View>
  );
};

// Category Navigation Component
const CategoryNavigation = () => {
  const categories = [
    {icon: '🛒', label: 'All'},
    {icon: '☀️', label: 'Summer'},
    {icon: '🏠', label: 'Decor'},
    {icon: '🎧', label: 'Electronics'},
    {icon: '💄', label: 'Beauty'},
  ];

  return (
    <View style={styles.categoryWrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}>
        {categories.map((category, index) => (
          <TouchableOpacity key={index} style={styles.categoryItem}>
            <Text style={styles.categoryIcon}>{category.icon}</Text>
            <Text style={styles.categoryLabel}>{category.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

// Main Header Component
const Header = props => {
  const navigation = useNavigation();
  
  return (
    <SafeAreaView>
    <LinearGradient
      colors={['#4b98ef', '#4b98ef', '#75b0f5', '#a7cafc', '#d3e5ff']}
      locations={[0, 0.5, 0.7, 0.85, 1]}
      style={styles.container}>
      <StatusBar backgroundColor="#4b98ef" barStyle="dark-content" />
      {!props.pageId && (
        <View style={styles.headerContainer}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}>
            <ChevronLeft size={25} color="#000" />
          </TouchableOpacity>
          
          <Text style={styles.title}>{props?.title}</Text>
          
          {props?.share ? (
            <TouchableOpacity style={styles.shareButton}>
              <Share2 size={20} color="#000" />
              <Text style={styles.shareText}>Share</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.emptySpace} />
          )}
        </View>
      )}
      {props?.pageId && <LocationHeader />}
      {props?.pageId && <SearchBar />}
      {(props.pageId &&props.catagory)&& <CategoryNavigation /> }

    </LinearGradient>
    </SafeAreaView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    // The background color is now handled by LinearGradient
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 10,
  },
  backButton: {
    width: 40,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 20,
    flex: 1,  // Take up available space for proper alignment
    textAlign: 'left', // Ensure text aligns to the left
  },
  emptySpace: {
    width: 70, // Match the approximate width of the share button for balance
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 70, // Fixed width to balance with back button
    justifyContent: 'flex-end',
  },
  shareText: {
    color: '#000',
    marginLeft: 4,
    fontWeight: '600',
  },
  statusBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: 'transparent', // Changed to transparent to show gradient
  },
  timeText: {
    fontWeight: 'bold',
  },
  statusIcons: {
    flexDirection: 'row',
    gap: 10,
  },
  locationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: 'transparent', // Changed to transparent to show gradient
  },
  blinkitText: {
    fontSize: 14,
    fontFamily:'OpenSans-Bold'
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    maxWidth: '90%',
  },
  locationText: {
    fontSize: 12,
    maxWidth: '80%',
    fontFamily:'OpenSans-Regular'
  },
  searchContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: 'transparent', // Changed to transparent to show gradient
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    marginHorizontal: 10,
  },
  categoryContainer: {
    backgroundColor: 'transparent',
    paddingVertical: 10,
  },
  categoryWrapper: {
    backgroundColor: 'transparent',
    paddingBottom: 5,
  },
  categoryItem: {
    alignItems: 'center',
    marginHorizontal: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 8,
    padding: 8,
  },
  categoryIcon: {
    fontSize: 24,
  },
  categoryLabel: {
    fontSize: 10,
    marginTop: 5,
    fontFamily:'OpenSans-Medium'
  },
});

export default Header;