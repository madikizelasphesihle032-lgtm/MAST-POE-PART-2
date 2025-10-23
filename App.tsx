import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, SafeAreaView, StyleSheet, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const ZaiFoodApp = () => {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [userName, setUserName] = useState('');
  const [cart, setCart] = useState([]);

  const menuItems = {
    mains: [
      { id: 1, name: 'Beef Burger', price: 79.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80' },
      { id: 2, name: 'Chicken Burger & 500g Ribs', price: 90.00, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800&q=80' },
      { id: 3, name: 'Rib Burger', price: 120.00, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80' }
    ],
    sides: [
      { id: 4, name: 'Small Chips', price: 25.00, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80' },
      { id: 5, name: 'Medium Chips', price: 35.00, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80' },
      { id: 6, name: 'Large Chips', price: 40.00, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80' },
      { id: 7, name: '4 Wings', price: 35.00, image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800&q=80' },
      { id: 8, name: '8 Wings', price: 50.00, image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800&q=80' },
      { id: 9, name: '12 Wings', price: 100.00, image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800&q=80' },
      { id: 10, name: 'Meatballs', price: 100.00, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&q=80' }
    ]
  };

  const addToCart = (item: any) => {
    setCart([...cart, item]);
  };

  const WelcomeScreen = () => (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&q=80' }}
      style={styles.welcomeContainer}
    >
      <LinearGradient
        colors={['rgba(0,0,0,0.5)', 'rgba(0,0,0,0.5)']}
        style={styles.welcomeGradient}
      >
        <View style={styles.welcomeContent}>
          <Text style={styles.welcomeTitle}>welcome to zai</Text>
        </View>
        <TouchableOpacity
          style={styles.getStartedButton}
          onPress={() => setCurrentScreen('login')}
        >
          <Text style={styles.getStartedText}>get started</Text>
        </TouchableOpacity>
      </LinearGradient>
    </ImageBackground>
  );

  const LoginScreen = () => (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&q=80' }}
      style={styles.loginContainer}
    >
      <LinearGradient
        colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.6)']}
        style={styles.loginGradient}
      >
        <View style={styles.loginContent}>
          <View style={styles.loginHeader}>
            <Text style={styles.loginTitle}>Welcome</Text>
            <Text style={styles.loginSubtitle}>Please enter your name to continue</Text>
          </View>
          <TextInput
            placeholder="enter your username"
            value={userName}
            onChangeText={setUserName}
            style={styles.usernameInput}
            textAlign="center"
          />
          <TouchableOpacity
            style={[styles.continueButton, !userName && styles.disabledButton]}
            onPress={() => userName && setCurrentScreen('menu')}
            disabled={!userName}
          >
            <Text style={styles.continueText}>continue</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </ImageBackground>
  );

  const MenuScreen = () => (
    <View style={styles.menuContainer}>
      <View style={styles.menuHeader}>
        <Text style={styles.menuTitle}>Menu</Text>
        <View style={styles.cartIconContainer}>
          <Ionicons name="cart" size={24} color="white" />
          {cart.length > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cart.length}</Text>
            </View>
          )}
        </View>
      </View>

      <ScrollView style={styles.menuContent}>
        {/* Mains */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>MAIN</Text>
          <View style={styles.mainsList}>
            {menuItems.mains.map(item => (
              <View key={item.id} style={styles.mainItem}>
                <Image source={{ uri: item.image }} style={styles.mainImage} />
                <View style={styles.mainItemContent}>
                  <View style={styles.mainItemHeader}>
                    <Text style={styles.mainItemName}>{item.name}</Text>
                    <Text style={styles.mainItemPrice}>R{item.price.toFixed(2)}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.addToCartButton}
                    onPress={() => addToCart(item)}
                  >
                    <Text style={styles.addToCartText}>Add to Cart</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Sides */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SIDES</Text>
          <View style={styles.sidesGrid}>
            {menuItems.sides.map(item => (
              <View key={item.id} style={styles.sideItem}>
                <Image source={{ uri: item.image }} style={styles.sideImage} />
                <View style={styles.sideItemContent}>
                  <Text style={styles.sideItemName}>{item.name}</Text>
                  <Text style={styles.sideItemPrice}>R{item.price.toFixed(2)}</Text>
                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => addToCart(item)}
                  >
                    <Text style={styles.addButtonText}>Add</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.viewPricesButton}
          onPress={() => setCurrentScreen('prices')}
        >
          <Text style={styles.viewPricesText}>View Full Price List</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );

  const PricesScreen = () => (
    <View style={styles.pricesContainer}>
      <View style={styles.pricesHeader}>
        <TouchableOpacity onPress={() => setCurrentScreen('menu')} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.pricesTitle}>PRICES</Text>
      </View>

      <ScrollView style={styles.pricesContent}>
        <View style={styles.pricesCard}>
          <Text style={styles.pricesSectionTitle}>MAIN:</Text>
          <View style={styles.pricesList}>
            <Text style={styles.priceItem}>BEEF BURGER........ R79.99</Text>
            <Text style={styles.priceItem}>CHICKEN BURGER & 500g OF RIBS......R90.00</Text>
            <Text style={styles.priceItem}>RIB BURGER ......R120.00</Text>
          </View>

          <Text style={styles.pricesSectionTitle}>SIDES</Text>
          <View style={styles.pricesList}>
            <Text style={styles.priceItem}>SMALL CHIPS....R25.00</Text>
            <Text style={styles.priceItem}>MEDIUM CHIPS...R35.00</Text>
            <Text style={styles.priceItem}>LARGE CHIPS R40.00</Text>
            <Text style={styles.priceItem}>4 WINGS...R35.00</Text>
            <Text style={styles.priceItem}>8 WINGS.....R50.00</Text>
            <Text style={styles.priceItem}>12 WINGS.....R100.00</Text>
            <Text style={styles.priceItem}>MEATBALLS.....R100.00</Text>
          </View>
        </View>

        <View style={styles.pricesImageContainer}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=800&q=80' }}
            style={styles.pricesImage}
          />
        </View>
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {currentScreen === 'welcome' && <WelcomeScreen />}
      {currentScreen === 'login' && <LoginScreen />}
      {currentScreen === 'menu' && <MenuScreen />}
      {currentScreen === 'prices' && <PricesScreen />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  welcomeContainer: {
    flex: 1,
  },
  welcomeGradient: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 32,
  },
  welcomeContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    fontFamily: 'serif',
  },
  getStartedButton: {
    backgroundColor: 'white',
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 50,
    marginBottom: 32,
  },
  getStartedText: {
    color: 'black',
    fontSize: 18,
    fontWeight: '500',
    textAlign: 'center',
  },
  loginContainer: {
    flex: 1,
  },
  loginGradient: {
    flex: 1,
    justifyContent: 'center',
    padding: 32,
  },
  loginContent: {
    flex: 1,
    justifyContent: 'center',
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  loginHeader: {
    alignItems: 'center',
    marginBottom: 48,
  },
  loginTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  loginSubtitle: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
  },
  usernameInput: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 50,
    paddingHorizontal: 24,
    paddingVertical: 16,
    fontSize: 18,
    marginBottom: 24,
    color: 'black',
  },
  continueButton: {
    backgroundColor: 'white',
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  continueText: {
    color: 'black',
    fontSize: 18,
    fontWeight: '500',
  },
  menuContainer: {
    flex: 1,
    backgroundColor: 'black',
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.95)',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  cartIconContainer: {
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: 'red',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  menuContent: {
    flex: 1,
    padding: 24,
  },
  section: {
    marginBottom: 48,
  },
  sectionTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 24,
  },
  mainsList: {
    gap: 24,
  },
  mainItem: {
    backgroundColor: '#111',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  mainImage: {
    width: '100%',
    height: 256,
  },
  mainItemContent: {
    padding: 16,
  },
  mainItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mainItemName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  mainItemPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fbbf24',
  },
  addToCartButton: {
    backgroundColor: 'white',
    paddingVertical: 12,
    borderRadius: 50,
    alignItems: 'center',
  },
  addToCartText: {
    color: 'black',
    fontSize: 16,
    fontWeight: '500',
  },
  sidesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  sideItem: {
    width: '48%',
    backgroundColor: '#111',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  sideImage: {
    width: '100%',
    height: 128,
  },
  sideItemContent: {
    padding: 12,
  },
  sideItemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  sideItemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fbbf24',
    marginBottom: 8,
  },
  addButton: {
    backgroundColor: 'white',
    paddingVertical: 8,
    borderRadius: 50,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'black',
    fontSize: 14,
    fontWeight: '500',
  },
  viewPricesButton: {
    backgroundColor: 'white',
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: 'center',
    marginTop: 32,
  },
  viewPricesText: {
    color: 'black',
    fontSize: 18,
    fontWeight: '500',
  },
  pricesContainer: {
    flex: 1,
    backgroundColor: '#e5e7eb',
  },
  pricesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  backButton: {
    marginRight: 16,
  },
  pricesTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  pricesContent: {
    flex: 1,
    padding: 24,
  },
  pricesCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  pricesSectionTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
    marginTop: 16,
  },
  pricesList: {
    gap: 12,
  },
  priceItem: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  pricesImageContainer: {
    marginTop: 24,
    height: 192,
    borderRadius: 8,
    overflow: 'hidden',
  },
  pricesImage: {
    width: '100%',
    height: '100%',
  },
});

export default ZaiFoodApp;
