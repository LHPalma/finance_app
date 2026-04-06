import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Platform,
  FlatList,
  Dimensions,
  Pressable,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../constants/AppTheme';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import FloatingActionMenu from '../components/FloatingActionMenu';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.78; 
const COFRE_WIDTH = width * 0.42; 
const SPACING = 16;

const mockAccounts = [
  { id: '1', title: 'Itaú Personalité', balance: 'R$ 10.230,20', differenceValue: 'R$ 500,00', percentage: '4.2%', isPositive: true },
  { id: '2', title: 'Nubank', balance: 'R$ 2.500,00', differenceValue: 'R$ 100,00', percentage: '1.2%', isPositive: true },
  { id: '3', title: 'C6 Bank', balance: 'R$ 1.500,00', differenceValue: 'R$ 50,00', percentage: '0.8%', isPositive: false },
  { id: '4', title: 'Banco Inter', balance: 'R$ 5.200,80', differenceValue: 'R$ 210,00', percentage: '2.5%', isPositive: true },
  { id: '5', title: 'Avenue Sec.', balance: 'US$ 1.450,00', differenceValue: 'US$ 15,00', percentage: '0.3%', isPositive: false },
];

const mockCards = [
  { id: '1', title: 'Black Mastercard', balance: 'R$ 3.500,00', limit: 'R$ 20.000,00', ending: '4321' },
  { id: '2', title: 'Visa Infinite', balance: 'R$ 1.200,00', limit: 'R$ 15.000,00', ending: '9876' },
  { id: '3', title: 'Nubank Ultra', balance: 'R$ 800,50', limit: 'R$ 10.000,00', ending: '1122' },
  { id: '4', title: 'C6 Carbon', balance: 'R$ 9.150,00', limit: 'R$ 30.000,00', ending: '8877' },
  { id: '5', title: 'XP Visa Infinite', balance: 'R$ 0,00', limit: 'R$ 12.500,00', ending: '5544' },
];

const CONSOLIDATED_BALANCE = 'R$ 14.230,20';

