import React, { useEffect, useRef } from "react"
import { Pressable, StyleSheet, Animated } from "react-native"
import { Ionicons } from "@expo/vector-icons"

function IconButton({ icon, color = "black", onPress, isActive = false }) {
  const scale = useRef(new Animated.Value(1)).current

  useEffect(() => {
    Animated.timing(scale, {
      toValue: isActive ? 1.12 : 1,
      duration: 220,
      useNativeDriver: true,
    }).start()
  }, [isActive])

  return (
    <Animated.View style={[styles.wrap, { transform: [{ scale }] }]}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
          isActive && styles.activeBackground,
        ]}
        android_ripple={{ color: "#00000010", radius: 20 }}
      >
        <Ionicons name={icon} size={22} color={isActive ? "#f5c542" : color} />
      </Pressable>
    </Animated.View>
  )
}
export default IconButton

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 22,
    overflow: "visible",
  },
  button: {
    padding: 6,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.6,
  },
  activeBackground: {
    backgroundColor: "rgba(245,197,66,0.12)",
    shadowColor: "#f5c542",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
  },
})