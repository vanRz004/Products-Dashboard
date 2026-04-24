const translations: Record<string, string> = {
  electronics: 'Electrónica',
  jewelery: 'Joyería',
  "men's clothing": 'Ropa de Hombre',
  "women's clothing": 'Ropa de Mujer',
}

export function translateCategory(cat: string): string {
  return translations[cat] ?? cat
}
