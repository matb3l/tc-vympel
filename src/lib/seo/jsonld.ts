export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ТЦ «Вымпел»',
    alternateName: 'TC Vympel',
    url: 'https://www.tcvympel.ru',
    logo: 'https://www.tcvympel.ru/images/og/og-main.jpg',
    foundingDate: '1995',
    description:
      'Эксклюзивный дистрибьютор ингредиентов и материалов для мясопереработки в России. Бренды: PROMAR (Испания), Jelu (Германия), Bidar (Казахстан), NDV Foods (Франция).',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+7-495-787-04-76',
        contactType: 'sales',
        areaServed: 'RU',
        availableLanguage: 'Russian',
      },
      {
        '@type': 'ContactPoint',
        telephone: '+7-831-245-31-42',
        contactType: 'sales',
        areaServed: 'RU',
        availableLanguage: 'Russian',
      },
    ],
    address: [
      {
        '@type': 'PostalAddress',
        addressLocality: 'Москва',
        addressCountry: 'RU',
      },
      {
        '@type': 'PostalAddress',
        addressLocality: 'Нижний Новгород',
        addressCountry: 'RU',
      },
      {
        '@type': 'PostalAddress',
        addressLocality: 'Санкт-Петербург',
        addressCountry: 'RU',
      },
    ],
    sameAs: [`https://t.me/tcvympel`],
  };
}