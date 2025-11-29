import React from 'react'
import { View, Pressable, Text, StyleSheet, Platform, Image } from 'react-native'

const LOGO_MAP = {
  'La Dolce Vita': 'https://logos-world.net/wp-content/uploads/2020/07/Ferrari-Scuderia-Logo.png',
  'Quick Pitstop': 'https://static.vecteezy.com/system/resources/previews/031/712/143/non_2x/toyota-logo-japan-cars-free-vector.jpg',
  'Safe Luxury': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeOYMZSDhz39dpbAFO_D1BdzJVfCI2F2iy9Q&s',
  'Autobahn Classics': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/120px-BMW.svg.png',
  'Light & Lovely Rides': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpuRaAMgewUxv6DL63YI700AsWiHRPUSACKw&s',
  'Exotic Exotics': 'https://wallpapercat.com/w/full/8/b/3/894016-3840x2160-desktop-4k-lamborghini-logo-background-image.jpg',
  'Morning Runners': 'https://uploads.vw-mms.de/system/production/images/vwn/030/144/images/6fa5f9117e680d48f54013112746a318e982207d/DB2019AL01949_web_1600.jpg?1649155356',
  'Eastern Elegance': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-S7Ig4oEhBJmk_ZJHv8ZPe1Z1J1TziRAVFQ&s',
  'Parisian Luxury': 'https://cdn.globalcarsbrands.com/wp-content/uploads/2014/10/Rolls-Royce-Logo.jpg',
  'Sun & Cruise': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Tesla_T_symbol.svg/120px-Tesla_T_symbol.svg.png',
}

function CategoryGridTile({ title, color = '#0b3b5e', onPress, style }) {
  const logoUri = LOGO_MAP[title] || null
  const initials = (title || '')
    .split(/\s+/)
    .slice(0, 2)
    .map(s => s[0])
    .join('')
    .toUpperCase()

  return (
    <View style={[styles.gridItem, style]}>
      <Pressable
        style={({ pressed }) => [styles.button, pressed ? styles.buttonPressed : null]}
        onPress={onPress}
      >
        <View style={[styles.innerContainer, { backgroundColor: 'rgba(255,255,255,0.03)' }]}>
          <View style={styles.logoWrap}>
            {logoUri ? (
              <Image
                source={{ uri: logoUri }}
                style={styles.logo}
                resizeMode="contain"
                onError={() => {}}
                accessibilityLabel={`${title} logo`}
              />
            ) : (
              <View style={styles.initials}>
                <Text style={styles.initialsText}>{initials}</Text>
              </View>
            )}
          </View>

          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        </View>
      </Pressable>
    </View>
  )
}

export default CategoryGridTile

const styles = StyleSheet.create({
  gridItem: {
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 6,
    marginVertical: 8,
    marginHorizontal: 8,
    backgroundColor: 'transparent',
    // Android clip fix
    overflow: Platform.OS === 'android' ? 'hidden' : 'visible',
  },
  button: {
    flex: 1,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  innerContainer: {
    width: '100%',
    minHeight: 140,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.04)',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
  },
  logoWrap: {
    marginBottom: 10,
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  logo: {
    width: 68,
    height: 40,
  },
  initials: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initialsText: {
    color: '#021027',
    fontWeight: '900',
    fontSize: 20,
  },
  title: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 15,
    textAlign: 'center',
  },
})