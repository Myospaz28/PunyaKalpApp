
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Switch,
  Alert,
} from 'react-native';

import { useAuth } from '../../context/AuthContext';
import { Language } from '../../types/auth.types';

type Props = {
  language: Language;
  onLogin: () => void;
};

const translations = {
  en: {
    title: 'Create Account',
    subtitle: 'Join PunyaKalp today',
    name: 'Full Name',
    mobile: 'Mobile Number',
    email: 'Email Address (Optional)',
    password: 'Password',
    confirm: 'Confirm Password',
    whatsapp: 'Receive WhatsApp updates',
    register: 'Create Account',
    haveAccount: 'Already have an account?',
    login: 'Login',
    nameError: 'Please enter your full name.',
    mobileError: 'Enter a valid 10 digit mobile number.',
    passwordError:
      'Password must be 8+ characters with uppercase, lowercase, number and special character.',
    matchError: 'Passwords do not match.',
    emailError: 'Please enter a valid email address.',
    success: 'Registration successful. Please login.',
    successTitle: 'Account Created',
    error: 'Unable to create account.',
  },
  mr: {
    title: 'नवीन खाते तयार करा',
    subtitle: 'आजच पुण्यकल्पमध्ये सामील व्हा',
    name: 'पूर्ण नाव',
    mobile: 'मोबाईल नंबर',
    email: 'ईमेल (पर्यायी)',
    password: 'पासवर्ड',
    confirm: 'पासवर्ड पुन्हा टाका',
    whatsapp: 'व्हॉट्सअॅप अपडेट्स मिळवा',
    register: 'खाते तयार करा',
    haveAccount: 'आधीच खाते आहे?',
    login: 'लॉगिन करा',
    nameError: 'कृपया पूर्ण नाव टाका.',
    mobileError: 'योग्य १० अंकी मोबाईल नंबर टाका.',
    passwordError:
      'पासवर्डमध्ये ८ अक्षरे, मोठे-लहान अक्षर, अंक आणि विशेष चिन्ह आवश्यक आहे.',
    matchError: 'दोन्ही पासवर्ड जुळत नाहीत.',
    emailError: 'योग्य ईमेल टाका.',
    success: 'नोंदणी यशस्वी झाली. कृपया लॉगिन करा.',
    successTitle: 'खाते तयार झाले',
    error: 'खाते तयार करता आले नाही.',
  },
  hi: {
    title: 'नया खाता बनाएं',
    subtitle: 'आज ही पुण्यकल्प से जुड़ें',
    name: 'पूरा नाम',
    mobile: 'मोबाइल नंबर',
    email: 'ईमेल (वैकल्पिक)',
    password: 'पासवर्ड',
    confirm: 'पासवर्ड की पुष्टि करें',
    whatsapp: 'WhatsApp अपडेट प्राप्त करें',
    register: 'खाता बनाएं',
    haveAccount: 'पहले से खाता है?',
    login: 'लॉगिन करें',
    nameError: 'कृपया अपना पूरा नाम दर्ज करें।',
    mobileError: 'सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
    passwordError:
      'पासवर्ड में 8 अक्षर, बड़ा-छोटा अक्षर, अंक और विशेष चिन्ह होना चाहिए।',
    matchError: 'दोनों पासवर्ड मेल नहीं खाते।',
    emailError: 'सही ईमेल दर्ज करें।',
    success: 'रजिस्ट्रेशन सफल हुआ। कृपया लॉगिन करें।',
    successTitle: 'अकाउंट बन गया',
    error: 'अकाउंट नहीं बन पाया।',
  },
};

