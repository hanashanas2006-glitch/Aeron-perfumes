/* =====================================================================
   SHOP CONFIG: this is the only JavaScript file you edit for a new shop.
   (Also edit the Open Graph tags at the top of index.html.)
   ===================================================================== */
(function () {
  window.SHOP_CONFIG = {
    // ---- Identity ----
    shopName: 'AERON PERFUMES SRILANKA',
    tagline: 'Luxury Inspired Fragrances • 24 Hour Service',
    logoUrl: 'logo.jpeg',              // empty = circle with the first letter of shopName
    themeColor: '#B89352',             // hex colour; text colour adjusts automatically

    // ---- Money and orders ----
    currency: 'LKR',
    whatsappNumber: '94760656880',     // digits only, with country code

    // ---- Visit us (leave '' to hide) ----
    address: '',
    googleMapsLink: '',
    openingHours: '24 hour service',

    // ---- Social (leave '' to hide) ----
    socialLinks: {
      instagram: 'https://www.instagram.com/aeron_.perfumes?cnvx=bGRvMTh4Ym4zcml1',
      facebook: '',
      tiktok: ''
    },
    hashtags: '#AeronPerfumes #PerfumeSriLanka #SriLanka',

    // ---- Category pills (custom categories from products are added automatically) ----
    defaultCategories: ['Best Sales', 'Offers', "Men's", "Women's", 'Unisex'],

    // ---- Supabase (AERON PERFUMES project) ----
    supabaseUrl: 'https://cdkelesjndvscijdmved.supabase.co',
    supabaseAnonKey: 'sb_publishable_iIz-JMAB-2WBBiMgz7nI8Q_O4Oi3kLC',

    // ---- Sample products (empty so customers never see demo clothes) ----
    fallbackProducts: []
  };
})();
