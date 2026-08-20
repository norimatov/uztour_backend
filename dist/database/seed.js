"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("./data-source");
const region_entity_1 = require("../modules/regions/entities/region.entity");
const category_entity_1 = require("../modules/categories/entities/category.entity");
const place_entity_1 = require("../modules/places/entities/place.entity");
const event_entity_1 = require("../modules/events/entities/event.entity");
const model3d_entity_1 = require("../modules/models3d/entities/model3d.entity");
const qrcode_entity_1 = require("../modules/qrcodes/entities/qrcode.entity");
const user_entity_1 = require("../modules/users/entities/user.entity");
const QRCode = require("qrcode");
const uuid_1 = require("uuid");
const enums_1 = require("../common/enums");
async function generateQr(deepLinkUrl) {
    return QRCode.toString(deepLinkUrl, {
        type: 'svg',
        errorCorrectionLevel: 'H',
        margin: 2,
        color: { dark: '#0B4F6C', light: '#FFFFFF' },
    });
}
async function seed() {
    await data_source_1.AppDataSource.initialize();
    console.log('✅ Bazaga ulanildi');
    const regionRepo = data_source_1.AppDataSource.getRepository(region_entity_1.RegionEntity);
    const categoryRepo = data_source_1.AppDataSource.getRepository(category_entity_1.Category);
    const placeRepo = data_source_1.AppDataSource.getRepository(place_entity_1.Place);
    const eventRepo = data_source_1.AppDataSource.getRepository(event_entity_1.Event);
    const model3dRepo = data_source_1.AppDataSource.getRepository(model3d_entity_1.Model3D);
    const qrRepo = data_source_1.AppDataSource.getRepository(qrcode_entity_1.QrCode);
    const userRepo = data_source_1.AppDataSource.getRepository(user_entity_1.User);
    const regionsData = [
        { code: enums_1.Region.TASHKENT_CITY, name: { uz: 'Toshkent shahri', ru: 'город Ташкент', en: 'Tashkent City' }, lat: 41.2995, lng: 69.2401 },
        { code: enums_1.Region.TASHKENT_REGION, name: { uz: 'Toshkent viloyati', ru: 'Ташкентская область', en: 'Tashkent Region' }, lat: 41.15, lng: 69.55 },
        { code: enums_1.Region.SAMARKAND, name: { uz: 'Samarqand', ru: 'Самарканд', en: 'Samarkand' }, lat: 39.6270, lng: 66.9750 },
        { code: enums_1.Region.BUKHARA, name: { uz: 'Buxoro', ru: 'Бухара', en: 'Bukhara' }, lat: 39.7747, lng: 64.4286 },
        { code: enums_1.Region.KHIVA_XORAZM, name: { uz: 'Xorazm (Xiva)', ru: 'Хорезм (Хива)', en: 'Khorezm (Khiva)' }, lat: 41.3775, lng: 60.3639 },
        {
            code: enums_1.Region.KARAKALPAKSTAN,
            name: { uz: "Qoraqalpogʻiston Respublikasi", ru: 'Республика Каракалпакстан', en: 'Republic of Karakalpakstan', kaa: "Qaraqalpaqstan Respublikası" },
            lat: 42.4600,
            lng: 59.6100,
            isAutonomous: true,
        },
        { code: enums_1.Region.FERGANA, name: { uz: "Fargʻona", ru: 'Фергана', en: 'Fergana' }, lat: 40.3894, lng: 71.7978 },
        { code: enums_1.Region.ANDIJAN, name: { uz: 'Andijon', ru: 'Андижан', en: 'Andijan' }, lat: 40.7821, lng: 72.3442 },
        { code: enums_1.Region.NAMANGAN, name: { uz: 'Namangan', ru: 'Наманган', en: 'Namangan' }, lat: 40.9983, lng: 71.6726 },
        { code: enums_1.Region.SURKHANDARYA, name: { uz: 'Surxondaryo', ru: 'Сурхандарья', en: 'Surkhandarya' }, lat: 37.9401, lng: 67.5707 },
        { code: enums_1.Region.KASHKADARYA, name: { uz: 'Qashqadaryo', ru: 'Кашкадарья', en: 'Kashkadarya' }, lat: 38.8600, lng: 65.7891 },
        { code: enums_1.Region.JIZZAKH, name: { uz: 'Jizzax', ru: 'Джизак', en: 'Jizzakh' }, lat: 40.1158, lng: 67.8422 },
        { code: enums_1.Region.SIRDARYO, name: { uz: 'Sirdaryo', ru: 'Сырдарья', en: 'Sirdaryo' }, lat: 40.5, lng: 68.65 },
        { code: enums_1.Region.NAVOIY, name: { uz: 'Navoiy', ru: 'Навои', en: 'Navoiy' }, lat: 40.0844, lng: 65.3792 },
    ];
    const regions = {};
    for (const r of regionsData) {
        let region = await regionRepo.findOne({ where: { code: r.code } });
        if (!region) {
            region = regionRepo.create({
                code: r.code,
                name: r.name,
                centerLat: r.lat,
                centerLng: r.lng,
                isAutonomousRepublic: !!r.isAutonomous,
            });
            region = await regionRepo.save(region);
        }
        regions[r.code] = region;
    }
    console.log(`✅ ${regionsData.length} ta viloyat tayyor (Qoraqalpogʻiston bilan birga)`);
    const categoriesData = [
        { type: enums_1.PlaceType.MUSEUM, name: { uz: 'Muzeylar', ru: 'Музеи', en: 'Museums' }, icon: 'museum', color: '#0B4F6C' },
        { type: enums_1.PlaceType.CAFE, name: { uz: 'Kafelar', ru: 'Кафе', en: 'Cafes' }, icon: 'coffee', color: '#C1440E' },
        { type: enums_1.PlaceType.RESTAURANT, name: { uz: 'Restoranlar', ru: 'Рестораны', en: 'Restaurants' }, icon: 'utensils', color: '#C1440E' },
        { type: enums_1.PlaceType.HOTEL, name: { uz: 'Mehmonxonalar', ru: 'Гостиницы', en: 'Hotels' }, icon: 'bed', color: '#2E7D32' },
        { type: enums_1.PlaceType.SHOP, name: { uz: "Doʻkonlar", ru: 'Магазины', en: 'Shops' }, icon: 'shopping-bag', color: '#6A4C93' },
        { type: enums_1.PlaceType.MONUMENT, name: { uz: 'Yodgorliklar', ru: 'Памятники', en: 'Monuments' }, icon: 'landmark', color: '#0B4F6C' },
        { type: enums_1.PlaceType.MOSQUE, name: { uz: 'Masjidlar', ru: 'Мечети', en: 'Mosques' }, icon: 'mosque', color: '#1B7A5A' },
        { type: enums_1.PlaceType.MADRASAH, name: { uz: 'Madrasalar', ru: 'Медресе', en: 'Madrasahs' }, icon: 'book-open', color: '#1B7A5A' },
        { type: enums_1.PlaceType.PARK, name: { uz: 'Parklar', ru: 'Парки', en: 'Parks' }, icon: 'tree', color: '#2E7D32' },
        { type: enums_1.PlaceType.BAZAAR, name: { uz: 'Bozorlar', ru: 'Базары', en: 'Bazaars' }, icon: 'shopping-cart', color: '#D4A017' },
        { type: enums_1.PlaceType.THEATER, name: { uz: 'Teatrlar', ru: 'Театры', en: 'Theaters' }, icon: 'drama', color: '#6A4C93' },
        { type: enums_1.PlaceType.GALLERY, name: { uz: 'Galereyalar', ru: 'Галереи', en: 'Galleries' }, icon: 'image', color: '#0B4F6C' },
        { type: enums_1.PlaceType.VIEWPOINT, name: { uz: 'Koʻrgazma nuqtalari', ru: 'Смотровые площадки', en: 'Viewpoints' }, icon: 'mountain', color: '#D4A017' },
        { type: enums_1.PlaceType.CRAFT_WORKSHOP, name: { uz: 'Hunarmandchilik ustaxonalari', ru: 'Ремесленные мастерские', en: 'Craft Workshops' }, icon: 'hammer', color: '#C1440E' },
    ];
    const categories = {};
    for (let i = 0; i < categoriesData.length; i++) {
        const c = categoriesData[i];
        let cat = await categoryRepo.findOne({ where: { type: c.type } });
        if (!cat) {
            cat = categoryRepo.create({
                type: c.type,
                name: c.name,
                icon: c.icon,
                colorHex: c.color,
                sortOrder: i,
            });
            cat = await categoryRepo.save(cat);
        }
        categories[c.type] = cat;
    }
    console.log(`✅ ${categoriesData.length} ta kategoriya tayyor`);
    let admin = await userRepo.findOne({ where: { email: 'admin@uzbektour.uz' } });
    if (!admin) {
        admin = userRepo.create({
            email: 'admin@uzbektour.uz',
            password: 'Admin123!ChangeMe',
            fullName: 'UzbekTour Admin',
            role: enums_1.UserRole.ADMIN,
            preferredLanguage: enums_1.Language.UZ,
            emailVerified: true,
        });
        admin = await userRepo.save(admin);
        console.log('✅ Admin foydalanuvchi yaratildi (admin@uzbektour.uz / Admin123!ChangeMe)');
    }
    const placesData = [
        {
            name: { uz: 'Registon maydoni', ru: 'Регистан', en: 'Registan Square' },
            short: { uz: "Samarqandning yuragi - uchta ulkan madrasa", ru: 'Сердце Самарканда - три великих медресе', en: "The heart of Samarkand - three grand madrasahs" },
            full: { uz: "Registon maydoni - Ulugʻbek, Sherdor va Tillakori madrasalaridan iborat meʼmoriy ansambl. Oʻrta Osiyoning eng mashhur yodgorliklaridan biri.", ru: 'Регистан - архитектурный ансамбль из медресе Улугбека, Шердор и Тилля-Кари.', en: 'Registan is an architectural ensemble of the Ulugbek, Sher-Dor, and Tilya-Kori madrasahs, one of Central Asia\'s most iconic landmarks.' },
            history: { uz: "XV-XVII asrlarda qurilgan, Amir Temur va Ulugʻbek davri meʼmorchiligining choʻqqisi hisoblanadi.", en: 'Built between the 15th and 17th centuries, it represents the pinnacle of Timurid-era architecture.' },
            type: enums_1.PlaceType.MONUMENT, regionCode: enums_1.Region.SAMARKAND, address: 'Registon koʻchasi, Samarqand',
            lat: 39.6542, lng: 66.9597, price: enums_1.PriceLevel.BUDGET, hasBooking: true, capacity: 500,
            images: ['https://images.unsplash.com/photo-1584646098378-0874589d76b1'],
            featured: true, has3d: true,
        },
        {
            name: { uz: 'Bibi-Xonim masjidi', ru: 'Мечеть Биби-Ханым', en: 'Bibi-Khanym Mosque' },
            short: { uz: "Oʻrta Osiyodagi eng katta masjidlardan biri", ru: 'Одна из крупнейших мечетей Центральной Азии', en: 'One of the largest mosques in Central Asia' },
            full: { uz: "Amir Temur tomonidan qurdirilgan ulkan jome masjidi, Samarqandning taniqli meʼmoriy yodgorligi.", en: 'A grand mosque commissioned by Amir Timur, one of Samarkand\'s defining landmarks.' },
            type: enums_1.PlaceType.MOSQUE, regionCode: enums_1.Region.SAMARKAND, address: 'Toshkent koʻchasi, Samarqand',
            lat: 39.6600, lng: 66.9764, price: enums_1.PriceLevel.BUDGET,
            images: ['https://images.unsplash.com/photo-1600100397608-fa5f0d9d9b1e'],
            featured: false,
        },
        {
            name: { uz: 'Ichan-Qalʼa', ru: 'Ичан-Кала', en: 'Itchan Kala' },
            short: { uz: "Xivaning devor bilan oʻralgan tarixiy shahri, YUNESKO obyekti", ru: 'Огороженный стеной старый город Хивы, объект ЮНЕСКО', en: "Khiva's walled inner city, a UNESCO World Heritage Site" },
            full: { uz: "Ichan-Qalʼa - Xiva shahrining tarixiy markazi, minglab yillik meʼmoriy yodgorliklar toʻplami.", en: 'Itchan Kala is the historic core of Khiva, home to centuries of preserved Khorezmian architecture.' },
            type: enums_1.PlaceType.MONUMENT, regionCode: enums_1.Region.KHIVA_XORAZM, address: 'Ichan-Qalʼa, Xiva',
            lat: 41.3783, lng: 60.3592, price: enums_1.PriceLevel.MODERATE, hasBooking: true, capacity: 1000,
            images: ['https://images.unsplash.com/photo-1591701435707-6ea6588e91b7'],
            featured: true, has3d: true,
        },
        {
            name: { uz: 'Poi-Kalon ansambli', ru: 'Ансамбль Пои-Калян', en: 'Poi-Kalyan Complex' },
            short: { uz: "Buxoroning ramziy minorasi va masjidi", ru: 'Символ Бухары - минарет и мечеть', en: "Bukhara's iconic minaret and mosque complex" },
            full: { uz: 'Kalon minorasi va unga tutash masjid-madrasa majmuasi, Buxoroning eng taniqli siluetlaridan biri.', en: 'The Kalyan Minaret and its adjoining mosque-madrasah complex form one of Bukhara\'s most recognizable skylines.' },
            type: enums_1.PlaceType.MOSQUE, regionCode: enums_1.Region.BUKHARA, address: 'Registon koʻchasi, Buxoro',
            lat: 39.7758, lng: 64.4152, price: enums_1.PriceLevel.BUDGET,
            images: ['https://images.unsplash.com/photo-1602940659805-770d1b3b9911'],
            featured: true,
        },
        {
            name: { uz: 'Savitskiy nomidagi Qoraqalpogʻiston davlat sanʼat muzeyi', ru: 'Каракалпакский музей искусств им. Савицкого', en: 'Savitsky Karakalpakstan State Museum of Art', kaa: "Savitskiy atındağı Qaraqalpaqstan mámleket óner muzeyi" },
            short: { uz: "Rus avangard sanʼatining dunyodagi eng katta toʻplamlaridan biri", ru: 'Одна из крупнейших в мире коллекций русского авангарда', en: "One of the world's largest collections of Russian avant-garde art" },
            full: { uz: "Nukusdagi bu muzey Igor Savitskiy tomonidan toʻplangan taqiqlangan sovet avangard sanʼati asarlarining ajoyib toʻplamiga ega, koʻpincha 'choʻldagi Luvr' deb ataladi.", ru: 'Музей в Нукусе хранит уникальную коллекцию запрещённого советского авангарда, собранную Игорем Савицким.', en: "Located in Nukus, this museum holds an extraordinary collection of banned Soviet avant-garde art assembled by Igor Savitsky, often called the 'Louvre of the Desert'." },
            history: { uz: "1966-yilda Igor Savitskiy tomonidan asos solingan, sovet davrida taqiqlangan asarlarni yashirincha saqlab qolgan.", en: 'Founded in 1966 by Igor Savitsky, who secretly preserved artworks banned under Soviet rule.' },
            type: enums_1.PlaceType.MUSEUM, regionCode: enums_1.Region.KARAKALPAKSTAN, address: 'Ámir Temur koʻchasi 127, Nukus',
            lat: 42.4603, lng: 59.6103, price: enums_1.PriceLevel.MODERATE, hasBooking: true, capacity: 50,
            images: ['https://images.unsplash.com/photo-1554907984-15263bfd63bd'],
            featured: true, has3d: true,
        },
        {
            name: { uz: 'Mizdaxkan qadimiy shahri', ru: 'Городище Миздахкан', en: 'Mizdakhan Necropolis', kaa: 'Mizdaqxan qorası' },
            short: { uz: "Qadimiy nekropol va ziyoratgoh, Xorazm sivilizatsiyasi izlari", ru: 'Древний некрополь и место паломничества', en: 'Ancient necropolis and pilgrimage site from Khorezmian civilization' },
            full: { uz: "Mingdan ortiq yil davomida qatlam-qatlam qurilgan qadimiy qabriston va ziyoratgoh majmuasi, Qoraqalpogʻistonning eng muhim tarixiy obyektlaridan biri.", en: 'A layered ancient cemetery and pilgrimage complex built over more than a millennium, one of the most important historical sites in Karakalpakstan.' },
            type: enums_1.PlaceType.MONUMENT, regionCode: enums_1.Region.KARAKALPAKSTAN, address: 'Xoʻjayli tumani, Qoraqalpogʻiston',
            lat: 42.3, lng: 59.4, price: enums_1.PriceLevel.BUDGET,
            images: ['https://images.unsplash.com/photo-1548013146-72479768bada'],
            featured: false,
        },
        {
            name: { uz: 'Ustyurt platosi koʻrgazma nuqtasi', ru: 'Смотровая площадка плато Устюрт', en: 'Ustyurt Plateau Viewpoint', kaa: "Ústirt platosı" },
            short: { uz: "Choʻl landshaftining nafas qaytaruvchi manzarasi", ru: 'Захватывающий вид на пустынный ландшафт', en: 'Breathtaking views over the desert plateau landscape' },
            full: { uz: "Ustyurt platosi - Orolboʻyi mintaqasining eng dramatik tabiiy manzaralaridan biri, choʻl sayohati ishqibozlari uchun ajoyib joy.", en: "The Ustyurt Plateau offers some of the Aral region's most dramatic desert scenery, a favorite for adventure travelers." },
            type: enums_1.PlaceType.VIEWPOINT, regionCode: enums_1.Region.KARAKALPAKSTAN, address: 'Qoraqalpogʻiston choʻl mintaqasi',
            lat: 43.15, lng: 58.5, price: enums_1.PriceLevel.FREE,
            images: ['https://images.unsplash.com/photo-1509316785289-025f5b846b35'],
            featured: true,
        },
        {
            name: { uz: 'Nukus milliy taomlar kafesi', ru: 'Кафе национальной кухни Нукус', en: 'Nukus National Cuisine Cafe', kaa: "Nókis milliy asxana kafesi" },
            short: { uz: "Qoraqalpoq milliy taomlarini tatib koʻrish uchun eng yaxshi joy", ru: 'Лучшее место, чтобы попробовать каракалпакскую кухню', en: 'The best spot to try authentic Karakalpak cuisine' },
            full: { uz: "Mahalliy qoraqalpoq taomlari - jarma, naryn va boshqa milliy taomlar shu kafeda taqdim etiladi.", en: 'Serving local Karakalpak dishes in a warm, traditional setting.' },
            type: enums_1.PlaceType.CAFE, regionCode: enums_1.Region.KARAKALPAKSTAN, address: 'Doʻstlik koʻchasi 12, Nukus',
            lat: 42.4667, lng: 59.6167, price: enums_1.PriceLevel.BUDGET, hasBooking: true, capacity: 40,
            images: ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4'],
        },
        {
            name: { uz: 'Amir Temur muzeyi', ru: 'Музей Амира Темура', en: 'Amir Timur Museum' },
            short: { uz: "Temuriylar sulolasi tarixiga bagʻishlangan muzey", ru: 'Музей, посвящённый истории династии Тимуридов', en: 'Museum dedicated to the history of the Timurid dynasty' },
            full: { uz: "Zamonaviy Toshkentning markazida joylashgan bu muzey Amir Temur va uning avlodlari davriga oid koʻplab eksponatlarni saqlaydi.", en: "Located in the heart of modern Tashkent, this museum houses artifacts from the era of Amir Timur and his successors." },
            type: enums_1.PlaceType.MUSEUM, regionCode: enums_1.Region.TASHKENT_CITY, address: "Amir Temur xiyoboni, Toshkent",
            lat: 41.3111, lng: 69.2797, price: enums_1.PriceLevel.BUDGET, hasBooking: true, capacity: 100,
            images: ['https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7'],
            featured: true,
        },
        {
            name: { uz: 'Chorsu bozori', ru: 'Базар Чорсу', en: 'Chorsu Bazaar' },
            short: { uz: "Toshkentning yirik va rangin sharq bozori", ru: 'Крупный и красочный восточный базар Ташкента', en: "Tashkent's grand, colorful oriental bazaar" },
            full: { uz: "Gumbazli bino ostida joylashgan bu bozor koʻkat, ziravor va milliy hunarmandchilik buyumlarini sotib olish uchun ajoyib joy.", en: 'Housed under its iconic dome, this bazaar is a great place for produce, spices, and local crafts.' },
            type: enums_1.PlaceType.BAZAAR, regionCode: enums_1.Region.TASHKENT_CITY, address: 'Chorsu maydoni, Toshkent',
            lat: 41.3264, lng: 69.2361, price: enums_1.PriceLevel.BUDGET,
            images: ['https://images.unsplash.com/photo-1596397249129-c7a8f8f2c8b7'],
            featured: false,
        },
        {
            name: { uz: 'Hotel Uzbekistan', ru: 'Отель Узбекистан', en: 'Hotel Uzbekistan' },
            short: { uz: "Toshkent markazidagi tarixiy mehmonxona", ru: 'Историческая гостиница в центре Ташкента', en: 'A historic hotel in central Tashkent' },
            full: { uz: "1974-yilda qurilgan, sovet davri meʼmorchiligi namunasi boʻlgan mashhur mehmonxona.", en: 'Built in 1974, this landmark hotel is a striking example of Soviet-era architecture.' },
            type: enums_1.PlaceType.HOTEL, regionCode: enums_1.Region.TASHKENT_CITY, address: 'Musaxonov koʻchasi 45, Toshkent',
            lat: 41.3117, lng: 69.2787, price: enums_1.PriceLevel.EXPENSIVE, hasBooking: true, capacity: 200,
            images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945'],
        },
    ];
    const savedPlaces = {};
    for (const p of placesData) {
        const exists = await placeRepo.findOne({ where: { address: p.address } });
        if (exists) {
            savedPlaces[p.name.en] = exists;
            continue;
        }
        const place = placeRepo.create({
            name: p.name,
            shortDescription: p.short,
            fullDescription: p.full,
            history: p.history,
            categoryId: categories[p.type].id,
            regionId: regions[p.regionCode].id,
            address: p.address,
            latitude: p.lat,
            longitude: p.lng,
            status: enums_1.PlaceStatus.PUBLISHED,
            priceLevel: p.price,
            images: p.images,
            coverImageUrl: p.images[0],
            hasBooking: !!p.hasBooking,
            capacity: p.capacity || 0,
            isFeatured: !!p.featured,
            has3DModel: !!p.has3d,
            averageRating: 4.2 + Math.random() * 0.7,
            reviewsCount: Math.floor(20 + Math.random() * 300),
        });
        const saved = await placeRepo.save(place);
        savedPlaces[p.name.en] = saved;
        const regionCode = p.regionCode.slice(0, 3).toUpperCase();
        const shortCode = `${regionCode}-${(0, uuid_1.v4)().slice(0, 6).toUpperCase()}`;
        const deepLinkUrl = `https://uzbektour.uz/ai/${shortCode}`;
        const svgContent = await generateQr(deepLinkUrl);
        await qrRepo.save(qrRepo.create({ placeId: saved.id, code: shortCode, deepLinkUrl, svgContent }));
        if (p.has3d) {
            await model3dRepo.save(model3dRepo.create({
                placeId: saved.id,
                title: { uz: `${p.name.uz} - 3D maket`, en: `${p.name.en} - 3D Model` },
                type: enums_1.Model3DType.ARCHITECTURAL_SITE,
                modelUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
                thumbnailUrl: p.images[0],
                description: { uz: "Ushbu joyni 360 daraja aylantirib koʻrishingiz mumkin", en: 'Explore this landmark in a full 360-degree 3D view' },
            }));
        }
    }
    console.log(`✅ ${placesData.length} ta namunaviy joy, QR-kod va 3D maketlar bilan qoʻshildi`);
    const now = new Date();
    const inDays = (d) => new Date(now.getTime() + d * 86400000);
    const eventsData = [
        {
            title: { uz: "Nukusda \"Bahor sadolari\" xalq musiqa festivali", ru: 'Фестиваль народной музыки "Голоса весны" в Нукусе', en: '"Voices of Spring" Folk Music Festival in Nukus', kaa: "Nókiste \"Baxár sedaları\" xalıq muzıka festivalı" },
            description: { uz: "Qoraqalpogʻiston va butun Oʻzbekistondan folklor jamoalari ishtirokidagi yillik musiqa festivali.", en: 'An annual music festival featuring folklore ensembles from Karakalpakstan and across Uzbekistan.' },
            type: enums_1.EventType.FESTIVAL, region: enums_1.Region.KARAKALPAKSTAN, venue: 'Nukus davlat filarmoniyasi',
            lat: 42.4610, lng: 59.6110, starts: inDays(14), free: true, featured: true,
        },
        {
            title: { uz: 'Qoraqalpoq zamonaviy sanʼat konserti', ru: 'Концерт каракалпакского современного искусства', en: 'Karakalpak Contemporary Art Concert' },
            description: { uz: "Savitskiy muzeyi hovlisida oʻtkaziladigan ochiq havodagi konsert kechasi.", en: 'An open-air concert evening held in the courtyard of the Savitsky Museum.' },
            type: enums_1.EventType.CONCERT, region: enums_1.Region.KARAKALPAKSTAN, venue: "Savitskiy muzeyi hovlisi, Nukus",
            lat: 42.4603, lng: 59.6103, starts: inDays(21), free: false, price: 50000, featured: true,
        },
        {
            title: { uz: "Xorazm hunarmandchilik yarmarkasi", ru: 'Ремесленная ярмарка Хорезма', en: 'Khorezm Craft Fair' },
            description: { uz: "Mahalliy hunarmandlar oʻz ishlarini namoyish etadigan yillik yarmarka.", en: 'Annual fair where local artisans showcase their handmade crafts.' },
            type: enums_1.EventType.CRAFT_FAIR, region: enums_1.Region.KHIVA_XORAZM, venue: 'Ichan-Qalʼa maydoni',
            lat: 41.3783, lng: 60.3592, starts: inDays(9), free: true,
        },
        {
            title: { uz: "Samarqand Sharq taronalari xalqaro festivali", ru: 'Международный фестиваль "Шарк тароналари" в Самарканде', en: '"Sharq Taronalari" International Music Festival, Samarkand' },
            description: { uz: "Dunyo boʻylab musiqachilarni birlashtiruvchi yirik xalqaro festival.", en: 'A major international festival bringing together musicians from around the world.' },
            type: enums_1.EventType.FESTIVAL, region: enums_1.Region.SAMARKAND, venue: 'Registon maydoni',
            lat: 39.6542, lng: 66.9597, starts: inDays(45), free: false, price: 100000, featured: true,
        },
    ];
    for (const e of eventsData) {
        const exists = await eventRepo.findOne({ where: { venueName: e.venue, title: e.title } });
        if (exists)
            continue;
        await eventRepo.save(eventRepo.create({
            title: e.title,
            description: e.description,
            type: e.type,
            status: enums_1.EventStatus.UPCOMING,
            regionId: regions[e.region].id,
            venueName: e.venue,
            latitude: e.lat,
            longitude: e.lng,
            startsAt: e.starts,
            isFree: e.free,
            ticketPrice: e.price,
            isFeatured: !!e.featured,
            images: [],
        }));
    }
    console.log(`✅ ${eventsData.length} ta tadbir qoʻshildi (Qoraqalpogʻiston tadbirlari bilan birga)`);
    console.log('\n🎉 Seed muvaffaqiyatli yakunlandi!');
    await data_source_1.AppDataSource.destroy();
}
seed().catch((err) => {
    console.error('❌ Seed xatosi:', err);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map