export default function RegisterScreen({ language, onLogin }: Props) {
  const { signup } = useAuth();
  const t = translations[language];

  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [whatsapp, setWhatsapp] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async () => {
    setError('');

    if (!name.trim()) {
      setError(t.nameError);
      return;
    }

    const normalizedMobile = mobile.replace(/\D/g, '');

    if (normalizedMobile.length !== 10) {
      setError(t.mobileError);
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.emailError);
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (!passwordRegex.test(password)) {
      setError(t.passwordError);
      return;
    }

    if (password !== confirmPassword) {
      setError(t.matchError);
      return;
    }

    try {
      setLoading(true);

      await signup({
        name: name.trim(),
        mobile_number: normalizedMobile,
        email: email.trim(),
        password,
        whatsapp_updates: whatsapp,
      });

      Alert.alert(t.successTitle, t.success, [
        {
          text: 'OK',
          onPress: onLogin,
        },
      ]);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          t.error,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandSection}>
          <Text style={styles.logo}>ॐ</Text>
          <Text style={styles.brand}>पुण्यकल्प</Text>
        <Text style={styles.brandEnglish}>PUNYAKALP</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <Text style={styles.label}>{t.name}</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={value => {
              setName(value);
              setError('');
            }}
            placeholder={t.name}
            placeholderTextColor="#999"
            autoCapitalize="words"
            returnKeyType="next"
          />

          <Text style={styles.label}>{t.mobile}</Text>
          <TextInput
            style={styles.input}
            value={mobile}
            onChangeText={value => {
              setMobile(value.replace(/\D/g, ''));
              setError('');
            }}
            placeholder={t.mobile}
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            maxLength={10}
            returnKeyType="next"
          />

          <Text style={styles.label}>{t.email}</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={value => {
              setEmail(value);
              setError('');
            }}
            placeholder={t.email}
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
          />

          <Text style={styles.label}>{t.password}</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={value => {
              setPassword(value);
              setError('');
            }}
            placeholder={t.password}
            placeholderTextColor="#999"
            secureTextEntry
            autoCapitalize="none"
            returnKeyType="next"
          />

          <Text style={styles.label}>{t.confirm}</Text>
          <TextInput
            style={styles.input}
            value={confirmPassword}
            onChangeText={value => {
              setConfirmPassword(value);
              setError('');
            }}
            placeholder={t.confirm}
            placeholderTextColor="#999"
            secureTextEntry
            autoCapitalize="none"
            returnKeyType="done"
          />

          <View style={styles.whatsappRow}>
            <Text style={styles.whatsappText}>{t.whatsapp}</Text>
            <Switch
              value={whatsapp}
              onValueChange={setWhatsapp}
              trackColor={{
                false: '#CCCCCC',
                true: '#DCA58B',
              }}
              thumbColor={whatsapp ? '#8B1E10' : '#FFFFFF'}
            />
          </View>

          <Pressable
            style={[
              styles.registerButton,
              loading && styles.disabledButton,
            ]}
            onPress={handleSignup}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>{t.register} →</Text>
            )}
          </Pressable>

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>{t.haveAccount}</Text>
            <Pressable onPress={onLogin}>
              <Text style={styles.loginLink}>{t.login}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F3',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 30,
    paddingBottom: 40,
  },
  brandSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    fontSize: 40,
    color: '#A52A16',
  },
  brand: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#8B1E10',
  },
  brandEnglish: {
    fontSize: 11,
    letterSpacing: 4,
    color: '#B76A30',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 21,
    borderWidth: 1,
    borderColor: '#F0DED0',
    elevation: 3,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7F160D',
  },
  subtitle: {
    color: '#777777',
    marginTop: 5,
    marginBottom: 15,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A2920',
    marginBottom: 7,
    marginTop: 13,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#EADBD0',
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 12,
    color: '#333333',
    backgroundColor: '#FFFCF9',
    fontSize: 15,
  },
  whatsappRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  whatsappText: {
    flex: 1,
    fontSize: 13,
    color: '#555555',
  },
  registerButton: {
    backgroundColor: '#8B1E10',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 22,
    minHeight: 52,
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 5,
    marginTop: 20,
  },
  loginText: {
    color: '#777777',
    fontSize: 13,
  },
  loginLink: {
    color: '#A52A16',
    fontWeight: 'bold',
    fontSize: 13,
  },
  errorBox: {
    backgroundColor: '#FFF0F0',
    borderColor: '#F3B4B4',
    borderWidth: 1,
    padding: 11,
    borderRadius: 9,
    marginBottom: 10,
  },
  errorText: {
    color: '#C62828',
    fontSize: 13,
  },
});
