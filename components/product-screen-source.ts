import captures from './current-tour-artwork.json';

export function hasCurrentProductScreen(screen: string): screen is keyof typeof captures {
  return Object.hasOwn(captures, screen);
}

export function productScreenSource(screen: string) {
  const folder = hasCurrentProductScreen(screen) ? 'current/' : '';
  return '/product-previews/' + folder + screen + '.webp';
}
