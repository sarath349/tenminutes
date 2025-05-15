import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  Modal,
  Pressable,
} from 'react-native';
import { 
  ChevronRight, 
  Info, 
  Share2, 
  ShoppingBag, 
  MapPin, 
  SunMedium, 
  RefreshCw, 
  LifeBuoy, 
  CreditCard,
  ChevronLeft,
  X,
  MessageCircle,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  Copy,
  Moon,
  Check
} from 'lucide-react-native';
import Header from '../components/Header';

const Profile = () => {
  const [shareModalVisible, setShareModalVisible] = useState(false);
  const [themeModalVisible, setThemeModalVisible] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('Light');
  const [themeColors, setThemeColors] = useState({
    background: '#FFFFFF',
    text: '#000000',
    secondaryBackground: '#f9f9f9',
    border: '#eee',
    cardBackground: '#f9f9f9',
  });

  const toggleShareModal = () => {
    setShareModalVisible(!shareModalVisible);
  };

  const toggleThemeModal = () => {
    setThemeModalVisible(!themeModalVisible);
  };

  const applyTheme = (themeName) => {
    if (themeName === 'Dark') {
      setThemeColors({
        background: '#121212',
        text: '#FFFFFF',
        secondaryBackground: '#1E1E1E',
        border: '#333333',
        cardBackground: '#1E1E1E',
      });
    } else {
      setThemeColors({
        background: '#FFFFFF',
        text: '#000000',
        secondaryBackground: '#f9f9f9',
        border: '#eee',
        cardBackground: '#f9f9f9',
      });
    }
    setCurrentTheme(themeName);
    setThemeModalVisible(false);
  };

  const shareOptions = [
    { icon: <MessageCircle size={22} color="#25D366" />, name: 'WhatsApp' },
    { icon: <Facebook size={22} color="#1877F2" />, name: 'Facebook' },
    { icon: <Twitter size={22} color="#1DA1F2" />, name: 'Twitter' },
    { icon: <Instagram size={22} color="#E4405F" />, name: 'Instagram' },
    { icon: <Mail size={22} color="#DB4437" />, name: 'Email' },
    { icon: <Copy size={22} color="#555555" />, name: 'Copy Link' },
  ];

  const themeOptions = [
    { name: 'Light', icon: <SunMedium size={22} color="#FF9500" /> },
    { name: 'Dark', icon: <Moon size={22} color="#6C63FF" /> },
  ];

  const ShareModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={shareModalVisible}
      onRequestClose={toggleShareModal}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: themeColors.background }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: themeColors.text }]}>Share via</Text>
            <TouchableOpacity onPress={toggleShareModal} style={styles.closeButton}>
              <X size={20} color={themeColors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.shareOptionsContainer}>
            {shareOptions.map((option, index) => (
              <TouchableOpacity key={index} style={styles.shareOption}>
                <View style={[styles.shareIconContainer, { backgroundColor: themeColors.secondaryBackground }]}>
                  {option.icon}
                </View>
                <Text style={[styles.shareOptionText, { color: themeColors.text }]}>{option.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );

  const ThemeModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={themeModalVisible}
      onRequestClose={toggleThemeModal}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: themeColors.background }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: themeColors.text }]}>Choose Theme</Text>
            <TouchableOpacity onPress={toggleThemeModal} style={styles.closeButton}>
              <X size={20} color={themeColors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.themeOptionsContainer}>
            {themeOptions.map((option, index) => (
              <TouchableOpacity 
                key={index} 
                style={[
                  styles.themeOption, 
                  { backgroundColor: themeColors.secondaryBackground }
                ]}
                onPress={() => applyTheme(option.name)}
              >
                <View style={styles.themeOptionContent}>
                  {option.icon}
                  <Text style={[styles.themeOptionText, { color: themeColors.text }]}>{option.name}</Text>
                </View>
                {currentTheme === option.name && (
                  <Check size={20} color={themeColors.text === '#FFFFFF' ? '#FFFFFF' : '#4b98ef'} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <Header title={"Profile"} pageId={false}/>
        <View style={{paddingHorizontal:20}}>
          {/* Account Section */}
          <View style={[styles.accountBox, { backgroundColor: themeColors.secondaryBackground }]}>
            <Text style={[styles.accountTitle, { color: themeColors.text }]}>Your account</Text>
            <Text style={styles.accountSubtitle}>Log in or sign up to view your complete profile</Text>
            <TouchableOpacity style={styles.continueBtn}>
              <Text style={styles.continueText}>Continue</Text>
            </TouchableOpacity>
          </View>

          {/* Quick Actions */}
          <View style={styles.row}>
            <TouchableOpacity style={[styles.card, { backgroundColor: themeColors.cardBackground }]}>
              <LifeBuoy size={20} color={themeColors.text} />
              <Text style={[styles.cardText, { color: themeColors.text }]}>Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.card, { backgroundColor: themeColors.cardBackground }]}>
              <CreditCard size={20} color={themeColors.text} />
              <Text style={[styles.cardText, { color: themeColors.text }]}>Payments</Text>
            </TouchableOpacity>
          </View>

          {/* App Update & Appearance */}
          <TouchableOpacity style={[styles.rowItem, { borderBottomColor: themeColors.border }]}>
            <View style={styles.rowLeft}>
              <RefreshCw size={18} color={themeColors.text} />
              <Text style={[styles.rowLabel, { color: themeColors.text }]}>App Update Available</Text>
            </View>
            <View style={styles.rowRight}>
              <Text style={styles.version}>v17.10.0</Text>
              <ChevronRight size={18} color="#aaa" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.rowItem, { borderBottomColor: themeColors.border }]}
            onPress={toggleThemeModal}
          >
            <View style={styles.rowLeft}>
              <SunMedium size={18} color={themeColors.text} />
              <Text style={[styles.rowLabel, { color: themeColors.text }]}>Appearance</Text>
            </View>
            <View style={styles.rowRight}>
              <Text style={styles.version}>{currentTheme}</Text>
              <ChevronRight size={18} color="#aaa" />
            </View>
          </TouchableOpacity>

          {/* Your Information */}
          <Text style={styles.sectionLabel}>YOUR INFORMATION</Text>
          <TouchableOpacity style={[styles.rowItem, { borderBottomColor: themeColors.border }]}>
            <View style={styles.rowLeft}>
              <ShoppingBag size={18} color={themeColors.text} />
              <Text style={[styles.rowLabel, { color: themeColors.text }]}>Your orders</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.rowItem, { borderBottomColor: themeColors.border }]}>
            <View style={styles.rowLeft}>
              <MapPin size={18} color={themeColors.text} />
              <Text style={[styles.rowLabel, { color: themeColors.text }]}>Address book</Text>
            </View>
          </TouchableOpacity>

          {/* Other Information */}
          <Text style={styles.sectionLabel}>OTHER INFORMATION</Text>
          <TouchableOpacity 
            style={[styles.rowItem, { borderBottomColor: themeColors.border }]} 
            onPress={toggleShareModal}
          >
            <View style={styles.rowLeft}>
              <Share2 size={18} color={themeColors.text} />
              <Text style={[styles.rowLabel, { color: themeColors.text }]}>Share the app</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.rowItem, { borderBottomColor: themeColors.border }]}>
            <View style={styles.rowLeft}>
              <Info size={18} color={themeColors.text} />
              <Text style={[styles.rowLabel, { color: themeColors.text }]}>About us</Text>
            </View>
          </TouchableOpacity>

          {/* Footer Version */}
          <Text style={[styles.footerText, { color: themeColors.text === '#FFFFFF' ? '#888' : '#aaa' }]}>example{'\n'}v17.09.1 (2)</Text>
        </View>
      </ScrollView>
      
      <ShareModal />
      <ThemeModal />
    </SafeAreaView>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    // padding: 20,
    // paddingBottom: 40,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
  },
  accountBox: {
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },
  accountTitle: {
    fontSize: 18,
    fontFamily:'OpenSans-Bold',
    marginBottom: 5,
  },
  accountSubtitle: {
    fontSize: 14,
    color: '#777',
    marginBottom: 15,
    fontFamily:'OpenSans-Medium',
  },
  continueBtn: {
    borderColor: '#4b98ef',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  continueText: {
    color: '#4b98ef',
    fontFamily:'OpenSans-Bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    width: width * 0.44,
    height: 70,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: {
    marginTop: 8,
    fontSize: 13,
    fontFamily:'OpenSans-Bold',
  },
  rowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rowLabel: {
    fontSize: 14,
    fontFamily:'OpenSans-Medium',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  version: {
    fontSize: 13,
    color: '#888',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#777',
    marginTop: 20,
    marginBottom: 10,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 30,
    lineHeight: 18,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    padding: 5,
  },
  shareOptionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  shareOption: {
    width: width * 0.25,
    alignItems: 'center',
    marginBottom: 25,
  },
  shareIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  shareOptionText: {
    fontSize: 12,
    textAlign: 'center',
  },
  // Theme modal styles
  themeOptionsContainer: {
    width: '100%',
  },
  themeOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  themeOptionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  themeOptionText: {
    fontSize: 16,
    fontFamily:'OpenSans-Regular'
  }
});

export default Profile;