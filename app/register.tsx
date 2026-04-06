import { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

import { AuthService } from '../services/AuthService';
import { Theme } from '../constants/AppTheme';
import { AppInput } from '../components/AppInput';
import { AppButton } from '../components/AppButton';

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Aviso", "Por favor, preencha todos os campos.");
      return;
    }

    setIsLoading(true);

    try {
      await AuthService.register({ name, email, password });
      
      Alert.alert(
        "Sucesso!", 
        "Sua conta foi criada com sucesso.",
        [
          { text: "OK", onPress: () => router.push('/') }
        ]
      );
    } catch (error: any) {
      console.log(error);
      const mensagemErro = error.response?.data?.message || "Ocorreu um erro ao criar a conta.";
      Alert.alert("Erro", mensagemErro);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar style="light" />
      
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Finance<Text style={styles.titleHighlight}>App</Text></Text>
        <Text style={styles.subtitle}>Crie sua conta</Text>
      </View>

      <LinearGradient 
        style={styles.glassCardBase}
        colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.01)', 'rgba(255, 255, 255, 0.03)']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
      >
        <View style={styles.cardContent}>
          <AppInput
            label="NOME"
            placeholder="Seu Nome"
            autoCapitalize="words"
            value={name}
            onChangeText={setName}
          />

          <AppInput
            label="E-MAIL"
            placeholder="seu@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <AppInput
            label="SENHA"
            placeholder="••••••••"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />

          <AppButton 
            title="Cadastrar"
            isLoading={isLoading}
            onPress={handleRegister}
          />
        </View>
      </LinearGradient>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Já tem uma conta? </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.signupText}>Fazer Login</Text>
        </TouchableOpacity>
      </View>
      
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    paddingHorizontal: Theme.spacing.lg,
  },

  headerContainer: {
    marginBottom: Theme.spacing.xxl,
    alignItems: 'center',
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    color: Theme.colors.textMain,
    letterSpacing: -1,
  },
  titleHighlight: {
    color: Theme.colors.primary,
  },
  subtitle: {
    fontSize: 16,
    color: Theme.colors.textMuted,
    marginTop: Theme.spacing.sm,
    fontWeight: '500',
  },

  glassCardBase: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },

  cardContent: {
    padding: Theme.spacing.lg,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Theme.spacing.xl,
  },
  footerText: {
    color: Theme.colors.textMuted,
    fontSize: 15,
  },
  signupText: {
    color: Theme.colors.primary,
    fontSize: 15,
    fontWeight: '700',
  },
});
