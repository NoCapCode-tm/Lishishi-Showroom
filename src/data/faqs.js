import { LOCALIZED_FAQS } from './localized/faqs.i18n.js';

export const PAGE_FAQS = {
  home: [
    {
      q: 'What does Lishishi Showroom specialize in?',
      a: 'Lishishi Showroom is an independent Seoul-based luxury fashion showroom connecting European and North American fashion houses with premier department stores, concept boutiques, and retail partners across 14 Asia-Pacific markets.'
    },
    {
      q: 'Which Asia-Pacific markets does Lishishi Showroom cover?',
      a: 'Our active network spans 14 priority markets across North Asia (South Korea, Japan, China Mainland, Hong Kong SAR, Taiwan), Southeast Asia (Singapore, Thailand, Indonesia, Vietnam, Philippines, Malaysia), and Oceania & India (Australia, New Zealand, India).'
    },
    {
      q: 'How does Lishishi select brands for its portfolio?',
      a: 'We maintain an intentionally selective portfolio of independent luxury labels defined by enduring craftsmanship, distinct aesthetic point of view, commercial readiness, and strong alignment with APAC consumer tastes.'
    }
  ],
  about: [
    {
      q: 'Who is the founder of Lishishi Showroom?',
      a: 'Lishishi Showroom was founded by Ashlee Yoon, drawing on her luxury industry background across Gucci, Valentino, and Milanese wholesale leadership as APAC Manager Sales Assistant at 247 Showroom.'
    },
    {
      q: 'How does Lishishi Showroom approach luxury brand expansion in Asia-Pacific?',
      a: 'Rather than rushing broad distribution, Lishishi aligns brand identity, cultural translation, and selective retail placement across 14 Asia-Pacific markets to build enduring desire and full-price performance.'
    }
  ],
  services: [
    {
      q: 'Does Lishishi Showroom handle both market entry strategy and seasonal wholesale?',
      a: 'Yes. Our eight connected capabilities guide brands end-to-end from market readiness review and cultural positioning through private buyer appointments, wholesale order management, and long-term retail partnership growth.'
    },
    {
      q: 'Why work with a Seoul-based showroom for broader APAC expansion?',
      a: 'Seoul acts as a cultural and commercial barometer for Asian luxury. Combined with direct buyer relationships across Tokyo, Shanghai, Hong Kong, Singapore, Bangkok, and Sydney, our Seoul hub enables cohesive pan-APAC coordination.'
    }
  ],
  apac: [
    {
      q: 'Do luxury brands need different strategies for North Asia versus Southeast Asia?',
      a: 'Yes. North Asia (Seoul, Tokyo, Shanghai, Taipei) emphasizes product precision, craft heritage, and editorial authority, while Southeast Asia (Singapore, Bangkok, Jakarta, Manila) rewards tropical fabric calibration, hospitality-led clienteling, and resort positioning.'
    },
    {
      q: 'Can brands start with one or two priority APAC markets before scaling regionally?',
      a: 'Yes. We strongly advocate phased market entry—anchoring credibility in one or two carefully matched cities before expanding into adjacent APAC doors.'
    }
  ],
  partner: [
    {
      q: 'How can a European or North American luxury brand apply for representation?',
      a: 'Founders and commercial directors can submit a confidential application through our Partner With Us inquiry form or email ashlee.yoon@lishishishowroom.com with brand lookbooks, wholesale line sheets, and current market footprint.'
    },
    {
      q: 'Are partnership inquiries kept confidential?',
      a: 'Every application is reviewed personally and in strict confidence by our leadership team.'
    }
  ],
  brands: [
    {
      q: 'How are brands curated for the Lishishi Showroom portfolio?',
      a: 'Lishishi Showroom accepts a limited roster of European and international independent luxury houses distinguished by material integrity, clear aesthetic perspective, and readiness for Asia-Pacific flagship department stores and concept boutiques.'
    },
    {
      q: 'Can retail buyers request seasonal line sheets or private appointments?',
      a: 'Yes. Verified department store buyers and independent boutique directors can arrange seasonal Seoul showroom previews or digital lookbook appointments via Contact.'
    }
  ],
  contact: [
    {
      q: 'Where is Lishishi Showroom located and how do showroom appointments work?',
      a: 'Lishishi Showroom is based in Seoul, South Korea, hosting private seasonal buying, press, and brand representation meetings strictly by appointment.'
    },
    {
      q: 'How can press, buyers, or luxury brands reach Lishishi Showroom directly?',
      a: 'Reach Founder & Director Ashlee Yoon at ashlee.yoon@lishishishowroom.com, via our Contact inquiry form, or connect on LinkedIn and Instagram.'
    }
  ]
};

export function getLocalizedFaqs(pageKey, locale = 'en') {
  return LOCALIZED_FAQS[locale]?.[pageKey] || PAGE_FAQS[pageKey] || [];
}