export default function HomeScreen() {
  const router = useRouter();

  const [accounts, setAccounts] = useState(mockAccounts);
  const accountsListRef = useRef<FlatList>(null);
  
  const [cards, setCards] = useState(mockCards);
  const cardsListRef = useRef<FlatList>(null);

  const scrollToAccount = (index: number) => {
    accountsListRef.current?.scrollToOffset({
      offset: index * (COFRE_WIDTH + SPACING),
      animated: true,
    });
  };

  const scrollToCard = (index: number) => {
    cardsListRef.current?.scrollToOffset({
      offset: index * (CARD_WIDTH + SPACING),
      animated: true,
    });
  };

  const toggleAccountStatus = (id: string) => {
    setAccounts(accounts.map(acc => 
      acc.id === id ? { ...acc, isPositive: !acc.isPositive } : acc
    ));
  };

  const renderAccount = ({ item, index }: { item: typeof mockAccounts[0], index: number }) => {
    const diffColor = item.isPositive ? '#22c55e' : Theme.colors.error;
    const diffSign = item.isPositive ? '+' : '-';

    return (
      <Pressable 
        style={{ width: COFRE_WIDTH }}
        onPress={() => scrollToAccount(index)}
      >
        <LinearGradient 
          style={styles.cofreBase}
          colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.01)', 'rgba(255, 255, 255, 0.03)']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
        >
          <View style={styles.cofreContent}>
            <View>
              <Text style={styles.cofreTitle} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.cofreBalance}>{item.balance}</Text>
            </View>
            
            <TouchableOpacity 
              activeOpacity={0.7} 
              onPress={() => toggleAccountStatus(item.id)}
              style={[styles.cofreBadge, { backgroundColor: `${diffColor}15` }]}
            >
              <Text style={[styles.cofreBadgeText, { color: diffColor }]}>
                {diffSign}{item.percentage}
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Pressable>
    );
  };

  const renderCard = ({ item, index }: { item: typeof mockCards[0], index: number }) => {
    return (
      <Pressable 
        style={styles.cardContainer}
        onPress={() => scrollToCard(index)}
      >
        <LinearGradient 
          style={styles.glassCardBase}
          colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.01)', 'rgba(255, 255, 255, 0.03)']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
        >
          <View style={styles.cardContent}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <View style={styles.cardLogo}>
                <View style={styles.cardLogoCircle1} />
                <View style={styles.cardLogoCircle2} />
              </View>
            </View>

            <View style={styles.cardBody}>
              <Text style={styles.balanceValue}>{item.balance}</Text>
              <Text style={styles.cardLimit}>Limite disponível: {item.limit}</Text>
            </View>

            <Text style={styles.cardNumber}>
              ••••  ••••  ••••  {item.ending}
            </Text>
          </View>
        </LinearGradient>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.heroSection}>
          <View style={styles.heroHeaderRow}>
            <View>
              <Text style={styles.heroGreeting}>Olá, Laranxinha 👋</Text>
              <Text style={styles.heroTitle}>Saldo Consolidado</Text>
            </View>
            <TouchableOpacity 
              style={styles.avatarButton}
              onPress={() => router.push('/profile')}
              activeOpacity={0.7}
            >
              <LinearGradient
                colors={['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)']}
                style={styles.avatarGradient}
              >
                <Text style={styles.avatarText}>L</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <Text style={styles.heroBalance}>{CONSOLIDATED_BALANCE}</Text>


        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeader}>Suas contas</Text>
          <FlatList
            ref={accountsListRef}
            data={accounts}
            keyExtractor={item => item.id}
            renderItem={renderAccount}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={COFRE_WIDTH + SPACING}
            snapToAlignment="start"
            decelerationRate="fast"
            ItemSeparatorComponent={() => <View style={{ width: SPACING }} />}
            contentContainerStyle={{
              paddingHorizontal: (width - (COFRE_WIDTH * 2 + SPACING)) / 2,
            }}
          />
        </View>

        <View style={[styles.sectionContainer, { marginTop: 32 }]}>
          <Text style={styles.sectionHeader}>Meus cartões</Text>
          <FlatList
            ref={cardsListRef}
            data={cards}
            keyExtractor={item => item.id}
            renderItem={renderCard}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={CARD_WIDTH + SPACING}
            snapToAlignment="start"
            decelerationRate="fast"
            ItemSeparatorComponent={() => <View style={{ width: SPACING }} />}
            contentContainerStyle={{
              paddingHorizontal: (width - CARD_WIDTH) / 2,
            }}
          />
        </View>
      </ScrollView>

      <FloatingActionMenu />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingTop: Platform.OS === 'android' ? 40 : 0,
  },
  
  heroSection: {
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.md,
    marginBottom: Theme.spacing.xl,
  },
  heroHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  avatarButton: {
    borderRadius: 24,
    overflow: 'hidden',
  },
  avatarGradient: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  },
  heroGreeting: {
    color: Theme.colors.textMuted,
    fontSize: 14,
    fontWeight: '500',
  },
  heroTitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 24,
  },
  heroBalance: {
    color: '#ffffff',
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: -1.5,
    marginTop: 4,
  },



  sectionContainer: {
  },
  sectionHeader: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
    paddingHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.md,
  },

  cofreBase: {
    height: 140,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  cofreContent: {
    padding: Theme.spacing.md,
    flex: 1,
    justifyContent: 'space-between',
  },
  cofreTitle: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  cofreBalance: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: 4,
  },
  cofreBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.02)',
  },
  cofreBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },

  cardContainer: {
    width: CARD_WIDTH,
  },
  glassCardBase: {
    height: 220,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  cardContent: {
    padding: Theme.spacing.lg,
    flex: 1,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1,
  },
  cardTitle: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  cardLogo: {
    flexDirection: 'row',
    width: 36,
  },
  cardLogoCircle1: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    position: 'absolute',
    left: 0,
  },
  cardLogoCircle2: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    position: 'absolute',
    left: 14,
  },
  cardBody: {
    marginTop: Theme.spacing.md,
    zIndex: 1,
  },
  balanceValue: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1,
  },
  cardLimit: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
  },
  cardNumber: {
    color: 'rgba(255, 255, 255, 0.3)',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 2,
    zIndex: 1,
  },
});
