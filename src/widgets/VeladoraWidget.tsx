import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';

export interface VeladoraWidgetProps {
  isLit: boolean;
  candleName?: string;
  remainingText?: string;
  intention?: string;
  accentColor?: string;
  waxColor?: string;
  /** 0 a 100 según cuánto tiempo queda de las 24 horas */
  remainingPercent?: number;
}

export function VeladoraWidget({
  isLit,
  candleName = 'Veladora Virtual',
  remainingText = '',
  intention = '',
  accentColor = '#D4AF37',
  waxColor = '#F5F2EB',
  remainingPercent = 100,
}: VeladoraWidgetProps) {
  const clamped = Math.max(12, Math.min(100, Math.round(remainingPercent)));
  const glassHeight = 66;
  const waxHeight = Math.round((glassHeight * clamped) / 100);
  const emptyHeight = Math.max(0, glassHeight - waxHeight);

  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{
        height: 'match_parent',
        width: 'match_parent',
        backgroundColor: '#120F1A',
        borderRadius: 20,
        padding: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#362D47',
      }}
    >
      {/* Columna izquierda: Veladora visual */}
      <FlexWidget
        style={{
          width: 56,
          height: 'match_parent',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          marginRight: 10,
        }}
      >
        {/* Flama */}
        {isLit ? (
          <FlexWidget
            style={{
              width: 24,
              height: 24,
              borderRadius: 12,
              backgroundColor: '#FFA00044',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: -2,
            }}
          >
            <FlexWidget
              style={{
                width: 10,
                height: 16,
                borderRadius: 8,
                backgroundColor: '#FFB300',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingBottom: 2,
              }}
            >
              <FlexWidget
                style={{
                  width: 5,
                  height: 7,
                  borderRadius: 4,
                  backgroundColor: '#FFFDE7',
                }}
              />
            </FlexWidget>
          </FlexWidget>
        ) : (
          <FlexWidget
            style={{
              width: 6,
              height: 10,
              borderRadius: 3,
              backgroundColor: '#4A4259',
              marginBottom: 2,
            }}
          />
        )}

        {/* Vaso de la veladora con cera proporcional al tiempo restante */}
        <FlexWidget
          style={{
            width: 36,
            height: glassHeight,
            borderRadius: 8,
            backgroundColor: '#1D1828',
            borderWidth: 1,
            borderColor: '#4D4363',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            overflow: 'hidden',
          }}
        >
          {emptyHeight > 0 ? (
            <FlexWidget style={{ width: 'match_parent', height: emptyHeight }} />
          ) : null}
          <FlexWidget
            style={{
              width: 'match_parent',
              height: isLit ? waxHeight : 26,
              backgroundColor: isLit
                ? (waxColor as `#${string}`)
                : '#352F42',
            }}
          />
        </FlexWidget>
      </FlexWidget>

      {/* Columna derecha: Información y tiempo */}
      <FlexWidget
        style={{
          flex: 1,
          height: 'match_parent',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <FlexWidget
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: 'match_parent',
          }}
        >
          <TextWidget
            text="NIÑA BLANCA"
            style={{
              fontSize: 10,
              fontWeight: 'bold',
              color: '#D4AF37',
            }}
          />
          <TextWidget
            text={isLit ? `${clamped}%` : 'OFF'}
            style={{
              fontSize: 10,
              fontWeight: 'bold',
              color: isLit ? '#69F0AE' : '#8B839B',
            }}
          />
        </FlexWidget>

        <TextWidget
          text={isLit ? candleName : 'Sin veladora activa'}
          style={{
            fontSize: 15,
            fontWeight: 'bold',
            color: isLit ? (accentColor as `#${string}`) : '#F6F1E7',
            marginTop: 4,
          }}
        />
        <TextWidget
          text={isLit ? remainingText : 'Toca para encender por 24h'}
          style={{
            fontSize: 12,
            color: '#DFD8EA',
            marginTop: 2,
          }}
        />

        {isLit && intention ? (
          <TextWidget
            text={`“${intention}”`}
            maxLines={1}
            style={{
              fontSize: 10,
              fontStyle: 'italic',
              color: '#A79EB8',
              marginTop: 4,
            }}
          />
        ) : (
          <TextWidget
            text="Altar de la Niña Blanca"
            style={{
              fontSize: 10,
              color: '#7E768E',
              marginTop: 4,
            }}
          />
        )}
      </FlexWidget>
    </FlexWidget>
  );
}
