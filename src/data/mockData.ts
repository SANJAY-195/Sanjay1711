import { Flight, Hotel, TravelPackage, Destination } from '../types';

export const FLIGHTS: Flight[] = [
  {
    id: 'f1',
    airline: 'Vistara',
    logo: 'https://logo.clearbit.com/airvistara.com',
    flightNumber: 'UK-944',
    from: 'Mumbai',
    fromCode: 'BOM',
    to: 'Delhi',
    toCode: 'DEL',
    departure: '2026-04-10T07:30:00',
    arrival: '2026-04-10T09:45:00',
    duration: '2h 15m',
    stops: 0,
    price: 5400,
    class: 'Economy'
  },
  {
    id: 'f2',
    airline: 'Air India',
    logo: 'https://logo.clearbit.com/airindia.in',
    flightNumber: 'AI-806',
    from: 'Mumbai',
    fromCode: 'BOM',
    to: 'Bangalore',
    toCode: 'BLR',
    departure: '2026-04-10T10:00:00',
    arrival: '2026-04-10T11:45:00',
    duration: '1h 45m',
    stops: 0,
    price: 4200,
    class: 'Economy'
  },
  {
    id: 'f3',
    airline: 'IndiGo',
    logo: 'https://logo.clearbit.com/goindigo.in',
    flightNumber: '6E-2134',
    from: 'Delhi',
    fromCode: 'DEL',
    to: 'Goa',
    toCode: 'GOI',
    departure: '2026-04-11T14:20:00',
    arrival: '2026-04-11T16:50:00',
    duration: '2h 30m',
    stops: 0,
    price: 6800,
    class: 'Economy'
  },
  {
    id: 'f4',
    airline: 'Emirates',
    logo: 'https://logo.clearbit.com/emirates.com',
    flightNumber: 'EK-501',
    from: 'Mumbai',
    fromCode: 'BOM',
    to: 'Dubai',
    toCode: 'DXB',
    departure: '2026-04-12T04:30:00',
    arrival: '2026-04-12T06:15:00',
    duration: '3h 15m',
    stops: 0,
    price: 24500,
    class: 'Business'
  },
  {
    id: 'f5',
    airline: 'SpiceJet',
    logo: 'https://logo.clearbit.com/spicejet.com',
    flightNumber: 'SG-123',
    from: 'Delhi',
    fromCode: 'DEL',
    to: 'Leh',
    toCode: 'IXL',
    departure: '2026-04-15T06:00:00',
    arrival: '2026-04-15T07:25:00',
    duration: '1h 25m',
    stops: 0,
    price: 8900,
    class: 'Economy'
  }
];

