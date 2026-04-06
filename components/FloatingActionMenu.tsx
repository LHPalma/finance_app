import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing, Dimensions, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../constants/AppTheme';

const { width } = Dimensions.get('window');

const POPOVER_OPTIONS = [
  { id: '1', label: 'Receita', color: '#22c55e' },
  { id: '2', label: 'Despesa', color: Theme.colors.error },
  { id: '3', label: 'Despesa Cartão de Crédito', color: Theme.colors.primary },
  { id: '4', label: 'Transferência', color: '#c55622ff' },
];

export default function CustomBottomBar() {
  const [isOpen, setIsOpen] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  const toggleMenu = () => {
    const toValue = isOpen ? 0 : 1;
    setIsOpen(!isOpen);
    
    Animated.timing(animation, {
      toValue,
      duration: 300,
      useNativeDriver: true,
      easing: Easing.out(Easing.back(1.2)),
    }).start();
  };

  const closeMenu = () => {
    if (!isOpen) return;
    setIsOpen(false);
    Animated.timing(animation, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
      easing: Easing.in(Easing.ease),
    }).start();
  };

  const bgOpacity = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.7],
  });

  const rotation = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '-45deg'],
  });

  const popoverTranslateY = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [20, 0], // Sobe uns pixels
  });

  const popoverOpacity = animation.interpolate({
    inputRange: [0, 0.6, 1],
    outputRange: [0, 1, 1],
  });

  return (
    <View style={styles.container} pointerEvents="box-none">
      
      {/* Backdrop para fechar */}
      {isOpen && (
        <Animated.View style={[styles.backdrop, { opacity: bgOpacity }]}>
          <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill}>
            <Pressable style={StyleSheet.absoluteFill} onPress={closeMenu} />
          </BlurView>
        </Animated.View>
      )}

      {/* Popover em Balão */}
      <Animated.View 
        style={[
          styles.popoverContainer, 
          { 
            opacity: popoverOpacity, 
            transform: [{ translateY: popoverTranslateY }] 
          }
        ]}
        pointerEvents={isOpen ? 'auto' : 'none'}
      >
        <View style={styles.popoverBubble}>
          {POPOVER_OPTIONS.map((item, index) => (
            <TouchableOpacity 
              key={item.id} 
              style={[
                styles.popoverItem, 
                index !== POPOVER_OPTIONS.length - 1 && styles.popoverItemBorder
              ]}
              onPress={() => {
                console.log(`Clicou em: ${item.label}`);
                closeMenu();
              }}
            >
              <View style={[styles.popoverCircleLine, { borderColor: item.color }]} />
              <View style={styles.popoverTextLineWrapper}>
                <Text style={styles.popoverTextLabel}>{item.label}</Text>
                <View style={styles.popoverDashedLine} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
        {/* O biquinho do balão apontando pro X */}
        <View style={styles.popoverTail} />
      </Animated.View>

      {/* Barra Inferior (Bottom Bar) */}
      <View style={styles.bottomBar}>
        
        {/* Esquerda */}
        <View style={styles.barActionsGroup}>
          <TouchableOpacity style={styles.barActionCircle}>
            <Ionicons name="home-outline" size={20} color={Theme.colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.barActionCircle}>
            <Ionicons name="list-outline" size={20} color={Theme.colors.textMuted} />
          </TouchableOpacity>
        </View>

        {/* GAP central para o Botão Principal. O botão fica absoluto por cima */}
        <View style={styles.centerGap} />

        {/* Direita */}
        <View style={styles.barActionsGroup}>
          <TouchableOpacity style={styles.barActionCircle}>
            <Ionicons name="pie-chart-outline" size={20} color={Theme.colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.barActionCircle}>
            <Ionicons name="person-outline" size={20} color={Theme.colors.textMuted} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Botão Principal Central (+ / X) FLUTUANTE na Barra */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={toggleMenu}
        style={[
          styles.mainButtonWrapper,
          isOpen && styles.mainButtonWrapperActive // Muda estilo se quiser qnd vira X
        ]}
      >
        <Animated.View
          style={[
            styles.mainButton,
            { transform: [{ rotate: rotation }] },
            isOpen && { borderColor: Theme.colors.primary, borderWidth: 2, backgroundColor: '#000' }
          ]}
        >
          <Ionicons name="add" size={32} color={isOpen ? Theme.colors.primary : "#000"} />
        </Animated.View>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  // Popover Bubble
  popoverContainer: {
    position: 'absolute',
    bottom: 100, // Acima do bottom bar
    alignSelf: 'center',
    width: 200,
    zIndex: 10,
  },
  popoverBubble: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: '#222222', // 100% sólido, 0% transparência
    overflow: 'hidden',
  },
  popoverItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  popoverItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  popoverCircleLine: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    marginRight: 16,
  },
  popoverTextLineWrapper: {
    flex: 1,
  },
  popoverTextLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 4,
  },
  popoverDashedLine: {
    height: 1,
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    borderStyle: 'dashed',
    borderRadius: 1,
  },
  popoverTail: {
    position: 'absolute',
    bottom: -8,
    alignSelf: 'center',
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 10,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#222222', // Coringa para fechar com a mesma cor sólida
  },

  // Bottom NavBar Core
  bottomBar: {
    flexDirection: 'row',
    height: 70,
    backgroundColor: Theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  barActionsGroup: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  centerGap: {
    width: 70, // Espaço exato no meio pro botão
  },
  barActionCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: Theme.colors.textMuted,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },

  // Central FAB Hovering
  mainButtonWrapper: {
    position: 'absolute',
    bottom: 25, // Fica sobrepondo a bottom bar e saindo um pouco dela
    alignSelf: 'center',
    zIndex: 10,
  },
  mainButtonWrapperActive: {
    // se precisar de fundo diferente no entorno
  },
  mainButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Theme.colors.primary, 
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,               // Borda branca ou preta conforme mockup pra destacar
    borderColor: Theme.colors.background, 
    // shadow
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

