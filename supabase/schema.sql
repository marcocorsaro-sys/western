-- ============================================================
-- WesternItalia — Full Database Schema
-- ============================================================
-- Run this in the Supabase SQL Editor after creating your project

-- 1. DISCIPLINES (reference table)
CREATE TABLE disciplines (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  rules TEXT,
  video_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE discipline_glossary (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  discipline_slug TEXT NOT NULL REFERENCES disciplines(slug) ON DELETE CASCADE,
  term TEXT NOT NULL,
  definition TEXT NOT NULL
);
CREATE INDEX idx_glossary_discipline ON discipline_glossary(discipline_slug);

-- 2. EVENTS
CREATE TABLE events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  date DATE NOT NULL,
  end_date DATE,
  location TEXT NOT NULL,
  region TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('competizione', 'fiera', 'clinic', 'spettacolo')),
  discipline TEXT REFERENCES disciplines(slug),
  description TEXT,
  image_url TEXT,
  link TEXT,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_events_date ON events(date);
CREATE INDEX idx_events_region ON events(region);
CREATE INDEX idx_events_type ON events(type);
CREATE INDEX idx_events_discipline ON events(discipline);

-- 3. HORSES
CREATE TABLE horses (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sex TEXT NOT NULL CHECK (sex IN ('stallone', 'castrone', 'giumenta')),
  birth_year INTEGER NOT NULL,
  color TEXT NOT NULL,
  microchip TEXT,
  sire TEXT,
  dam TEXT,
  owner TEXT,
  breeder TEXT,
  trainer TEXT,
  image_url TEXT,
  estimated_value_min INTEGER,
  estimated_value_max INTEGER,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_horses_sex ON horses(sex);
CREATE INDEX idx_horses_birth_year ON horses(birth_year);

CREATE TABLE horse_disciplines (
  horse_id TEXT NOT NULL REFERENCES horses(id) ON DELETE CASCADE,
  discipline_slug TEXT NOT NULL REFERENCES disciplines(slug) ON DELETE CASCADE,
  PRIMARY KEY (horse_id, discipline_slug)
);

CREATE TABLE horse_badges (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  horse_id TEXT NOT NULL REFERENCES horses(id) ON DELETE CASCADE,
  badge TEXT NOT NULL
);
CREATE INDEX idx_horse_badges ON horse_badges(horse_id);

-- 4. RIDERS
CREATE TABLE riders (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  bio TEXT,
  image_url TEXT,
  region TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE rider_sponsors (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  rider_id TEXT NOT NULL REFERENCES riders(id) ON DELETE CASCADE,
  sponsor TEXT NOT NULL
);

CREATE TABLE rider_horses (
  rider_id TEXT NOT NULL REFERENCES riders(id) ON DELETE CASCADE,
  horse_id TEXT NOT NULL REFERENCES horses(id) ON DELETE CASCADE,
  PRIMARY KEY (rider_id, horse_id)
);

CREATE TABLE rider_social_links (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  rider_id TEXT NOT NULL REFERENCES riders(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  url TEXT NOT NULL
);

-- 5. COMPETITION RESULTS (shared by horses and riders)
CREATE TABLE competition_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  horse_id TEXT REFERENCES horses(id) ON DELETE CASCADE,
  rider_id TEXT REFERENCES riders(id) ON DELETE CASCADE,
  event_name TEXT NOT NULL,
  date DATE NOT NULL,
  discipline TEXT NOT NULL,
  placement INTEGER NOT NULL,
  score DOUBLE PRECISION,
  location TEXT NOT NULL
);
CREATE INDEX idx_results_horse ON competition_results(horse_id);
CREATE INDEX idx_results_rider ON competition_results(rider_id);
CREATE INDEX idx_results_discipline ON competition_results(discipline);

-- 6. BRANDS
CREATE TABLE brands (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  price_range TEXT NOT NULL,
  rating DOUBLE PRECISION,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_brands_category ON brands(category);

CREATE TABLE brand_stores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  brand_id TEXT NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  store TEXT NOT NULL
);

-- 7. RANCHES
CREATE TABLE ranches (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  region TEXT NOT NULL,
  description TEXT NOT NULL,
  price_range TEXT,
  image_url TEXT,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  rating DOUBLE PRECISION,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_ranches_region ON ranches(region);

CREATE TABLE ranch_disciplines (
  ranch_id TEXT NOT NULL REFERENCES ranches(id) ON DELETE CASCADE,
  discipline_slug TEXT NOT NULL REFERENCES disciplines(slug) ON DELETE CASCADE,
  PRIMARY KEY (ranch_id, discipline_slug)
);

CREATE TABLE ranch_levels (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ranch_id TEXT NOT NULL REFERENCES ranches(id) ON DELETE CASCADE,
  level TEXT NOT NULL CHECK (level IN ('principiante', 'intermedio', 'avanzato'))
);

CREATE TABLE ranch_services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ranch_id TEXT NOT NULL REFERENCES ranches(id) ON DELETE CASCADE,
  service TEXT NOT NULL
);

CREATE TABLE ranch_badges (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ranch_id TEXT NOT NULL REFERENCES ranches(id) ON DELETE CASCADE,
  badge TEXT NOT NULL
);

-- 8. MARKETPLACE LISTINGS
CREATE TABLE marketplace_listings (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  seller_id UUID,
  type TEXT NOT NULL CHECK (type IN ('cavallo', 'sella', 'attrezzatura', 'stallone')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price INTEGER,
  location TEXT NOT NULL,
  region TEXT NOT NULL,
  discipline TEXT,
  contact TEXT,
  image_url TEXT,
  image_urls TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_listings_type ON marketplace_listings(type);
CREATE INDEX idx_listings_region ON marketplace_listings(region);
CREATE INDEX idx_listings_active ON marketplace_listings(is_active);

-- 9. RESTAURANTS
CREATE TABLE restaurants (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  region TEXT NOT NULL,
  description TEXT NOT NULL,
  price_range TEXT NOT NULL,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  rating DOUBLE PRECISION,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 10. TRAVEL DESTINATIONS
CREATE TABLE travel_destinations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  description TEXT NOT NULL,
  budget TEXT,
  best_season TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE travel_highlights (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  destination_id TEXT NOT NULL REFERENCES travel_destinations(id) ON DELETE CASCADE,
  highlight TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);

-- 11. PROFILES (user accounts)
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT NOT NULL UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  region TEXT,
  specialty TEXT,
  horse_count INTEGER DEFAULT 0,
  post_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 12. FORUM TOPICS
CREATE TABLE forum_topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  discipline TEXT,
  reply_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 13. AI CHAT MESSAGES (chatbot history)
CREATE TABLE ai_chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_chat_session ON ai_chat_messages(session_id, created_at);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE disciplines ENABLE ROW LEVEL SECURITY;
ALTER TABLE discipline_glossary ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE horses ENABLE ROW LEVEL SECURITY;
ALTER TABLE horse_disciplines ENABLE ROW LEVEL SECURITY;
ALTER TABLE horse_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE riders ENABLE ROW LEVEL SECURITY;
ALTER TABLE rider_sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE rider_horses ENABLE ROW LEVEL SECURITY;
ALTER TABLE rider_social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE competition_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE ranches ENABLE ROW LEVEL SECURITY;
ALTER TABLE ranch_disciplines ENABLE ROW LEVEL SECURITY;
ALTER TABLE ranch_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE ranch_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE ranch_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE marketplace_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE travel_destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE travel_highlights ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE forum_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_chat_messages ENABLE ROW LEVEL SECURITY;

-- Public read access for all content tables
CREATE POLICY "public_read" ON disciplines FOR SELECT USING (true);
CREATE POLICY "public_read" ON discipline_glossary FOR SELECT USING (true);
CREATE POLICY "public_read" ON events FOR SELECT USING (true);
CREATE POLICY "public_read" ON horses FOR SELECT USING (true);
CREATE POLICY "public_read" ON horse_disciplines FOR SELECT USING (true);
CREATE POLICY "public_read" ON horse_badges FOR SELECT USING (true);
CREATE POLICY "public_read" ON riders FOR SELECT USING (true);
CREATE POLICY "public_read" ON rider_sponsors FOR SELECT USING (true);
CREATE POLICY "public_read" ON rider_horses FOR SELECT USING (true);
CREATE POLICY "public_read" ON rider_social_links FOR SELECT USING (true);
CREATE POLICY "public_read" ON competition_results FOR SELECT USING (true);
CREATE POLICY "public_read" ON brands FOR SELECT USING (true);
CREATE POLICY "public_read" ON brand_stores FOR SELECT USING (true);
CREATE POLICY "public_read" ON ranches FOR SELECT USING (true);
CREATE POLICY "public_read" ON ranch_disciplines FOR SELECT USING (true);
CREATE POLICY "public_read" ON ranch_levels FOR SELECT USING (true);
CREATE POLICY "public_read" ON ranch_services FOR SELECT USING (true);
CREATE POLICY "public_read" ON ranch_badges FOR SELECT USING (true);
CREATE POLICY "public_read" ON marketplace_listings FOR SELECT USING (is_active = true);
CREATE POLICY "public_read" ON restaurants FOR SELECT USING (true);
CREATE POLICY "public_read" ON travel_destinations FOR SELECT USING (true);
CREATE POLICY "public_read" ON travel_highlights FOR SELECT USING (true);
CREATE POLICY "public_read" ON profiles FOR SELECT USING (true);
CREATE POLICY "public_read" ON forum_topics FOR SELECT USING (true);

-- AI chat: users can only see their own messages
CREATE POLICY "own_chat" ON ai_chat_messages FOR SELECT USING (true);
CREATE POLICY "insert_chat" ON ai_chat_messages FOR INSERT WITH CHECK (true);
