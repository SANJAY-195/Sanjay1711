export interface Airport {
  name: string;
  code: string;
  city: string;
  country: string;
  region: 'Asia' | 'Europe' | 'North America' | 'South America' | 'Africa' | 'Oceania' | 'Middle East';
}

export const AIRPORTS: Airport[] = [
  // India
  { name: 'Chhatrapati Shivaji Maharaj International Airport', code: 'BOM', city: 'Mumbai', country: 'India', region: 'Asia' },
  { name: 'Indira Gandhi International Airport', code: 'DEL', city: 'Delhi', country: 'India', region: 'Asia' },
  { name: 'Kempegowda International Airport', code: 'BLR', city: 'Bangalore', country: 'India', region: 'Asia' },
  { name: 'Chennai International Airport', code: 'MAA', city: 'Chennai', country: 'India', region: 'Asia' },
  { name: 'Rajiv Gandhi International Airport', code: 'HYD', city: 'Hyderabad', country: 'India', region: 'Asia' },
  { name: 'Netaji Subhash Chandra Bose International Airport', code: 'CCU', city: 'Kolkata', country: 'India', region: 'Asia' },
  { name: 'Cochin International Airport', code: 'COK', city: 'Kochi', country: 'India', region: 'Asia' },
  { name: 'Ahmedabad International Airport', code: 'AMD', city: 'Ahmedabad', country: 'India', region: 'Asia' },
  
  // Asia
  { name: 'Changi Airport', code: 'SIN', city: 'Singapore', country: 'Singapore', region: 'Asia' },
  { name: 'Haneda Airport', code: 'HND', city: 'Tokyo', country: 'Japan', region: 'Asia' },
  { name: 'Narita International Airport', code: 'NRT', city: 'Tokyo', country: 'Japan', region: 'Asia' },
  { name: 'Hong Kong International Airport', code: 'HKG', city: 'Hong Kong', country: 'China', region: 'Asia' },
  { name: 'Incheon International Airport', code: 'ICN', city: 'Seoul', country: 'South Korea', region: 'Asia' },
  { name: 'Suvarnabhumi Airport', code: 'BKK', city: 'Bangkok', country: 'Thailand', region: 'Asia' },
  { name: 'Kuala Lumpur International Airport', code: 'KUL', city: 'Kuala Lumpur', country: 'Malaysia', region: 'Asia' },
  
  // Middle East
  { name: 'Dubai International Airport', code: 'DXB', city: 'Dubai', country: 'UAE', region: 'Middle East' },
  { name: 'Hamad International Airport', code: 'DOH', city: 'Doha', country: 'Qatar', region: 'Middle East' },
  { name: 'Abu Dhabi International Airport', code: 'AUH', city: 'Abu Dhabi', country: 'UAE', region: 'Middle East' },
  { name: 'King Abdulaziz International Airport', code: 'JED', city: 'Jeddah', country: 'Saudi Arabia', region: 'Middle East' },
  
  // Europe
  { name: 'Heathrow Airport', code: 'LHR', city: 'London', country: 'UK', region: 'Europe' },
  { name: 'Charles de Gaulle Airport', code: 'CDG', city: 'Paris', country: 'France', region: 'Europe' },
  { name: 'Frankfurt Airport', code: 'FRA', city: 'Frankfurt', country: 'Germany', region: 'Europe' },
  { name: 'Amsterdam Airport Schiphol', code: 'AMS', city: 'Amsterdam', country: 'Netherlands', region: 'Europe' },
  { name: 'Adolfo Suárez Madrid–Barajas Airport', code: 'MAD', city: 'Madrid', country: 'Spain', region: 'Europe' },
  { name: 'Istanbul Airport', code: 'IST', city: 'Istanbul', country: 'Turkey', region: 'Europe' },
  { name: 'Zurich Airport', code: 'ZRH', city: 'Zurich', country: 'Switzerland', region: 'Europe' },
  
  // North America
  { name: 'John F. Kennedy International Airport', code: 'JFK', city: 'New York', country: 'USA', region: 'North America' },
  { name: 'Los Angeles International Airport', code: 'LAX', city: 'Los Angeles', country: 'USA', region: 'North America' },
  { name: 'O\'Hare International Airport', code: 'ORD', city: 'Chicago', country: 'USA', region: 'North America' },
  { name: 'Toronto Pearson International Airport', code: 'YYZ', city: 'Toronto', country: 'Canada', region: 'North America' },
  { name: 'San Francisco International Airport', code: 'SFO', city: 'San Francisco', country: 'USA', region: 'North America' },
  { name: 'Miami International Airport', code: 'MIA', city: 'Miami', country: 'USA', region: 'North America' },
  
  // Oceania
  { name: 'Sydney Kingsford Smith Airport', code: 'SYD', city: 'Sydney', country: 'Australia', region: 'Oceania' },
  { name: 'Melbourne Airport', code: 'MEL', city: 'Melbourne', country: 'Australia', region: 'Oceania' },
  { name: 'Auckland Airport', code: 'AKL', city: 'Auckland', country: 'New Zealand', region: 'Oceania' },
  
  // Africa
  { name: 'OR Tambo International Airport', code: 'JNB', city: 'Johannesburg', country: 'South Africa', region: 'Africa' },
  { name: 'Cairo International Airport', code: 'CAI', city: 'Cairo', country: 'Egypt', region: 'Africa' },
  { name: 'Cape Town International Airport', code: 'CPT', city: 'Cape Town', country: 'South Africa', region: 'Africa' },
  
  // South America
  { name: 'São Paulo/Guarulhos International Airport', code: 'GRU', city: 'São Paulo', country: 'Brazil', region: 'South America' },
  { name: 'El Dorado International Airport', code: 'BOG', city: 'Bogotá', country: 'Colombia', region: 'South America' },
  { name: 'Arturo Merino Benítez International Airport', code: 'SCL', city: 'Santiago', country: 'Chile', region: 'South America' },
];
