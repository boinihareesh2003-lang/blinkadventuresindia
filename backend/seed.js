import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import Trip from './models/Trip.js';

// Load environment variables
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

// Static trip data from frontend
const rawTrips = [
  {
    id: 'netravati-chikkamagaluru',
    title: 'Netravati & Chikkamagaluru — Hebbe Falls Special',
    location: 'Netravati & Chikkamagaluru · Karnataka',
    duration: '4D / 3N',
    seats: '20 seats left',
    rating: '4.8',
    difficulty: 'Moderate',
    price: '₹11,999',
    category: 'Trek',
    image: '/images/netravati.png',
    about: 'Ex Hyderabad / Bangalore / Chennai trip covering Belur and Halebidu temples, Yagachi Dam, Herokole Lake, the Netravati trek, Sooremane Falls, tea estates, Mullayanagiri Peak, Jhari and Honnammala Falls, Baba Budangiri Peak and Hebbe Falls.',
    itinerary: [
      { title: 'Belur, Halebidu & Netravati', description: 'Reach Bangalore by 6 AM, freshen up. Visit Belur Temple, Halebidu Temple, Yagachi Dam and Herokole Lake. Stay in Netravati.' },
      { title: 'Netravati Trek', description: 'Wake at 6 AM. Netravati trek, Sooremane Falls and a tea estate visit. Stay in Chikkamagaluru.' },
      { title: 'Mullayanagiri & Baba Budangiri', description: 'Wake at 5 AM. Mullayanagiri Peak, Jhari Falls, Honnammala Falls and Baba Budangiri Peak. Stay in Chikkamagaluru.' },
      { title: 'Hebbe Falls & Return', description: 'Wake at 5 AM. Hebbe Falls, then return to Bangalore by 1 PM.' },
    ],
    included: ['One-way sleeper class train', 'Return non-AC sleeper bus', 'Netravati entry ticket & guide', 'Transportation', '1 breakfast, 1 lunch and 1 dinner', 'Accommodation (sharing basis)', 'Trip organiser', 'First aid kit', 'Tolls & taxes', 'Driver charges'],
    excluded: ['Meals not mentioned in inclusions', 'Other entry tickets', 'Personal expenses', 'Anything not mentioned in itinerary', 'Jeep rides'],
  },
  {
    id: 'coorg-mysore-budget',
    title: 'Coorg & Mysore Budget Escape',
    location: 'Coorg · Karnataka',
    duration: '3D / 2N',
    seats: '24 seats left',
    rating: '4.6',
    difficulty: 'Easy',
    price: '₹4,199',
    category: 'Budget',
    image: '/images/coorg-mysore.jpg',
    about: 'A budget-friendly Ex-Hyderabad trip to Coorg via Mysore. Covers Mysore Palace, Abbey Falls, Mandalpatti trek, Dubare Elephant Park, coffee plantations and Chiklihole Dam. Sleeper class train both ways with stay in a coffee plantation or resort.',
    itinerary: [
      { title: 'Departure from Kachiguda', description: 'Meet at Kachiguda station and start journey towards Mysore at 7 PM.' },
      { title: 'Mysore & Coorg Sightseeing', description: 'Reach Mysore by 9:35 AM, freshen up, breakfast. Visit Mysore Palace, Abbey Falls, Mandalpatti trek, shopping and Raja\'s Seat (if time permits). Night stay in coffee plantation or resort.' },
      { title: 'Dubare & Return', description: 'Wake at 5:30 AM, visit Dubare Elephant Park, coffee plantation and Chiklihole Dam. Start back to Mysore and board train to Hyderabad at 3 PM.' },
    ],
    included: ['Sleeper class train tickets', 'Accommodation', 'Trek guide', 'Local transportation', 'Entry tickets'],
    excluded: ['Jeep rides', 'Food', 'Personal expenses', 'Shopping', 'Anything not mentioned in itinerary'],
  },
  {
    id: 'coorg-chikmagalur',
    title: 'Coorg + Chikmagalur Escape',
    location: 'Coorg - Chikmagalur · Karnataka',
    duration: '4D / 3N',
    seats: '20 seats left',
    rating: '4.9',
    difficulty: 'Easy',
    price: '₹6,999',
    category: 'Adventure',
    image: '/images/coorg-chikmagalur.jpg',
    about: 'Coorg + Chikmagalur 4-day package from Hyderabad (Kachiguda) via Mysore. Tibetan Golden Temple, Dubare Elephant Park, Abbey Falls, Yagachi Dam water sports, Mullayanagiri Peak and Jhari Waterfalls. From Bangalore/Mysore: ₹6,200/- per person. Couple room ₹3,000/- for 2 days.',
    itinerary: [
      { title: 'Departure from Kachiguda', description: 'Meet at Kachiguda Station, journey towards Mysore at 7:00 PM.' },
      { title: 'Coorg Exploration', description: 'Reach Mysore 9:35 AM, freshen up. Visit Tibetan Golden Temple, Hanging Bridge, Dubare Elephant Park, Raja\'s Seat (if time permits). Night stay at Coorg resort.' },
      { title: 'Adventure & Temples', description: 'Mandalpatti, Abbey Falls, Belur Temple, Yagachi Dam and water sports. Night stay at Chikmagalur resort.' },
      { title: 'Peaks & Waterfalls', description: 'Mullayanagiri Peak, Jhari Waterfalls (if time permits). Return to Mysore, start back to Hyderabad at 2:30 PM.' },
      { title: 'Arrival', description: 'Reach Hyderabad at 5:30 AM.' },
    ],
    included: ['Sleeper class train tickets', 'Accommodation (3 & 4 sharing)', 'Trip organiser', 'Local transportation', 'Freshup rooms', 'Entry tickets', 'Tolls, taxes & parking', 'Driver allowance'],
    excluded: ['Food & personal expenses', 'Coffee plantation entry ticket', 'Jeep rides & adventure activities', 'Shopping', 'Anything not in itinerary'],
  },
  {
    id: 'gokarna-dandeli',
    title: 'Gokarna + Dandeli Adventure',
    location: 'Gokarna - Dandeli · Karnataka',
    duration: '3D / 2N',
    seats: '20 seats left',
    rating: '4.8',
    difficulty: 'Easy',
    price: '₹5,999',
    category: 'Beach',
    image: '/images/gokarna.jpg',
    about: 'Budget-friendly Gokarna + Dandeli combo with kayaking, zorbing, boating, waterfalls, mangrove forest, Mirzan Fort, Murdeshwar and the famous Om/Kudle beaches. Couple Room Upgrade available for ₹3,000 (2 nights). Couple package ₹25,999/-.',
    itinerary: [
      { title: 'Start journey to Hubli', description: 'Board and begin overnight journey towards Hubli.' },
      { title: 'Dandeli Water Day', description: 'Reach Hubli, transfer to Dandeli, breakfast & freshen up. Kayaking, zorbing, boating. (River rafting & zipline not included.) Lunch, swimming pool, rain dance and dinner.' },
      { title: 'Falls, Mangroves & Murdeshwar', description: 'Viboothi Falls, Honnavar mangrove forest, Honnavar boating (if time permits), Mirzan Fort, Murdeshwar. Check-in at beach property stay.' },
      { title: 'Gokarna Beaches', description: 'Mahabaleshwar Temple, Om Beach, Kudle Beach, Main Beach. Start return journey to Hubli.' },
    ],
    included: ['Local transportation', 'Water activities', 'Kayaking', 'Zorbing', 'Boating', 'One day meals included'],
    excluded: ['Meals not listed in inclusions', 'River rafting', 'Zipline', 'Anything not in inclusions'],
  },
  {
    id: 'isha-ooty-coonoor',
    title: 'Isha + Ooty + Coonoor',
    location: 'Ooty - Coonoor - Isha · Tamil Nadu',
    duration: '3D / 2N',
    seats: '20 seats left',
    rating: '4.8',
    difficulty: 'Easy',
    price: '₹7,999',
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80',
    about: '2N/3D budget trip covering Bandipur, Pykara Waterfalls, Ooty shopping, Coonoor toy train, Dolphin\'s Nose, tea gardens and Isha Foundation Adiyogi statue.',
    itinerary: [
      { title: 'Ooty Sightseeing', description: 'Freshen up at Bangalore/Mysore. Eucalyptus Forest, Bandipur Forest, Pykara Waterfalls, Shooting Point and evening shopping in Ooty.' },
      { title: 'Coonoor to Isha', description: 'Toy train, Dolphin\'s Nose Viewpoint, Tea Gardens and Tea Factory. Travel to Isha Foundation.' },
      { title: 'Isha & Return', description: 'Explore Isha Foundation and the Adiyogi Statue. Start journey from Isha to Mysore Railway Station.' },
    ],
    included: ['SL class train tickets (to & fro)', 'Accommodation', 'Local transportation', 'Isha entry ticket', 'Tolls, taxes & parking', 'Toy train ride (Coonoor to Ooty)', 'Basic first aid'],
    excluded: ['Food expenses', 'Additional entry tickets (other than Isha)', 'Personal expenses & shopping', 'Anything not in itinerary'],
  },
  {
    id: 'munnar-thekkady',
    title: 'Munnar & Thekkady Escape',
    location: 'Munnar & Thekkady · Kerala',
    duration: '3N / 4D',
    seats: '18 seats left',
    rating: '4.9',
    difficulty: 'Easy',
    price: '₹9,499',
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?auto=format&fit=crop&w=1400&q=80',
    about: 'Experience the lush tea gardens and waterfalls of Munnar, then venture to Thekkady for elephant rides, cultural performances (Kathakali, Kalaripayattu, Magic Show) and spice plantations.',
    itinerary: [
      { title: 'Athirapally to Munnar', description: 'Early morning departure. Breakfast en route. Visit Athirapally, Cheeyappara & Valara Waterfalls. Walk through tea gardens. Night stay in Munnar with dinner included.' },
      { title: 'Munnar Sightseeing', description: 'Morning freshen up & breakfast. Visit Kundala Lake, Mattupetty Dam, Eco Point. Explore Top Station or Eravikulam National Park. Visit Tea Museum & tea gardens. Lunch included. Stay in Thekkady with dinner.' },
      { title: 'Thekkady Adventures', description: 'Breakfast. Transfer complete. Elephant ride & elephant bath. Cultural shows: Kathakali, Kalaripayattu Martial Arts, Magic Show. Stay in Thekkady with dinner included.' },
      { title: 'Kochi & Departure', description: 'Morning check-out. Shopping in Kochi. Relax at Kochi Beach. Drop at Ernakulam Railway Station by 9 AM.' },
    ],
    included: ['Sleeper class train tickets (to & fro)', 'Accommodation (Munnar & Thekkady)', '3 breakfasts & 2 dinners', 'Driver charges', 'Tolls, taxes & parking', 'Basic first aid'],
    excluded: ['Flight tickets', 'Entry tickets to attractions', 'Meals in train', 'Personal expenses', 'Activities not mentioned'],
  },
  {
    id: 'lonavala-rajmachi-matheren-4d',
    title: 'Lonavala, Rajmachi & Matheren Adventure',
    location: 'Lonavala, Rajmachi & Matheren · Maharashtra',
    duration: '3N / 4D',
    seats: '22 seats left',
    rating: '4.7',
    difficulty: 'Moderate',
    price: '₹9,499',
    category: 'Trek',
    image: '/images/lonavala.jpg',
    about: 'A 4-day adventure covering Visapur & Lohagad forts, Bhaja Caves, Pawna Lake, challenging Rajmachi Trek, Khandala viewpoints, scenic Matheren with horse rides and picturesque garden views.',
    itinerary: [
      { title: 'Arrival & Fort Exploration', description: 'Get down at Lonavala railway station in the morning. Check into freshen up rooms & have breakfast. Visit Visapur Fort, Lohagad, Bhaja Caves and Pawna Lake. Head to stay in the evening.' },
      { title: 'Rajmachi Trek & Khandala', description: 'Wake up. Freshen up. Rajmachi Trekking, Khandala view point, Khandala Lake. Head to stay and relax.' },
      { title: 'Matheren Exploration', description: 'Wake up. Freshen up. Visit Matheren. Optional horse ride (self-paid). Shopping. Head to stay for rest.' },
      { title: 'Final Sightseeing & Return', description: 'Visit Bushi Dam, Lions Point, Monkey Point and Rajmachi Garden. Return journey begins.' },
    ],
    included: ['Hyderabad-Hyderabad sleeper class train', 'Local tempo', 'Accommodation', 'First aid', 'Trip organizer'],
    excluded: ['Food expenses', 'Personal expenses', 'Items not mentioned in inclusions', 'GST charge (5%)'],
  },
  {
    id: 'lonavala-rajmachi-3d',
    title: 'Misty Lonavala & Rajmachi',
    location: 'Lonavala & Rajmachi · Maharashtra',
    duration: '2N / 3D',
    seats: '25 seats left',
    rating: '4.6',
    difficulty: 'Easy',
    price: '₹6,999',
    category: 'Budget',
    image: '/images/lonavala-rajmachi.jpg',
    about: 'A budget-friendly weekend escape covering Visapur Fort, Lohagad, Bhaja Caves, Pawna Lake, Rajmachi Trek and Khandala viewpoints. Perfect for budget travelers.',
    itinerary: [
      { title: 'Fort & Cave Exploration', description: 'Get down at Lonavala railway station in the morning. Check into freshen up rooms & breakfast. Visit Visapur Fort, Lohagad, Bhaja Caves and Pawna Lake. Head to stay.' },
      { title: 'Rajmachi Trek', description: 'Wake up. Freshen up. Rajmachi Trekking, Khandala view point and Khandala Lake. Head to stay.' },
      { title: 'Final Sightseeing', description: 'Visit Bushi Dam, Lions Point, Monkey Point and Rajmachi Garden. Return begins.' },
    ],
    included: ['Hyderabad-Hyderabad sleeper class train', 'Local tempo', 'Accommodation', 'First aid', 'Trip organizer'],
    excluded: ['Food expenses', 'Personal expenses', 'Items not in inclusions', 'GST charge (5%)'],
  },
  {
    id: 'lonavala-matheren-3d',
    title: 'Lonavala & Matheren Adventure',
    location: 'Lonavala, Khandala & Matheren · Maharashtra',
    duration: '2N / 3D',
    seats: '23 seats left',
    rating: '4.7',
    difficulty: 'Easy',
    price: '₹6,999',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80',
    about: 'Weekend adventure combining Lonavala\'s forts and caves with Matheren\'s scenic viewpoints, horse rides and garden tours. Budget-friendly 2N/3D package.',
    itinerary: [
      { title: 'Fort & Cave Day', description: 'Get down at Lonavala railway station in the morning. Check into freshen up rooms & breakfast. Visit Visapur Fort, Lohagad, Bhaja Caves and Pawna Lake. Head to stay.' },
      { title: 'Matheren Adventure', description: 'Wake up. Freshen up. Visit Matheren. Optional horse ride (self-paid). Shopping and local exploration. Head to stay.' },
      { title: 'Scenic Finale', description: 'Visit Bushi Dam, Lions Point, Monkey Point and Rajmachi Garden. Return journey begins.' },
    ],
    included: ['Hyderabad-Hyderabad sleeper class train', 'Local tempo', 'Accommodation', 'First aid', 'Trip organizer'],
    excluded: ['Food expenses', 'Personal expenses', 'Items not in inclusions', 'GST charge (5%)'],
  },
  {
    id: 'manali-kasol-getaway',
    title: 'Manali – Kasol Getaway',
    location: 'Manali, Kasol & Kullu · Himachal Pradesh',
    duration: '4N / 5D',
    seats: '16 seats left',
    rating: '4.8',
    difficulty: 'Moderate',
    price: '₹8,999',
    category: 'Adventure',
    image: '/images/manali-kasol.jpg',
    about: 'Experience Manali\'s snow-capped peaks, the engineering marvel Atal Tunnel, Solang Valley adventures, Kullu\'s river rafting and Kasol\'s spiritual vibe with Manikaran\'s hot springs.',
    itinerary: [
      { title: 'Delhi to Manali Journey', description: 'Evening departure from Delhi in semi-sleeper bus.' },
      { title: 'Arrival & Local Exploration', description: 'Breakfast on arrival. Visit Jogini Waterfalls, Hadimba Temple, Vashisht Temple, Ram Temple and Van Vihar Park. Evening on Mall Road. Check-in and dinner.' },
      { title: 'Adventure Day - Atal Tunnel & Solang Valley', description: 'Breakfast. Day excursion to Atal Tunnel. Solang Valley snow adventures & skiing (optional). Return for dinner and overnight stay.' },
      { title: 'Kullu Adventure', description: 'Breakfast. Visit Kullu with optional river rafting and paragliding (extra cost). Dinner and overnight stay.' },
      { title: 'Kasol & Return', description: 'Visit Manikaran Sahib Gurudwara, hot springs and Manikaran Temple. Kasol Nature Park exploration. Evening: Board bus to Delhi, arrive next morning.' },
    ],
    included: ['3 breakfasts & 3 dinners', 'Semi-sleeper bus tickets (Delhi ↔ Manali)', 'Local transportation', '3-night accommodation in Manali', 'Tolls, parking & taxes', 'Driver allowance'],
    excluded: ['Lunch on all days', 'Paragliding & river rafting (optional)', 'Personal expenses (shopping, snacks, tips)', 'Anything not in inclusions'],
  },
  {
    id: 'kerala-backwaters',
    title: 'Kerala – Backwaters & Munnar Experience',
    location: 'Cochin, Munnar, Alleppey & Kovalam · Kerala',
    duration: '4N / 5D',
    seats: '14 seats left',
    rating: '4.9',
    difficulty: 'Easy',
    price: '₹13,499',
    category: 'Nature',
    image: '/images/kerala.jpg',
    about: 'An enchanting Kerala journey starting from Cochin/Warangal covering Munnar tea gardens, Alleppey houseboat experience, Kovalam beach, Anantha Padmanabhaswamy Temple and scenic waterfalls.',
    itinerary: [
      { title: 'Cochin Arrival & Munnar', description: 'Reach Cochin. Visit Athirapally, Valara & Cheeyappara Waterfalls. Stay overnight at Munnar.' },
      { title: 'Munnar Tea Garden Tour', description: 'Breakfast. Eravikulam National Park, Tea Museum, Mattupetty Dam, Eco Point and Kundala Lake. Lunch included. Stay at Munnar.' },
      { title: 'Alleppey Houseboat Experience', description: 'Travel to Alleppey. Board houseboat at 2 PM. Lunch on houseboat. Sightseeing till 5 PM. Overnight in houseboat (AC 9 PM-6 AM).' },
      { title: 'Kovalam Beach Day', description: 'Breakfast in houseboat. Check-out by 10 AM. Travel to Kovalam. Sightseeing and beach relaxation. Stay overnight at Kovalam Hotel.' },
      { title: 'Trivandrum Return', description: 'Breakfast. Visit Anantha Padmanabhaswamy Temple. Proceed to railway station for return journey to Warangal.' },
    ],
    included: ['3-star property stays', '4 breakfasts, 1 lunch, 4 dinners', 'Trip organizer', 'Local transportation', 'Tolls, taxes & driver charges', 'Houseboat stay in Alleppey'],
    excluded: ['Entry tickets', 'Additional lunches', 'Personal expenses', 'Photography/camera tickets'],
  },
  {
    id: 'kashmir-adventure',
    title: 'Kashmir Adventure – 5-Day Extravaganza',
    location: 'Srinagar, Gulmarg, Pahalgam & Sonmarg · Jammu & Kashmir',
    duration: '4N / 5D',
    seats: '12 seats left',
    rating: '4.9',
    difficulty: 'Easy',
    price: '₹14,999',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80',
    about: 'Discover Kashmir\'s breathtaking beauty with Mughal gardens, Gulmarg\'s meadows, Pahalgam valley of shepherds, Sonmarg\'s golden meadows, and a serene Shikara ride on Dal Lake.',
    itinerary: [
      { title: 'Srinagar Arrival & Sightseeing', description: 'Arrival at Srinagar Airport/Railway Station. Hotel check-in. Welcome drink (Traditional Kehwa). Sightseeing: Indira Gandhi Memorial Tulip Garden, Chashmi-e-Shahi, Nishat Bagh and Shalimar Bagh. Overnight at Srinagar hotel.' },
      { title: 'Gulmarg Meadows Day', description: 'Breakfast. Drive to Gulmarg (Meadow of Flowers). Visit Gulmarg Gondola (Asia\'s highest cable car - at own cost), Lord Shiva Temple, Golf Course, St. Mary\'s Church and Children\'s Park. Optional: Skiing, snow sledging, tube rides, horse riding. Overnight at Gulmarg hotel.' },
      { title: 'Pahalgam Valley Exploration', description: 'Breakfast. Drive to Pahalgam. En-route: Saffron Fields and Awantipora Ruins. Visit Pahalgam Valley, Lidder River, Pahalgam Club, Children\'s Park and Zoo. Optional: Aru Valley, Betaab Valley, Baisaran Valley (mini Switzerland with pony rides). Overnight at Pahalgam hotel.' },
      { title: 'Sonmarg Golden Meadows', description: 'Breakfast. Drive to Sonmarg (2 hours). Explore Meadow of Gold. Visit Fish Point: Zorbing Ball ride and small boat ride. Optional: Horse riding, trout fishing, white-water rafting, trekking. Return to Srinagar. Overnight stay.' },
      { title: 'Departure', description: 'Breakfast. Check-out. Transfer to Srinagar Airport/Railway Station. Departure with lasting memories of Incredible Kashmir.' },
    ],
    included: ['Welcome drink (Kehwa)', '4-night accommodation (3 rooms)', '4 breakfasts & 4 dinners', 'Mineral water bottles', '5 days transportation (Tempo Traveller/vehicles)', 'Pick-up & drop from airport/railway station', 'Driver allowance, fuel & road taxes', 'Parking & toll taxes', '1-hour Shikara ride on Dal Lake', 'All hotel taxes'],
    excluded: ['Airfare/train fare', 'Personal expenses (laundry, tips, liquor, boating)', 'Additional services at hotels', 'Items not mentioned in inclusions'],
  },
  {
    id: 'arunachalam-pondicherry',
    title: 'Arunachalam & Pondicherry Spiritual Retreat',
    location: 'Tiruvannamalai, Pondicherry & Mahabalipuram · Tamil Nadu',
    duration: '2N / 3D',
    seats: '20 seats left',
    rating: '4.8',
    difficulty: 'Easy',
    price: '₹7,499',
    category: 'Nature',
    image: '/images/arunachalam.jpg',
    about: 'A spiritual and coastal retreat combining the sacred Arunachaleswarar Temple and Ramana Maharshi Ashram, serene Pichavaram mangrove forests, Auroville\'s spiritual hub and Pondicherry\'s French charm.',
    itinerary: [
      { title: 'Spiritual Arunachalam', description: 'Arrival & proceed to Tiruvannamalai (Arunachalam). Hotel check-in & freshen up. Visit Sri Ramana Maharshi Ashram (meditation). Darshan at Arunachaleswarar Temple with evening Aarti. Temple Prasadam. Optional shopping. Dinner & rest. Overnight at Arunachalam.' },
      { title: 'Mangrove & Pondicherry Day', description: 'Early morning departure. Pichavaram Mangrove Forest boating. Travel to Puducherry. Visit Auroville. Explore French Colony (White Town) and Promenade/Rock Beach. Evening leisure. Dinner & overnight at Pondicherry Hotel.' },
      { title: 'Mahabalipuram & Return', description: 'Breakfast. Visit Mahabalipuram (Shore Temple & Beach Area). Return journey to base city. Drop at departure point. Tour ends with divine blessings & beautiful memories.' },
    ],
    included: ['Train tickets (sleeper class - to & fro)', 'Transportation for entire trip', 'Accommodation (sharing basis - 2 nights)', 'Fresh-up rooms', 'Mangrove boating', 'Trip guide/coordinator', 'Parking charges', 'Driver allowance', 'Tolls & taxes'],
    excluded: ['Food (all days)', 'Entry tickets at temples & monuments', 'Giri Pradakshina local transport', 'Personal expenses', 'Items not mentioned'],
  },
];

