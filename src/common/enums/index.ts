/**
 * Umumiy enumlar - butun tizim boʻylab ishlatiladi
 * Shared enums used across the whole system
 */

export enum Language {
  UZ = 'uz', // O'zbek (lotin)
  UZ_CYRL = 'uz-cyrl', // Ўзбек (кирилл)
  RU = 'ru', // Русский
  EN = 'en', // English
  KAA = 'kaa', // Qoraqalpoq tili
  AR = 'ar', // العربية
  ZH = 'zh', // 中文
  KO = 'ko', // 한국어
  TR = 'tr', // Türkçe
}

export enum UserRole {
  TOURIST = 'tourist',
  BUSINESS_OWNER = 'business_owner', // muzey/kafe/mehmonxona egasi
  GUIDE = 'guide',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
}

export enum PlaceType {
  MUSEUM = 'museum',
  CAFE = 'cafe',
  RESTAURANT = 'restaurant',
  HOTEL = 'hotel',
  SHOP = 'shop',
  MONUMENT = 'monument',
  MOSQUE = 'mosque',
  MADRASAH = 'madrasah',
  PARK = 'park',
  BAZAAR = 'bazaar',
  THEATER = 'theater',
  GALLERY = 'gallery',
  VIEWPOINT = 'viewpoint',
  CRAFT_WORKSHOP = 'craft_workshop', // hunarmandchilik ustaxonasi
}

export enum PlaceStatus {
  DRAFT = 'draft',
  PENDING_REVIEW = 'pending_review',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
  SUSPENDED = 'suspended',
}

export enum PriceLevel {
  FREE = 'free',
  BUDGET = 'budget', // $
  MODERATE = 'moderate', // $$
  EXPENSIVE = 'expensive', // $$$
  LUXURY = 'luxury', // $$$$
}

export enum EventType {
  FESTIVAL = 'festival', // gid/gasht - katta bayram
  CONCERT = 'concert',
  EXHIBITION = 'exhibition',
  FOLK_PERFORMANCE = 'folk_performance', // milliy oʻyin-kulgi
  CRAFT_FAIR = 'craft_fair',
  RELIGIOUS = 'religious',
  SPORTS = 'sports',
  FOOD_FESTIVAL = 'food_festival',
  OTHER = 'other',
}

export enum EventStatus {
  UPCOMING = 'upcoming',
  ONGOING = 'ongoing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  POSTPONED = 'postponed',
}

export enum BookingType {
  MUSEUM_TICKET = 'museum_ticket',
  TABLE_RESERVATION = 'table_reservation', // kafe/restoran
  HOTEL_ROOM = 'hotel_room',
  GUIDE_TOUR = 'guide_tour',
  EVENT_TICKET = 'event_ticket',
}

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CHECKED_IN = 'checked_in',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  NO_SHOW = 'no_show',
  REFUNDED = 'refunded',
}

export enum PaymentStatus {
  UNPAID = 'unpaid',
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export enum Model3DType {
  MUSEUM_INTERIOR = 'museum_interior',
  MONUMENT = 'monument',
  ARCHITECTURAL_SITE = 'architectural_site', // masjid, madrasa, qalʼa
  ARTIFACT = 'artifact', // muzey eksponati
  CITY_LANDMARK = 'city_landmark',
}

export enum Region {
  TASHKENT_CITY = 'tashkent_city',
  TASHKENT_REGION = 'tashkent_region',
  SAMARKAND = 'samarkand',
  BUKHARA = 'bukhara',
  KHIVA_XORAZM = 'khiva_xorazm',
  KARAKALPAKSTAN = 'karakalpakstan', // Qoraqalpogʻiston
  FERGANA = 'fergana',
  ANDIJAN = 'andijan',
  NAMANGAN = 'namangan',
  SURKHANDARYA = 'surkhandarya',
  KASHKADARYA = 'kashkadarya',
  JIZZAKH = 'jizzakh',
  SIRDARYO = 'sirdaryo',
  NAVOIY = 'navoiy',
}

export enum AiConversationChannel {
  QR_KIOSK = 'qr_kiosk', // joyidagi QR orqali kirilgan
  MOBILE_APP = 'mobile_app',
  WEB = 'web',
}
