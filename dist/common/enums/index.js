"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiConversationChannel = exports.Region = exports.Model3DType = exports.PaymentStatus = exports.BookingStatus = exports.BookingType = exports.EventStatus = exports.EventType = exports.PriceLevel = exports.PlaceStatus = exports.PlaceType = exports.UserRole = exports.Language = void 0;
var Language;
(function (Language) {
    Language["UZ"] = "uz";
    Language["UZ_CYRL"] = "uz-cyrl";
    Language["RU"] = "ru";
    Language["EN"] = "en";
    Language["KAA"] = "kaa";
    Language["AR"] = "ar";
    Language["ZH"] = "zh";
    Language["KO"] = "ko";
    Language["TR"] = "tr";
})(Language || (exports.Language = Language = {}));
var UserRole;
(function (UserRole) {
    UserRole["TOURIST"] = "tourist";
    UserRole["BUSINESS_OWNER"] = "business_owner";
    UserRole["GUIDE"] = "guide";
    UserRole["MODERATOR"] = "moderator";
    UserRole["ADMIN"] = "admin";
})(UserRole || (exports.UserRole = UserRole = {}));
var PlaceType;
(function (PlaceType) {
    PlaceType["MUSEUM"] = "museum";
    PlaceType["CAFE"] = "cafe";
    PlaceType["RESTAURANT"] = "restaurant";
    PlaceType["HOTEL"] = "hotel";
    PlaceType["SHOP"] = "shop";
    PlaceType["MONUMENT"] = "monument";
    PlaceType["MOSQUE"] = "mosque";
    PlaceType["MADRASAH"] = "madrasah";
    PlaceType["PARK"] = "park";
    PlaceType["BAZAAR"] = "bazaar";
    PlaceType["THEATER"] = "theater";
    PlaceType["GALLERY"] = "gallery";
    PlaceType["VIEWPOINT"] = "viewpoint";
    PlaceType["CRAFT_WORKSHOP"] = "craft_workshop";
})(PlaceType || (exports.PlaceType = PlaceType = {}));
var PlaceStatus;
(function (PlaceStatus) {
    PlaceStatus["DRAFT"] = "draft";
    PlaceStatus["PENDING_REVIEW"] = "pending_review";
    PlaceStatus["PUBLISHED"] = "published";
    PlaceStatus["ARCHIVED"] = "archived";
    PlaceStatus["SUSPENDED"] = "suspended";
})(PlaceStatus || (exports.PlaceStatus = PlaceStatus = {}));
var PriceLevel;
(function (PriceLevel) {
    PriceLevel["FREE"] = "free";
    PriceLevel["BUDGET"] = "budget";
    PriceLevel["MODERATE"] = "moderate";
    PriceLevel["EXPENSIVE"] = "expensive";
    PriceLevel["LUXURY"] = "luxury";
})(PriceLevel || (exports.PriceLevel = PriceLevel = {}));
var EventType;
(function (EventType) {
    EventType["FESTIVAL"] = "festival";
    EventType["CONCERT"] = "concert";
    EventType["EXHIBITION"] = "exhibition";
    EventType["FOLK_PERFORMANCE"] = "folk_performance";
    EventType["CRAFT_FAIR"] = "craft_fair";
    EventType["RELIGIOUS"] = "religious";
    EventType["SPORTS"] = "sports";
    EventType["FOOD_FESTIVAL"] = "food_festival";
    EventType["OTHER"] = "other";
})(EventType || (exports.EventType = EventType = {}));
var EventStatus;
(function (EventStatus) {
    EventStatus["UPCOMING"] = "upcoming";
    EventStatus["ONGOING"] = "ongoing";
    EventStatus["COMPLETED"] = "completed";
    EventStatus["CANCELLED"] = "cancelled";
    EventStatus["POSTPONED"] = "postponed";
})(EventStatus || (exports.EventStatus = EventStatus = {}));
var BookingType;
(function (BookingType) {
    BookingType["MUSEUM_TICKET"] = "museum_ticket";
    BookingType["TABLE_RESERVATION"] = "table_reservation";
    BookingType["HOTEL_ROOM"] = "hotel_room";
    BookingType["GUIDE_TOUR"] = "guide_tour";
    BookingType["EVENT_TICKET"] = "event_ticket";
})(BookingType || (exports.BookingType = BookingType = {}));
var BookingStatus;
(function (BookingStatus) {
    BookingStatus["PENDING"] = "pending";
    BookingStatus["CONFIRMED"] = "confirmed";
    BookingStatus["CHECKED_IN"] = "checked_in";
    BookingStatus["COMPLETED"] = "completed";
    BookingStatus["CANCELLED"] = "cancelled";
    BookingStatus["NO_SHOW"] = "no_show";
    BookingStatus["REFUNDED"] = "refunded";
})(BookingStatus || (exports.BookingStatus = BookingStatus = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["UNPAID"] = "unpaid";
    PaymentStatus["PENDING"] = "pending";
    PaymentStatus["PAID"] = "paid";
    PaymentStatus["FAILED"] = "failed";
    PaymentStatus["REFUNDED"] = "refunded";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var Model3DType;
(function (Model3DType) {
    Model3DType["MUSEUM_INTERIOR"] = "museum_interior";
    Model3DType["MONUMENT"] = "monument";
    Model3DType["ARCHITECTURAL_SITE"] = "architectural_site";
    Model3DType["ARTIFACT"] = "artifact";
    Model3DType["CITY_LANDMARK"] = "city_landmark";
})(Model3DType || (exports.Model3DType = Model3DType = {}));
var Region;
(function (Region) {
    Region["TASHKENT_CITY"] = "tashkent_city";
    Region["TASHKENT_REGION"] = "tashkent_region";
    Region["SAMARKAND"] = "samarkand";
    Region["BUKHARA"] = "bukhara";
    Region["KHIVA_XORAZM"] = "khiva_xorazm";
    Region["KARAKALPAKSTAN"] = "karakalpakstan";
    Region["FERGANA"] = "fergana";
    Region["ANDIJAN"] = "andijan";
    Region["NAMANGAN"] = "namangan";
    Region["SURKHANDARYA"] = "surkhandarya";
    Region["KASHKADARYA"] = "kashkadarya";
    Region["JIZZAKH"] = "jizzakh";
    Region["SIRDARYO"] = "sirdaryo";
    Region["NAVOIY"] = "navoiy";
})(Region || (exports.Region = Region = {}));
var AiConversationChannel;
(function (AiConversationChannel) {
    AiConversationChannel["QR_KIOSK"] = "qr_kiosk";
    AiConversationChannel["MOBILE_APP"] = "mobile_app";
    AiConversationChannel["WEB"] = "web";
})(AiConversationChannel || (exports.AiConversationChannel = AiConversationChannel = {}));
//# sourceMappingURL=index.js.map