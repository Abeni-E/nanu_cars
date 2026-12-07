-- Optional starter inventory for Nanu cars
-- Run this in Supabase SQL Editor AFTER running supabase/schema.sql

insert into public.cars (
  make,
  model,
  year,
  price,
  mileage,
  fuel_type,
  transmission,
  color,
  condition,
  description,
  features,
  images,
  status
)
select
  'Toyota',
  'Corolla Hybrid SE',
  2022,
  3850000,
  18400,
  'Hybrid',
  'Automatic',
  'Pearl White',
  'Foreign Used',
  'Clean imported 2022 Toyota Corolla Hybrid SE with verified mileage, full customs clearance, and pre-delivery mechanical inspection completed.',
  array[
    '1.8L Hybrid Fuel-Efficient Powertrain',
    'Reverse Camera & Parking Sensors',
    'Apple CarPlay & Android Auto',
    'Dual-Zone Climate Control',
    'Push-Button Start & Smart Key',
    'Verified Import & Customs Documents'
  ],
  array['/src/assets/images/sample_corolla_sedan_1796496802923.jpg'],
  'available'
where not exists (
  select 1 from public.cars
  where make = 'Toyota' and model = 'Corolla Hybrid SE' and year = 2022
);

insert into public.cars (
  make,
  model,
  year,
  price,
  mileage,
  fuel_type,
  transmission,
  color,
  condition,
  description,
  features,
  images,
  status
)
select
  'Hyundai',
  'Tucson Limited AWD',
  2022,
  5450000,
  24200,
  'Petrol',
  'Automatic',
  'Silver',
  'Foreign Used',
  'Well-maintained 2022 Hyundai Tucson AWD crossover featuring leather seating, panoramic sunroof, full service history, and transparent Ethiopian Birr pricing.',
  array[
    'All-Wheel Drive (AWD)',
    'Panoramic Glass Sunroof',
    'Leather Interior & Heated Seats',
    'Blind-Spot Collision Warning',
    'LED Headlights & Alloy Wheels',
    'Ready for Ownership Transfer'
  ],
  array['/src/assets/images/hero_imported_car_1796492743094.jpg'],
  'available'
where not exists (
  select 1 from public.cars
  where make = 'Hyundai' and model = 'Tucson Limited AWD' and year = 2022
);

insert into public.cars (
  make,
  model,
  year,
  price,
  mileage,
  fuel_type,
  transmission,
  color,
  condition,
  description,
  features,
  images,
  status
)
select
  'Toyota',
  'Hilux Double Cab 4x4',
  2021,
  6900000,
  31500,
  'Diesel',
  'Automatic',
  'Charcoal Grey',
  'Foreign Used',
  'Heavy-duty 2021 Toyota Hilux 4x4 Double Cab Diesel built for city and highway reliability. Inspected chassis, strong suspension, and complete import paperwork included.',
  array[
    '2.8L Turbo Diesel 4x4 Drivetrain',
    'Rear Differential Lock',
    'Touchscreen Display & Bluetooth',
    'Side Steps & Bed Liner',
    'Heavy-Duty Suspension Inspection Passed',
    'Full Customs Duty Paid'
  ],
  array['/src/assets/images/sample_hilux_pickup_1796496803065.jpg'],
  'available'
where not exists (
  select 1 from public.cars
  where make = 'Toyota' and model = 'Hilux Double Cab 4x4' and year = 2021
);
