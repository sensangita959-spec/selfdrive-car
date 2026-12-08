-- ============================================================================
-- PRIME MOTORS — Showroom Vehicles Seed Data
-- Run AFTER schema.sql in Supabase SQL Editor if you want to seed the 5 real vehicles.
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
      'tata-nexon-sunroof',
      'Tata',
      'Tata Nexon',
      'Sunroof Variant',
      2024,
      0,
      'INR',
      'Petrol',
      'Manual / Automatic',
      0,
      'km',
      '',
      5,
      'White exterior finish, factory electric sunroof, signature LED DRLs, alloy wheels, and clean body lines.',
      '',
      'Tata Nexon Sunroof variant finished in clean white, featuring a commanding SUV stance and factory electric sunroof. Inspect every angle in the verified showroom gallery or enquire directly via WhatsApp.',
      'AVAILABLE',
      true,
      true
    ),
    (
      'hyundai-i20-active-sport-top-model',
      'Hyundai',
      'Hyundai i20 Active Sport',
      'Top Model',
      2024,
      0,
      'INR',
      'Petrol',
      'Manual',
      0,
      'km',
      '',
      5,
      'Sporty crossover cladding, silver roof rails, machine-cut alloy wheels, projector headlamps, and rear spoiler.',
      '',
      'Hyundai i20 Active Sport Top Model featuring rugged crossover body cladding, roof rails, alloy wheels, and a sporty metallic finish.',
      'AVAILABLE',
      true,
      true
    ),
    (
      'hyundai-i20-asta',
      'Hyundai',
      'Hyundai i20 Asta',
      'Asta',
      2024,
      0,
      'INR',
      'Petrol',
      'Manual',
      0,
      'km',
      '',
      5,
      'Pearl white exterior, cascading honeycomb grille, swept-back headlamps, and clean bodywork.',
      '',
      'Hyundai i20 Asta in crisp white, offering refined hatchback comfort, sharp styling, and practical everyday usability.',
      'AVAILABLE',
      true,
      true
    ),
    (
      'renault-kwid',
      'Renault',
      'Renault Kwid',
      'Kwid',
      2024,
      0,
      'INR',
      'Petrol',
      'Manual',
      0,
      'km',
      '',
      5,
      'Metallic teal blue finish, split headlamp grille design, silver wing mirror caps, and protective wheel arch cladding.',
      '',
      'Renault Kwid finished in metallic teal blue with SUV-inspired front styling, high ground clearance, and compact city agility.',
      'AVAILABLE',
      true,
      true
    ),
    (
      'tata-punch',
      'Tata',
      'Tata Punch',
      'Punch',
      2024,
      0,
      'INR',
      'Petrol',
      'Manual',
      0,
      'km',
      '',
      5,
      'Daytona Grey finish, split LED DRL signature, muscular front bumper cladding, and roof rails.',
      '',
      'Tata Punch micro-SUV in Daytona Grey featuring bold front fascia, elevated seating position, and five verified showroom photographs.',
      'AVAILABLE',
      true,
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
    ('tata-nexon-sunroof', '/images/Nexon/Sunlit White Tata Nexon Front View.png', 'Tata Nexon Sunroof Front View', true, 0),
    ('tata-nexon-sunroof', '/images/Nexon/WhatsApp Image 2026-12-08 at 7.13.16 PM.jpeg', 'Tata Nexon Sunroof Photo 2', false, 1),
    ('tata-nexon-sunroof', '/images/Nexon/WhatsApp Image 2026-12-08 at 7.15.10 PM.jpeg', 'Tata Nexon Sunroof Photo 3', false, 2),
    ('tata-nexon-sunroof', '/images/Nexon/WhatsApp Image 2026-12-08 at 7.20.39 PM.jpeg', 'Tata Nexon Sunroof Photo 4', false, 3),
    ('tata-nexon-sunroof', '/images/Nexon/WhatsApp Image 2026-12-08 at 7.20.40 PM.jpeg', 'Tata Nexon Sunroof Photo 5', false, 4),
    ('hyundai-i20-active-sport-top-model', '/images/Hundai I-20/WhatsApp Image 2026-12-08 at 7.43.42 PM.jpeg', 'Hyundai i20 Active Sport Top Model Photo 1', true, 0),
    ('hyundai-i20-active-sport-top-model', '/images/Hundai I-20/WhatsApp Image 2026-12-08 at 7.52.45 PM.jpeg', 'Hyundai i20 Active Sport Top Model Photo 2', false, 1),
    ('hyundai-i20-active-sport-top-model', '/images/Hundai I-20/WhatsApp Image 2026-12-08 at 7.59.03 PM.jpeg', 'Hyundai i20 Active Sport Top Model Photo 3', false, 2),
    ('hyundai-i20-active-sport-top-model', '/images/Hundai I-20/WhatsApp Image 2026-12-08 at 7.59.04 PM.jpeg', 'Hyundai i20 Active Sport Top Model Photo 4', false, 3),
    ('hyundai-i20-asta', '/images/hubdai I-20 (white)/WhatsApp Image 2026-12-08 at 9.20.41 PM.jpeg', 'Hyundai i20 Asta Photo 1', true, 0),
    ('hyundai-i20-asta', '/images/hubdai I-20 (white)/WhatsApp Image 2026-12-08 at 9.22.03 PM.jpeg', 'Hyundai i20 Asta Photo 2', false, 1),
    ('hyundai-i20-asta', '/images/hubdai I-20 (white)/WhatsApp Image 2026-12-08 at 9.23.35 PM.jpeg', 'Hyundai i20 Asta Photo 3', false, 2),
    ('renault-kwid', '/images/Quite/WhatsApp Image 2026-12-08 at 9.18.51 PM.jpeg', 'Renault Kwid Photo 1', true, 0),
    ('renault-kwid', '/images/Quite/WhatsApp Image 2026-12-08 at 9.18.53 PM.jpeg', 'Renault Kwid Photo 2', false, 1),
    ('tata-punch', '/images/tata-punch/WhatsApp Image 2026-12-08 at 7.34.08 PM.jpeg', 'Tata Punch Photo 1', true, 0),
    ('tata-punch', '/images/tata-punch/WhatsApp Image 2026-12-08 at 7.34.38 PM.jpeg', 'Tata Punch Photo 2', false, 1),
    ('tata-punch', '/images/tata-punch/WhatsApp Image 2026-12-08 at 7.35.43 PM.jpeg', 'Tata Punch Photo 3', false, 2),
    ('tata-punch', '/images/tata-punch/WhatsApp Image 2026-12-08 at 7.36.37 PM.jpeg', 'Tata Punch Photo 4', false, 3),
    ('tata-punch', '/images/tata-punch/WhatsApp Image 2026-12-08 at 7.40.50 PM.jpeg', 'Tata Punch Photo 5', false, 4)
) as v(slug, image_url, alt_text, is_cover, sort_order)
on c.slug = v.slug;
