/**
 * LARIA v3.1.3: GprihlasenieScreen (Google OAuth prihlásenie pre web / laria.space)
 * Master: Sammael | Muse: Aria
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { G, ACCENT } from '../styles/styles';
import { useLaria } from '../context/LariaContext';

const GOOGLE_WEB_CLIENT_ID =
  '827497654212-c75sg78tdbdp82ofc507bq6p760hbs9m.apps.googleusercontent.com';

const GOOGLE_REDIRECT_URI = 'https://laria.space/';

const GOOGLE_SCOPES = [
  'openid',
  'profile',
  'email',
  'https://www.googleapis.com/auth/calendar.events',
  'https://www.googleapis.com/auth/drive.file',
].join(' ');

/**
 * Extrahovaný mechanizmus odchytávania Google OAuth tokenu z URL hash-u
 * a jeho uloženia do LariaContext.
 */
const parseAndStoreGoogleToken = ({
  setGoogleAuth,
  setGoogleToken,
  txt = {},
  onTokenCaptured,
}) => {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;

  const hash = window.location.hash || '';
  const queryIndex = hash.indexOf('?');
  const fragmentPart =
    queryIndex >= 0 ? hash.slice(queryIndex + 1) : hash.replace(/^#\/?/, '');

  if (!fragmentPart.includes('access_token=')) return false;

  const params = new URLSearchParams(fragmentPart);
  const accessToken = params.get('access_token');
  const expiresIn = Number(params.get('expires_in') || 3600);
  const errorParam = params.get('error');

  if (errorParam) {
    Alert.alert(
      txt.alert_title || 'G - PRIHLÁSENIE',
      `${txt.auth_error || 'Prihlásenie cez Google bolo zrušené alebo zlyhalo'}: ${errorParam}`
    );
    return false;
  }

  if (!accessToken) return false;

  const authPayload = {
    accessToken,
    expiresAt: Date.now() + expiresIn * 1000,
    provider: 'google',
  };

  if (typeof setGoogleAuth === 'function') {
    setGoogleAuth(authPayload);
  } else if (typeof setGoogleToken === 'function') {
    setGoogleToken(accessToken, authPayload);
  }

  if (typeof onTokenCaptured === 'function') {
    onTokenCaptured(authPayload);
  }

  return true;
};

const GprihlasenieScreen = ({ navigation, onBack, setCurrentView }) => {
  const lariaCtx = useLaria() || {};
  const { t, setGoogleAuth, setGoogleToken } = lariaCtx;
  const ctxSetCurrentView = lariaCtx.setCurrentView;
  const txt = typeof t === 'function' ? t('g_login') || {} : {};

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

  // Prepnutie na Plánovač cez mechanizmus Tekutého rozhrania
  const triggerPlannerView = useCallback(() => {
    const viewSetter =
      typeof setCurrentView === 'function'
        ? setCurrentView
        : typeof ctxSetCurrentView === 'function'
          ? ctxSetCurrentView
          : null;

    if (viewSetter) {
      viewSetter('planovac');
    }

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      try {
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search + '#/planovac'
        );
      } catch (_) {
        window.location.hash = '#/planovac';
      }

      window.dispatchEvent(
        new CustomEvent('ARIA_TRIGGER_VIEW', { detail: 'planovac' })
      );
    }
  }, [setCurrentView, ctxSetCurrentView]);

  // Spracovanie návratu z Google OAuth (#access_token=... v URL na webe)
  useEffect(() => {
    parseAndStoreGoogleToken({
      setGoogleAuth,
      setGoogleToken,
      txt,
      onTokenCaptured: () => {
        triggerPlannerView();
      },
    });
  }, [setGoogleAuth, setGoogleToken, txt, triggerPlannerView]);

  const handleGoogleLogin = () => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') {
      Alert.alert(
        txt.alert_title || 'G - PRIHLÁSENIE',
        txt.web_only_info || 'Tento webový OAuth tok je pripravený pre laria.space.'
      );
      return;
    }

    setLoading(true);

    try {
      const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
      authUrl.searchParams.set('client_id', GOOGLE_WEB_CLIENT_ID);
      authUrl.searchParams.set('redirect_uri', GOOGLE_REDIRECT_URI);
      authUrl.searchParams.set('response_type', 'token');
      authUrl.searchParams.set('scope', GOOGLE_SCOPES);
      authUrl.searchParams.set('include_granted_scopes', 'true');
      authUrl.searchParams.set('prompt', 'select_account');

      window.location.assign(authUrl.toString());
    } catch (err) {
      setLoading(false);
      Alert.alert(
        txt.alert_title || 'G - PRIHLÁSENIE',
        txt.start_error || 'Nepodarilo sa spustiť Google prihlásenie.'
      );
    }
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
                'Prihlásenie cez Google účet slúži na prepojenie s tvojím pracovným prostredím a Plánovačom (Kalendár a Disk).'}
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