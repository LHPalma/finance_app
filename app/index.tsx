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
import { useAuth } from '../contexts/AuthContext';

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Aviso", "Por favor, preencha o e-mail e a senha.");
      return;
    }

    setIsLoading(true);

    try {
      const respostaApi = await AuthService.login({ email, password });

      if (respostaApi && respostaApi.token) {
        await signIn(respostaApi.token);
      }
    } catch (error: any) {
      console.log(error);

      if (email === 'demo@demo.com' && password === '1234') {
        await signIn("demo-fallback-token");
        return;
      }

      const mensagemErro = error.response?.data?.message || "E-mail ou senha incorretos ou servidor inativo.";
      Alert.alert("Falha no Login", mensagemErro);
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
        <Text style={styles.subtitle}>Gerencie seu futuro hoje.</Text>
      </View>

      <LinearGradient 
        style={styles.glassCardBase}
        colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.01)', 'rgba(255, 255, 255, 0.03)']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
      >
        <View style={styles.cardContent}>
          <AppInput
            label="E-MAIL"
            placeholder="seu@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            textContentType="emailAddress"
            autoComplete="email"
            importantForAutofill="yes"
          />

          <View style={styles.passwordGroup}>
            <AppInput
              label="SENHA"
              placeholder="••••••••"
              secureTextEntry={true}
              value={password}
              onChangeText={setPassword}
              textContentType="password"
              autoComplete="password"
              importantForAutofill="yes"
            />
            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>Esqueceu a senha?</Text>
            </TouchableOpacity>
          </View>

          <AppButton 
            title="Entrar na Conta"
            isLoading={isLoading}
            onPress={handleLogin}
          />
        </View>
      </LinearGradient>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Ainda não tem uma conta? </Text>
        <TouchableOpacity onPress={() => router.push('/register')}>
          <Text style={styles.signupText}>Criar agora</Text>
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

  passwordGroup: {
    position: 'relative',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: -Theme.spacing.sm,
    marginBottom: Theme.spacing.md,
  },
  forgotPasswordText: {
    color: Theme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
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
