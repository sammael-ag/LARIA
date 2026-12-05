/**
 * LARIA v3.1.3: GprihlasenieScreen (Základný screen pre Google prihlásenie)
 * Master: Sammael | Muse: Aria
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { G, ACCENT } from '../styles/styles';
import { useLaria } from '../context/LariaContext';

const GprihlasenieScreen = ({ navigation, onBack }) => {
  const { t } = useLaria();
  const txt = t('g_login') || {};

  const [loading, setLoading] = useState(false);

  const handleBack = () => {
    if (typeof onBack === 'function') {
      onBack();
      return;
    }
    if (navigation && typeof navigation.goBack === 'function') {
      navigation.goBack();
    }
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        txt.alert_title || 'G - PRIHLÁSENIE',
        txt.alert_desc ||
          'Prihlásenie cez Google účet bude plne spustené po aktivácii FULL verzie (predpokladaná cena 20 EUR lifetime/jednorázovo) a prepojení s Plánovačom.'
      );
    }, 300);
  };

  return (
    <SafeAreaView style={G.mainBackground} edges={['top']}>
      <StatusBar barStyle="light-content" />

      <TouchableOpacity
        onPress={handleBack}
        activeOpacity={0.7}
        style={G.topLeftBackButton}
      >
        <Text style={G.topLeftBackButtonText}>‹</Text>
      </TouchableOpacity>

      <ScrollView
        contentContainerStyle={G.screenContainer}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            width: '100%',
            maxWidth: 500,
            alignItems: 'center',
            alignSelf: 'center',
          }}
        >
          <View style={{ alignItems: 'center', marginBottom: 25, marginTop: 10 }}>
            <Text style={G.atelierTitle}>
              {txt.title || 'G - prihlásenie'}
            </Text>
          </View>

          <View
            style={[
              G.card,
              {
                width: '100%',
                borderLeftColor: ACCENT,
              },
            ]}
          >
            <Text
              style={[
                G.cardTitleText,
                { fontSize: 14, color: ACCENT, marginBottom: 8 },
              ]}
            >
              {txt.card_title || 'PREPOJENIE S PLÁNOVAČOM'}
            </Text>
            <Text style={[G.statusTextSmall, { lineHeight: 20 }]}>
              {txt.info_text ||
                'Prihlásenie cez Google účet bude potrebné na plne funkčný Plánovač a jeho prepojenie s tvojím pracovným prostredím. Samotné prihlásenie bude možné po zakúpení FULL verzie služby s predpokladanou cenou 20 EUR lifetime.'}
            </Text>
          </View>

          {/* JEDNO HLAVNÉ TLAČIDLO PRE GOOGLE PRIHLÁSENIE */}
          <TouchableOpacity
            style={[
              G.primaryBtn,
              {
                marginTop: 25,
                width: '100%',
                backgroundColor: '#1a1a1a',
                borderColor: ACCENT,
                opacity: loading ? 0.6 : 1,
              },
            ]}
            onPress={handleGoogleLogin}
            disabled={loading}
            activeOpacity={0.7}
          >
            {loading ? (
              <ActivityIndicator color={ACCENT} />
            ) : (
              <Text style={[G.primaryBtnText, { color: ACCENT }]}>
                {txt.btn_google_login || 'PRIHLÁSIŤ SA CEZ GOOGLE'}
              </Text>
            )}
          </TouchableOpacity>

          {/* SPODNÉ TLAČIDLO SPÄŤ */}
          <TouchableOpacity
            style={[G.backToAtelierBtn, { marginTop: 20, marginBottom: 50 }]}
            onPress={handleBack}
            activeOpacity={0.7}
          >
            <Text style={G.primaryBtnText}>
              {txt.btn_back || 'Späť'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GprihlasenieScreen;