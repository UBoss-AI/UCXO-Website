'use client';

import { useEffect, useRef, useState } from 'react';
import UcxoLoader from './UcxoLoader';
import { useTranslation } from '@/i18n/LocaleProvider';
import { normalizeModuleNames } from '@/i18n/translate';
import glossary from '@/i18n/glossary.json';
import captures from './current-tour-artwork.json';
import { productScreenSource } from './product-screen-source';

type Screen = keyof typeof captures;

export default function CurrentProductScreen({
  screen,
  alt,
  active,
  theme,
}: {
  screen: Screen;
  alt: string;
  active: boolean;
  theme: 'light' | 'dark';
}) {
  const { locale, t } = useTranslation();
  const [localPreview, setLocalPreview] = useState(false);
  const [loadedScreen, setLoadedScreen] = useState<Screen>();
  useEffect(() => {
    setLocalPreview(['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname));
  }, []);
  const showingStaging = localPreview && loadedScreen === screen;
  // Show the UCXO loader over the frame until this screen's picture has loaded.
  const main = useRef<HTMLImageElement>(null);
  const src = productScreenSource(screen);
  const [readySrc, setReadySrc] = useState<string>();
  useEffect(() => { const img = main.current; if (img?.complete && img.naturalWidth) setReadySrc(src); }, [src]);
  const ready = readySrc === src;

  return (
    <div className="current-product-screen" data-theme={theme}>
      <img
        ref={main}
        src={src}
        onLoad={() => setReadySrc(src)}
        onError={() => setReadySrc(src)}
        width={1306}
        height={897}
        alt={alt ? t(alt) : ''}
        loading={active ? 'eager' : 'lazy'}
        draggable={false}
      />
      {theme === 'dark' && (
        <img src={productScreenSource(screen)} width={1306} height={897}
          alt="" className="current-screen-navigation" aria-hidden="true" draggable={false} />
      )}
      {localPreview && (
        <img
          key={screen}
          src={'/api/local-tour-screen/' + screen + '/'}
          width={1306}
          height={897}
          alt=""
          className="current-staging-screen"
          aria-hidden="true"
          data-loaded={showingStaging}
          loading={active ? 'eager' : 'lazy'}
          draggable={false}
          onLoad={() => setLoadedScreen(screen)}
          onError={() => setLoadedScreen(current => current === screen ? undefined : current)}
        />
      )}
      <div className="current-screen-labels" aria-hidden="true" hidden={showingStaging}>
        {captures[screen].map((row, index) => {
          const fixed = glossary[row.text as keyof typeof glossary] === row.text;
          const text = fixed ? normalizeModuleNames(row.text) : t(row.text);
          const ratio = locale === 'en' ? 1 : Math.min(1, (row.w + 0.2) / Math.max(1, text.length * row.size * 0.53));

          return (
            <span key={index} dir="auto" data-content={row.x >= 25.1 && row.y >= 8}
              style={{
                left: row.x + '%', top: row.y + '%', width: row.w + '%', height: row.h + '%',
                color: row.color, fontSize: row.size * Math.max(0.78, ratio) + 'cqw', fontWeight: row.weight,
              }}>
              {text}
            </span>
          );
        })}
      </div>
      {!ready && <div className="screen-loading" aria-hidden="true"><UcxoLoader size={36} tile/></div>}
    </div>
  );
}
