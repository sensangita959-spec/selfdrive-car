-- ============================================================================
-- AURELIA MOTORS — Sample Inventory Seed Data (DEMO DATA)
-- Run AFTER schema.sql in Supabase SQL Editor to populate initial vehicles.
-- ============================================================================

with inserted_cars as (
  insert into public.cars (
    slug, brand, name, model, year, price, currency,
    fuel_type, transmission, mileage, mileage_unit,
    engine_capacity, seating_capacity,
    exterior_details, interior_details, description,
    status, is_featured, is_visible
  )
  values
    (
      'porsche-911-turbo-s-2024',
      'Porsche',
      'Porsche 911 Turbo S',
      '992 Coupe PDK',
      2024,
      248500,
      'USD',
      'Petrol',
      '8-Speed PDK Automatic',
      1850,
      'km',
      '3.7L Twin-Turbo Flat-6 (640 HP)',
      4,
      'Chalk Metallic finish, 20"/21" 911 Turbo S Exclusive Design wheels in Satin Black, Carbon Fiber Roof, Matrix LED Headlights in Black, Porsche Ceramic Composite Brakes (PCCB).',
      'Two-Tone Club Leather in Truffle Brown & Black, 18-Way Adaptive Sport Seats Plus, Matte Carbon Fiber Interior Trim, Burmester High-End Surround Sound, Sport Chrono Stopwatch.',
      'An impeccably specified 2024 Porsche 911 Turbo S with full paint protection film and complete Porsche dealer service documentation. Delivers blistering 0-60 mph performance in 2.6 seconds paired with effortless grand touring comfort.',
      'AVAILABLE',
      true,
      true
    ),
    (
      'mercedes-amg-gt-63-2024',
      'Mercedes-AMG',
      'Mercedes-AMG GT 63 S',
      '4MATIC+ Coupe',
      2024,
      196000,
      'USD',
      'Petrol',
      '9-Speed AMG SPEEDSHIFT MCT',
      3200,
      'km',
      '4.0L Handcrafted Biturbo V8 (630 HP)',
      4,
      'Designo Selenite Grey Magno matte finish, AMG Aerodynamics Package, 21" AMG Forged Cross-Spoke Satin Black wheels, Panoramic Glass Roof, Active Rear-Axle Steering.',
      'Exclusive Black Nappa Leather with Gold contrast diamond stitching, AMG Performance Steering Wheel in DINAMICA, MBUX Dual Widescreen Cockpit, Burmester 3D Surround Audio.',
      'Handcrafted in Affalterbach under the "One Man, One Engine" philosophy. This 2024 AMG GT 63 S combines aggressive sculpted proportions with commanding V8 authority and bespoke cockpit craftsmanship.',
      'AVAILABLE',
      true,
      true
    ),
    (
      'porsche-911-gt3-rs-2025',
      'Porsche',
      'Porsche 911 GT3 RS',
      'Weissach Package',
      2025,
      318000,
      'USD',
      'Petrol',
      '7-Speed PDK Motorsport',
      480,
      'km',
      '4.0L Naturally Aspirated Flat-6 (518 HP)',
      2,
      'Obsidian Black Metallic with exposed Satin Carbon Weissach Package, Forged Magnesium Wheels, Active DRS Swan-Neck Rear Wing, Front Axle Lift System.',
      'Full Carbon Bucket Seats in Black Leather & Race-Tex, Deviated Gold Stitching, Chrono Package with Lap Trigger Prep, Carbon Fiber Roll Cage.',
      'Delivery-mileage Weissach-equipped 911 GT3 RS finished in menacing Obsidian Black. Engineered directly from Porsche Motorsport aerodynamics for unrivaled track precision and collector prestige.',
      'AVAILABLE',
      true,
      true
    ),
    (
      'mercedes-amg-gt-black-series-2023',
      'Mercedes-AMG',
      'Mercedes-AMG GT Coupe',
      'Night Edition',
      2023,
      168500,
      'USD',
      'Hybrid',
      '9-Speed AMG SPEEDSHIFT',
      5900,
      'km',
      '4.0L V8 Biturbo EQ Boost (577 HP)',
      2,
      'Graphite Grey Magno, AMG Night Package II, Carbon Ceramic Braking System, Active Air Control System, Adaptive Multibeam LED.',
      'Espresso & Obsidian Nappa Leather, Carbon Fiber Center Console, Burmester High-End Audio, Heated & Ventilated AMG Performance Seats.',
      'Curated Mercedes-AMG GT Night Edition presenting in museum-grade condition with complete factory maintenance records and full front-end PPF.',
      'SOLD',
      false,
      true
    ),
    (
      'porsche-911-carrera-gts-2024',
      'Porsche',
      'Porsche 911 Carrera GTS',
      'T-Hybrid Coupe',
      2024,
      184000,
      'USD',
      'Hybrid',
      '8-Speed PDK Automatic',
      1150,
      'km',
      '3.6L eTurbo Flat-6 Hybrid (532 HP)',
      4,
      'Chalk Grey Metallic, Center-Lock Spyder RS Wheels in Satin Black, SportDesign Package, Tinted HD-Matrix LED Headlights.',
      'Saddle Brown Club Leather & Race-Tex Accents, GT Sport Steering Wheel, BOSE Surround Sound System, Surround View ParkAssist.',
      'Currently undergoing our 180-point Aurelia Master Technician certification and bespoke ceramic detailing prior to final showroom release.',
      'NOT AVAILABLE',
      false,
      true
    )
  on conflict (slug) do nothing
  returning id, slug
)
insert into public.car_images (car_id, image_url, alt_text, is_cover, sort_order)
select c.id, v.image_url, v.alt_text, v.is_cover, v.sort_order
from inserted_cars c
join (
  values
    ('porsche-911-turbo-s-2024', '/images/car-porsche-1.jpg', 'Porsche 911 Turbo S Chalk Metallic exterior', true, 0),
    ('porsche-911-turbo-s-2024', '/images/car-porsche-interior.jpg', 'Porsche 911 Turbo S Saddle Brown leather cockpit', false, 1),
    ('porsche-911-turbo-s-2024', '/images/showroom-interior.jpg', 'Aurelia Motors private showroom gallery', false, 2),
    ('mercedes-amg-gt-63-2024', '/images/car-mercedes-1.jpg', 'Mercedes-AMG GT 63 S Satin Grey exterior', true, 0),
    ('mercedes-amg-gt-63-2024', '/images/car-mercedes-interior.jpg', 'Mercedes-AMG GT 63 S Nappa leather interior', false, 1),
    ('mercedes-amg-gt-63-2024', '/images/showroom-interior.jpg', 'Showroom presentation lounge', false, 2),
    ('porsche-911-gt3-rs-2025', '/images/hero-car.jpg', 'Porsche 911 GT3 RS Obsidian Black showroom view', true, 0),
    ('porsche-911-gt3-rs-2025', '/images/car-porsche-interior.jpg', 'Porsche 911 GT3 RS cockpit interior', false, 1),
    ('mercedes-amg-gt-black-series-2023', '/images/car-mercedes-1.jpg', 'Mercedes-AMG GT Night Edition exterior', true, 0),
    ('mercedes-amg-gt-black-series-2023', '/images/car-mercedes-interior.jpg', 'Mercedes-AMG GT Night Edition interior', false, 1),
    ('porsche-911-carrera-gts-2024', '/images/car-porsche-1.jpg', 'Porsche 911 Carrera GTS exterior', true, 0),
    ('porsche-911-carrera-gts-2024', '/images/car-porsche-interior.jpg', 'Porsche 911 Carrera GTS interior', false, 1)
) as v(slug, image_url, alt_text, is_cover, sort_order)
on c.slug = v.slug;