const mapCategoryToTripType = (category, title) => {
  const cat = category.toLowerCase();
  const t = title.toLowerCase();
  if (cat.includes('beach')) return 'beach';
  if (cat.includes('trek')) return 'adventure';
  if (cat.includes('adventure')) return 'adventure';
  if (t.includes('retreat') || t.includes('spiritual') || t.includes('isha')) return 'cultural';
  if (t.includes('kerala') || t.includes('munnar')) return 'wildlife';
  if (t.includes('manali') || t.includes('kashmir')) return 'mountain';
  return 'adventure';
};

const seedData = async () => {
  try {
    console.log('🔄 Connecting to database for seeding...');
    await connectDB();

    console.log('🗑️ Clearing existing active trips...');
    await Trip.deleteMany({});
    console.log('✅ Existing trips cleared.');

    console.log(`📦 Mapping and seeding ${rawTrips.length} trips...`);

    const mappedTrips = rawTrips.map((trip) => {
      // Split location and state
      const parts = trip.location.split(' · ');
      const location = parts[0] || trip.location;
      const state = parts[1] || 'India';

      // Parse duration
      const durationDays = parseInt(trip.duration.split('D')[0]) || 1;

      // Parse price
      const priceNum = parseInt(trip.price.replace(/[₹,]/g, '')) || 0;

      // Map difficulty
      const validDifficulties = ['easy', 'moderate', 'challenging'];
      const difficulty = validDifficulties.includes(trip.difficulty.toLowerCase())
        ? trip.difficulty.toLowerCase()
        : 'moderate';

      // Parse max people
      const maxPeople = parseInt(trip.seats.replace(/[a-zA-Z]/g, '')) || 20;

      // Parse rating
      const ratingNum = parseFloat(trip.rating) || 4.5;

      // Map itinerary
      const itinerary = trip.itinerary.map((item, idx) => ({
        day: idx + 1,
        title: item.title,
        description: item.description,
      }));

      // Generate future start dates
      const startDates = [
        new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        new Date(Date.now() + 24 * 24 * 60 * 60 * 1000), // 24 days from now
        new Date(Date.now() + 38 * 24 * 60 * 60 * 1000), // 38 days from now
      ];

      return {
        title: trip.title,
        slug: trip.id,
        location,
        state,
        duration: durationDays,
        price: priceNum,
        tripType: mapCategoryToTripType(trip.category, trip.title),
        difficulty,
        maxPeople,
        startDates,
        itinerary,
        inclusions: trip.included,
        exclusions: trip.excluded,
        featuredImage: trip.image,
        rating: ratingNum,
        overview: trip.about,
        status: 'active',
      };
    });

    const result = await Trip.insertMany(mappedTrips);
    console.log(`🎉 Successfully seeded ${result.length} trips into database!`);

    mongoose.connection.close();
    console.log('🔌 Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
