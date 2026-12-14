import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Sharing from 'expo-sharing';
import React, { useRef, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { captureRef } from 'react-native-view-shot';
import { ALTAR_HERO_IMAGE } from '../data/localWallpapers';
import { isEn } from '../i18n';
import { DailyPhrase } from '../types/content';

interface ShareQuoteModalProps {
  visible: boolean;
  phrase: DailyPhrase;
  onClose: () => void;
}

export function ShareQuoteModal({
  visible,
  phrase,
  onClose,
}: ShareQuoteModalProps) {
  const cardRef = useRef<any>(null);
  const [sharing, setSharing] = useState(false);

  const handleShareImage = async () => {
    if (!cardRef.current) return;
    setSharing(true);
    try {
      const uri = await captureRef(cardRef.current, {
        format: 'png',
        quality: 1,
      });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'image/png',
          dialogTitle: isEn
            ? 'Share daily quote card'
            : 'Compartir tarjeta de frase del día',
        });
      }
    } catch {
      Alert.alert(
        isEn ? 'Error' : 'Error',
        isEn
          ? 'Could not generate the image card.'
          : 'No se pudo generar la imagen.'
      );
    } finally {
      setSharing(false);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          {/* Tarjeta que se captura como imagen PNG */}
          <View ref={cardRef} collapsable={false} style={styles.captureCard}>
            <LinearGradient
              colors={['#1E1630', '#110D1B', '#09070E']}
              style={styles.cardInner}
            >
              <View style={styles.heroWrap}>
                <Image source={ALTAR_HERO_IMAGE} style={styles.heroImg} />
                <LinearGradient
                  colors={['transparent', '#151022']}
                  style={StyleSheet.absoluteFill}
                />
              </View>

              <Text style={styles.cardKicker}>
                {isEn ? '✨ DAILY QUOTE' : '✨ FRASE DEL DÍA'}
              </Text>
              <Text style={styles.cardTitle}>{phrase.title}</Text>
              <Text style={styles.cardQuote}>“{phrase.phrase}”</Text>

              <View style={styles.cardDivider} />

              <Text style={styles.cardPrayer}>{phrase.prayer}</Text>

              <View style={styles.cardFooter}>
                <Ionicons name="flame" size={14} color="#D4AF37" />
                <Text style={styles.brandText}>
                  {isEn
                    ? 'Altar of the White Lady · Google Play'
                    : 'Altar de la Niña Blanca · Google Play'}
                </Text>
              </View>
            </LinearGradient>
          </View>

          <TouchableOpacity
            style={styles.shareBtn}
            onPress={handleShareImage}
            disabled={sharing}
            activeOpacity={0.85}
          >
            <Ionicons name="image-outline" size={18} color="#120E08" />
            <Text style={styles.shareBtnText}>
              {sharing
                ? isEn
                  ? 'Creating image...'
                  : 'Creando imagen...'
                : isEn
                ? 'Share as Image Card'
                : 'Compartir como imagen'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeText}>{isEn ? 'Close' : 'Cerrar'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(5, 4, 10, 0.9)',
    justifyContent: 'center',
    padding: 20,
  },
  sheet: {
    alignItems: 'center',
    gap: 14,
  },
  captureCard: {
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#D4AF37',
  },
  cardInner: {
    padding: 20,
    alignItems: 'center',
  },
  heroWrap: {
    width: '100%',
    height: 120,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 14,
  },
  heroImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardKicker: {
    color: '#D4AF37',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: 6,
  },
  cardTitle: {
    color: '#F6F1E7',
    fontSize: 19,
    fontWeight: '800',
    textAlign: 'center',
  },
  cardQuote: {
    color: '#EFE7D6',
    fontSize: 15,
    lineHeight: 22,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 10,
  },
  cardDivider: {
    width: 60,
    height: 1.5,
    backgroundColor: 'rgba(212, 175, 55, 0.5)',
    marginVertical: 14,
  },
  cardPrayer: {
    color: '#CFC6DE',
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },
  cardFooter: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  brandText: {
    color: '#D4AF37',
    fontSize: 11,
    fontWeight: '800',
  },
  shareBtn: {
    width: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  shareBtnText: {
    color: '#120E08',
    fontSize: 15,
    fontWeight: '800',
  },
  closeBtn: {
    paddingVertical: 6,
  },
  closeText: {
    color: '#A79EB8',
    fontSize: 14,
  },
});