export const HOTELS: Hotel[] = [
  {
    id: 'h1',
    name: 'The Taj Mahal Palace',
    location: 'Colaba, Mumbai',
    city: 'Mumbai',
    rating: 5,
    reviews: 12450,
    pricePerNight: 22000,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['WiFi', 'Pool', 'Spa', 'Gym', 'Restaurant'],
    description: 'A legendary luxury hotel overlooking the Gateway of India.',
    type: 'Hotel'
  },
  {
    id: 'h2',
    name: 'Oberoi Udaivilas',
    location: 'Udaipur, Rajasthan',
    city: 'Udaipur',
    rating: 5,
    reviews: 8900,
    pricePerNight: 45000,
    images: [
      'https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['WiFi', 'Pool', 'Spa', 'Private Butler', 'Lake View'],
    description: 'A palace-style resort on the banks of Lake Pichola.',
    type: 'Resort'
  },
  {
    id: 'h3',
    name: 'W Goa',
    location: 'Vagator Beach, Goa',
    city: 'Goa',
    rating: 5,
    reviews: 5600,
    pricePerNight: 18000,
    images: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['WiFi', 'Pool', 'Beach Access', 'Nightclub', 'Bar'],
    description: 'Vibrant and stylish luxury resort on the cliffs of Vagator.',
    type: 'Resort'
  },
  {
    id: 'h4',
    name: 'The Leela Palace',
    location: 'Chanakyapuri, Delhi',
    city: 'Delhi',
    rating: 5,
    reviews: 7200,
    pricePerNight: 28000,
    images: [
      'https://images.unsplash.com/photo-1551882547-ff43c61f3c33?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['WiFi', 'Pool', 'Spa', 'Fine Dining'],
    description: 'Modern luxury meets traditional Indian hospitality in the heart of the capital.',
    type: 'Hotel'
  },
  {
    id: 'h5',
    name: 'ITC Gardenia',
    location: 'Residency Road, Bangalore',
    city: 'Bangalore',
    rating: 5,
    reviews: 4500,
    pricePerNight: 15000,
    images: [
      'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['WiFi', 'Pool', 'Eco-friendly', 'Gym'],
    description: 'Inspired by the gardens of Bangalore, this hotel is a masterpiece of sustainable luxury.',
    type: 'Hotel'
  },
  {
    id: 'h6',
    name: 'The Grand Dragon',
    location: 'Leh, Ladakh',
    city: 'Leh',
    rating: 4,
    reviews: 2100,
    pricePerNight: 12000,
    images: [
      'https://images.unsplash.com/photo-1589197331516-4d8458bb8a5e?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['WiFi', 'Heating', 'Mountain View', 'Restaurant'],
    description: 'Experience the magic of Ladakh with unparalleled views of the Himalayas.',
    type: 'Hotel'
  },
  {
    id: 'h7',
    name: 'JW Marriott Marquis',
    location: 'Business Bay, Dubai',
    city: 'Dubai',
    rating: 5,
    reviews: 15000,
    pricePerNight: 35000,
    images: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['WiFi', 'Pool', 'Spa', 'Skyline View'],
    description: 'One of the tallest hotels in the world, offering luxury in the heart of Dubai.',
    type: 'Hotel'
  },
  {
    id: 'h8',
    name: 'The Oberoi',
    location: 'Nariman Point, Mumbai',
    city: 'Mumbai',
    rating: 5,
    reviews: 6800,
    pricePerNight: 18000,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['WiFi', 'Pool', 'Sea View', 'Gym'],
    description: 'Luxury hotel with stunning views of the Arabian Sea and the Marine Drive.',
    type: 'Hotel'
  },
  {
    id: 'h9',
    name: 'Taj Palace',
    location: 'Sardar Patel Marg, Delhi',
    city: 'Delhi',
    rating: 5,
    reviews: 5400,
    pricePerNight: 24000,
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['WiFi', 'Pool', 'Spa', 'Garden'],
    description: 'A landmark of luxury in the diplomatic enclave of New Delhi.',
    type: 'Hotel'
  },
  {
    id: 'h10',
    name: 'The Leela Goa',
    location: 'Cavelossim, Goa',
    city: 'Goa',
    rating: 5,
    reviews: 4200,
    pricePerNight: 25000,
    images: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['WiFi', 'Pool', 'Beach Front', 'Golf Course'],
    description: 'A riverside luxury resort that captures the essence of Portuguese heritage.',
    type: 'Resort'
  },
  {
    id: 'h11',
    name: 'Comfort Inn',
    location: 'Andheri East, Mumbai',
    city: 'Mumbai',
    rating: 3,
    reviews: 1200,
    pricePerNight: 3500,
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'Breakfast', 'AC'],
    description: 'Affordable and comfortable stay near the airport.',
    type: 'Hotel'
  },
  {
    id: 'h12',
    name: 'Ginger Hotel',
    location: 'Whitefield, Bangalore',
    city: 'Bangalore',
    rating: 3,
    reviews: 2500,
    pricePerNight: 4200,
    images: ['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'Gym', 'Restaurant'],
    description: 'Smart and simple stay for business travelers.',
    type: 'Hotel'
  },
  {
    id: 'h13',
    name: 'Radisson Blu',
    location: 'Mahipalpur, Delhi',
    city: 'Delhi',
    rating: 4,
    reviews: 3800,
    pricePerNight: 8500,
    images: ['https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'Pool', 'Spa', 'Bar'],
    description: 'Upscale hotel with modern amenities near the capital.',
    type: 'Hotel'
  },
  {
    id: 'h14',
    name: 'Novotel Goa',
    location: 'Candolim, Goa',
    city: 'Goa',
    rating: 4,
    reviews: 4100,
    pricePerNight: 9500,
    images: ['https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'Pool', 'Kids Club', 'Gym'],
    description: 'Perfect family resort in the heart of Candolim.',
    type: 'Resort'
  },
  {
    id: 'h15',
    name: 'Ibis Delhi Airport',
    location: 'Aerocity, Delhi',
    city: 'Delhi',
    rating: 3,
    reviews: 5200,
    pricePerNight: 5500,
    images: ['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'Pool', 'Bar', 'AC'],
    description: 'Modern budget hotel in the Aerocity hub.',
    type: 'Hotel'
  },
  {
    id: 'h16',
    name: 'Lemon Tree Premier',
    location: 'Udyog Vihar, Gurgaon',
    city: 'Delhi',
    rating: 4,
    reviews: 2900,
    pricePerNight: 7200,
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'Pool', 'Gym', 'Spa'],
    description: 'Fresh and spirited business hotel.',
    type: 'Hotel'
  },
  {
    id: 'h17',
    name: 'Holiday Inn',
    location: 'Cavelossim, Goa',
    city: 'Goa',
    rating: 4,
    reviews: 3400,
    pricePerNight: 11000,
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'Pool', 'Beach Access', 'Gym'],
    description: 'Relaxing beach resort with great views.',
    type: 'Resort'
  },
  {
    id: 'h18',
    name: 'FabHotel Prime',
    location: 'Koramangala, Bangalore',
    city: 'Bangalore',
    rating: 3,
    reviews: 900,
    pricePerNight: 2800,
    images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'AC', 'Room Service'],
    description: 'Quality budget stay in the heart of the city.',
    type: 'Hotel'
  },
  {
    id: 'h19',
    name: 'Treebo Trend',
    location: 'Colaba, Mumbai',
    city: 'Mumbai',
    rating: 3,
    reviews: 1100,
    pricePerNight: 3200,
    images: ['https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'Breakfast', 'AC'],
    description: 'Cozy stay near Gateway of India.',
    type: 'Hotel'
  },
  {
    id: 'h20',
    name: 'Hyatt Regency',
    location: 'Viman Nagar, Pune',
    city: 'Pune',
    rating: 5,
    reviews: 6200,
    pricePerNight: 14000,
    images: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'Pool', 'Spa', 'Fine Dining'],
    description: 'Luxury business hotel with world-class facilities.',
    type: 'Hotel'
  },
  {
    id: 'h21',
    name: 'The Park',
    location: 'Connaught Place, Delhi',
    city: 'Delhi',
    rating: 5,
    reviews: 4800,
    pricePerNight: 16500,
    images: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'Pool', 'Nightclub', 'Gym'],
    description: 'Boutique luxury hotel in the heart of Delhi.',
    type: 'Hotel'
  },
  {
    id: 'h22',
    name: 'Canada Inn',
    location: 'Downtown, Toronto',
    city: 'Toronto',
    rating: 4,
    reviews: 3200,
    pricePerNight: 12500,
    images: ['https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80'],
    amenities: ['WiFi', 'Gym', 'Restaurant', 'Bar'],
    description: 'Experience the warmth of Canadian hospitality in the heart of Toronto.',
    type: 'Hotel'
  }
];

export const PACKAGES: TravelPackage[] = [
  {
    id: 'p1',
    name: 'Royal Rajasthan Tour',
    destination: 'Rajasthan',
    duration: '6 Nights / 7 Days',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    inclusions: ['Flight', 'Hotel', 'Meals', 'Transfer'],
    highlights: ['Visit Amber Fort', 'Lake Pichola Boat Ride', 'Desert Safari in Jaisalmer'],
    itinerary: [
      { day: 1, title: 'Arrival in Jaipur - The Pink City', description: 'Arrive at Jaipur International Airport. Our representative will meet you and transfer you to a heritage luxury hotel. In the evening, visit Chokhi Dhani for an authentic Rajasthani dinner, folk dance, and cultural performances.' },
      { day: 2, title: 'Jaipur Heritage Exploration', description: 'Start with the majestic Amber Fort, enjoying an elephant ride. Later, visit the Hawa Mahal (Palace of Winds), the City Palace Museum, and the Jantar Mantar astronomical observatory. Evening free for shopping at Johari Bazaar.' },
      { day: 3, title: 'Jaipur to Jodhpur - The Blue City', description: 'A scenic 6-hour drive to Jodhpur. Upon arrival, check-in to your hotel. Visit the imposing Mehrangarh Fort, one of the largest in India, and the Jaswant Thada marble cenotaph. Explore the vibrant Clock Tower market.' },
      { day: 4, title: 'Jodhpur to Udaipur via Ranakpur', description: 'Travel to Udaipur (5 hours). En route, visit the stunning Ranakpur Jain Temples, famous for their 1,444 uniquely carved marble pillars. Arrive in Udaipur, the City of Lakes, and check-in to a lake-facing resort.' },
      { day: 5, title: 'Udaipur - Venice of the East', description: 'Visit the City Palace complex, the largest in Rajasthan. Explore Jagdish Temple and Saheliyon-ki-Bari (Garden of Maidens). In the evening, enjoy a private boat ride on Lake Pichola at sunset, visiting Jag Mandir.' },
      { day: 6, title: 'Udaipur to Jaipur via Chittorgarh', description: 'Drive back to Jaipur. Stop at the historic Chittorgarh Fort, a UNESCO World Heritage site known for its tales of bravery and sacrifice. Arrive in Jaipur by evening and relax at your hotel.' },
      { day: 7, title: 'Departure from Jaipur', description: 'After a leisurely breakfast, visit the local Albert Hall Museum if time permits. Transfer to the airport for your onward journey, carrying beautiful memories of Royal Rajasthan.' }
    ]
  },
  {
    id: 'p2',
    name: 'Kerala Backwaters Escape',
    destination: 'Kerala',
    duration: '4 Nights / 5 Days',
    price: 32000,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    inclusions: ['Hotel', 'Meals', 'Houseboat', 'Transfer'],
    highlights: ['Houseboat stay in Alleppey', 'Munnar Tea Gardens', 'Kathakali Performance'],
    itinerary: [
      { day: 1, title: 'Arrival in Cochin & Transfer to Munnar', description: 'Arrive at Cochin Airport. Drive to Munnar (4 hours), passing through lush green hills and waterfalls like Cheeyappara. Check-in to a tea plantation resort. Evening walk through the spice gardens.' },
      { day: 2, title: 'Munnar Tea Garden & Wildlife', description: 'Visit Eravikulam National Park to see the rare Nilgiri Tahr. Explore the Tea Museum, Mattupetty Dam, and Echo Point. Enjoy a serene walk through the vast tea estates and learn about tea processing.' },
      { day: 3, title: 'Munnar to Thekkady (Periyar)', description: 'Drive to Thekkady (3 hours). Visit the Periyar Wildlife Sanctuary for a boat safari on Lake Periyar to spot wild elephants. In the evening, witness a traditional Kathakali dance performance and Kalaripayattu martial arts.' },
      { day: 4, title: 'Thekkady to Alleppey Houseboat', description: 'Travel to Alleppey (4 hours). Board a traditional luxury Kettuvallam (houseboat). Cruise through the serene backwaters, observing local village life. Enjoy traditional Kerala meals prepared on board. Overnight stay on the water.' },
      { day: 5, title: 'Alleppey to Cochin & Departure', description: 'Disembark from the houseboat after breakfast. Drive back to Cochin. Visit Fort Kochi, the Chinese Fishing Nets, and St. Francis Church. Transfer to the airport for your flight home.' }
    ]
  },
  {
    id: 'p3',
    name: 'Goa Beach Bliss',
    destination: 'Goa',
    duration: '3 Nights / 4 Days',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    inclusions: ['Hotel', 'Breakfast', 'Sightseeing', 'Transfer'],
    highlights: ['North Goa Beach Tour', 'South Goa Heritage Walk', 'Sunset Cruise'],
    itinerary: [
      { day: 1, title: 'Arrival in Goa & Beach Relaxation', description: 'Arrive at Dabolim Airport or Mopa Airport. Transfer to your luxury beach resort in North Goa. Spend the day relaxing by the pool or taking a stroll on the sandy shores. Evening at leisure to explore local shacks.' },
      { day: 2, title: 'North Goa Beach & Fort Tour', description: 'Visit the famous beaches of North Goa: Calangute, Baga, and Anjuna. Explore the historic Aguada Fort for panoramic views of the Arabian Sea. In the evening, experience the vibrant nightlife at Tito\'s Lane.' },
      { day: 3, title: 'South Goa Heritage & Sunset Cruise', description: 'Explore the heritage of Old Goa, visiting the Basilica of Bom Jesus and Se Cathedral. Visit Miramar Beach and Dona Paula viewpoint. End the day with a romantic sunset cruise on the Mandovi River with live music.' },
      { day: 4, title: 'Departure from Goa', description: 'Enjoy a final breakfast overlooking the ocean. Visit a local spice plantation or do some last-minute shopping at the Panjim market before transferring to the airport for your flight.' }
    ]
  },
  {
    id: 'p4',
    name: 'Dubai Luxury Getaway',
    destination: 'Dubai',
    duration: '5 Nights / 6 Days',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    inclusions: ['Flight', 'Hotel', 'Visa', 'Sightseeing'],
    highlights: ['Burj Khalifa 124th Floor', 'Desert Safari with BBQ', 'Dhow Cruise'],
    itinerary: [
      { day: 1, title: 'Arrival in Dubai & Dhow Cruise', description: 'Arrive at Dubai International Airport. Transfer to your luxury hotel in the city center. In the evening, enjoy a traditional Dhow Cruise at Dubai Marina with a buffet dinner and stunning skyline views.' },
      { day: 2, title: 'Modern Dubai City Tour', description: 'Visit the Jumeirah Mosque, take a photo stop at Burj Al Arab, and explore the Palm Jumeirah. Visit the Dubai Museum at Al Fahidi Fort to learn about the city\'s transformation from a fishing village.' },
      { day: 3, title: 'Burj Khalifa & Dubai Mall', description: 'Ascend to the 124th floor of the Burj Khalifa for breathtaking views. Spend the afternoon shopping at the Dubai Mall, visit the Dubai Aquarium, and watch the spectacular Fountain Show in the evening.' },
      { day: 4, title: 'Desert Safari Adventure', description: 'Morning at leisure. In the afternoon, head out for a thrilling 4x4 dune bashing session in the desert. Enjoy camel riding, sandboarding, and a traditional BBQ dinner with belly dancing under the stars.' },
      { day: 5, title: 'Leisure & Optional Tours', description: 'A free day to explore at your own pace. Optional visits to the Museum of the Future, Global Village, or a day trip to Abu Dhabi to see the Sheikh Zayed Grand Mosque and Ferrari World.' },
      { day: 6, title: 'Departure from Dubai', description: 'Last-minute shopping at the Gold Souk. Transfer to the airport for your flight back home, carrying the glitz and glamour of Dubai with you.' }
    ]
  },
  {
    id: 'p5',
    name: 'Himalayan Adventure',
    destination: 'Leh',
    duration: '5 Nights / 6 Days',
    price: 38000,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    inclusions: ['Hotel', 'Meals', 'Sightseeing', 'Transfer'],
    highlights: ['Pangong Lake Visit', 'Khardung La Pass', 'Leh Palace'],
    itinerary: [
      { day: 1, title: 'Arrival in Leh & Acclimatization', description: 'Arrive at Kushok Bakula Rimpochee Airport. Transfer to your hotel. This day is strictly for rest and acclimatization to the high altitude (11,500 ft). Stay hydrated and enjoy a quiet evening.' },
      { day: 2, title: 'Leh Local Sightseeing', description: 'Visit the Shanti Stupa for a panoramic view of Leh town. Explore the historic Leh Palace and the Hall of Fame museum. Spend the evening at the vibrant Leh Main Market for local handicrafts.' },
      { day: 3, title: 'Leh to Pangong Lake via Chang La', description: 'A long but scenic drive (6 hours) to Pangong Lake, crossing the Chang La pass (17,590 ft). Witness the stunning blue waters of the lake that changes colors. Overnight stay in a luxury camp by the lake.' },
      { day: 4, title: 'Pangong to Leh via Hemis', description: 'Wake up to a beautiful sunrise by the lake. Drive back to Leh. En route, visit the famous Hemis Monastery, the largest and wealthiest in Ladakh, and Thiksey Monastery, resembling the Potala Palace.' },
      { day: 5, title: 'Khardung La Pass - Top of the World', description: 'Drive to Khardung La, one of the highest motorable roads in the world (18,380 ft). Enjoy the snow-capped views. Return to Leh and visit the Sangam (confluence of Indus and Zanskar rivers).' },
      { day: 6, title: 'Departure from Leh', description: 'Early morning transfer to the airport for your flight back. Bid farewell to the "Land of High Passes" with unforgettable memories of the Himalayas.' }
    ]
  },
  {
    id: 'p6',
    name: 'Maldives Overwater Retreat',
    destination: 'Maldives',
    duration: '4 Nights / 5 Days',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    inclusions: ['Flight', 'Resort', 'All Meals', 'Speedboat'],
    highlights: ['Overwater Villa Stay', 'Snorkeling with Turtles', 'Private Beach Dinner'],
    itinerary: [
      { day: 1, title: 'Arrival in Male & Speedboat Transfer', description: 'Arrive at Velana International Airport. You will be greeted and transferred to your private island resort via a scenic speedboat ride. Check-in to your luxury overwater villa and enjoy the turquoise lagoon.' },
      { day: 2, title: 'Water Sports & Marine Life', description: 'Explore the vibrant house reef with a guided snorkeling session. Spot sea turtles and colorful fish. In the afternoon, try kayaking or stand-up paddleboarding. Relax with a spa treatment in the evening.' },
      { day: 3, title: 'Island Hopping & Local Culture', description: 'Take a half-day excursion to a nearby local island to experience Maldivian culture and traditions. Enjoy a picnic lunch on a secluded sandbank. Return to the resort for a sunset dolphin cruise.' },
      { day: 4, title: 'Leisure & Romantic Beach Dinner', description: 'A day at leisure to enjoy the resort facilities. Swim in the infinity pool or relax on the white sandy beach. In the evening, enjoy a private candlelit dinner on the beach under the starry sky.' },
      { day: 5, title: 'Departure from Maldives', description: 'Enjoy your final breakfast over the water. Take a last dip in the ocean before your speedboat transfer back to Male airport for your flight home, carrying the peace of the islands with you.' }
    ]
  }
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'd1',
    name: 'Goa',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    description: 'Sun, sand, and sea. The ultimate beach destination.',
    bestTime: 'Nov to Feb',
    category: 'Beach',
    attractions: ['Baga Beach', 'Old Goa Churches', 'Dudhsagar Falls']
  },
  {
    id: 'd2',
    name: 'Manali',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    description: 'A high-altitude Himalayan resort town.',
    bestTime: 'Mar to Jun',
    category: 'Mountains',
    attractions: ['Rohtang Pass', 'Solang Valley', 'Hadimba Temple']
  },
  {
    id: 'd3',
    name: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    description: 'Luxury shopping, ultramodern architecture and a lively nightlife scene.',
    bestTime: 'Nov to Mar',
    category: 'Adventure',
    attractions: ['Burj Khalifa', 'Dubai Mall', 'Desert Safari']
  }
];
