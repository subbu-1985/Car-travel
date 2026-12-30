export const vehicleGroups = [
  { category: 'Hatchback', vehicles: [
    ['Maruti Suzuki Alto', 'Maruti Suzuki Alto'],
    ['Maruti Suzuki WagonR', 'Maruti Wagon R'],
    ['Maruti Suzuki Swift', 'Suzuki Swift'],
    ['Hyundai Grand i10 Nios', 'Hyundai Grand i10 Nios'],
    ['Hyundai i20', 'Hyundai i20'],
    ['Maruti Suzuki Baleno', 'Suzuki Baleno'],
    ['Tata Tiago', 'Tata Tiago']
  ] },
  { category: 'Sedan', vehicles: [
    ['Maruti Suzuki Dzire', 'Suzuki Dzire'],
    ['Honda Amaze', 'Honda Amaze'],
    ['Honda City', 'Honda City'],
    ['Hyundai Aura', 'Hyundai Aura'],
    ['Hyundai Verna', 'Hyundai Verna'],
    ['Volkswagen Virtus', 'Volkswagen Virtus'],
    ['Skoda Slavia', 'Skoda Slavia']
  ] },
  { category: 'Compact SUV', vehicles: [
    ['Maruti Suzuki Brezza', 'Maruti Suzuki Vitara Brezza'],
    ['Hyundai Venue', 'Hyundai Venue'],
    ['Kia Sonet', 'Kia Sonet'],
    ['Tata Nexon', 'Tata Nexon'],
    ['Mahindra XUV 3XO', 'Mahindra XUV 3XO'],
    ['Toyota Urban Cruiser Taisor', 'Toyota Urban Cruiser Taisor'],
    ['Nissan Magnite', 'Nissan Magnite'],
    ['Renault Kiger', 'Renault Kiger']
  ] },
  { category: 'SUV', vehicles: [
    ['Hyundai Creta', 'Hyundai Creta'],
    ['Kia Seltos', 'Kia Seltos'],
    ['Tata Harrier', 'Tata Harrier'],
    ['Mahindra Scorpio', 'Mahindra Scorpio'],
    ['Mahindra XUV700', 'Mahindra XUV700'],
    ['MG Hector', 'MG Hector'],
    ['Toyota Innova Hycross', 'Toyota Innova Hycross']
  ] },
  { category: 'MUV / 7-Seater', vehicles: [
    ['Maruti Suzuki Ertiga', 'Suzuki Ertiga'],
    ['Kia Carens', 'Kia Carens'],
    ['Toyota Innova', 'Toyota Innova'],
    ['Toyota Innova Crysta', 'Toyota Innova Crysta'],
    ['Mahindra Marazzo', 'Mahindra Marazzo'],
    ['Renault Triber', 'Renault Triber']
  ] },
  { category: 'Premium / Luxury', vehicles: [
    ['Toyota Fortuner', 'Toyota Fortuner'],
    ['Toyota Camry', 'Toyota Camry'],
    ['BMW 3 Series', 'BMW 3 Series'],
    ['BMW 5 Series', 'BMW 5 Series'],
    ['Mercedes-Benz C-Class', 'Mercedes-Benz C-Class'],
    ['Mercedes-Benz E-Class', 'Mercedes-Benz E-Class'],
    ['Audi A4', 'Audi A4'],
    ['Audi A6', 'Audi A6'],
    ['Volvo S90', 'Volvo S90']
  ] },
  { category: 'Off-Road / Lifestyle', vehicles: [
    ['Mahindra Thar', 'Mahindra Thar'],
    ['Mahindra Thar Roxx', 'Mahindra Thar Roxx'],
    ['Force Gurkha', 'Force Gurkha'],
    ['Jeep Wrangler', 'Jeep Wrangler']
  ] }
];

export const vehicles = vehicleGroups.flatMap(group =>
  group.vehicles.map(([name, article]) => ({ name, article, category: group.category }))
);
