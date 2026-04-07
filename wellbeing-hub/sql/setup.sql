-- ============================================================
-- WELLBEING HUB — SUPABASE DATABASE SETUP
-- Run this in: Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- Enable UUID extension (usually already enabled on Supabase)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- ============================================================
-- TABLE: bookings
-- ============================================================
CREATE TABLE IF NOT EXISTS bookings (
  id         UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  name       TEXT        NOT NULL,
  email      TEXT        NOT NULL,
  service    TEXT        NOT NULL,
  date       DATE        NOT NULL,
  time       TEXT        NOT NULL,
  notes      TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT bookings_unique_slot UNIQUE (date, time)
);

-- Index for fast availability lookups (loadBookedSlots queries by date)
CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings (date);
CREATE INDEX IF NOT EXISTS idx_bookings_date_time ON bookings (date, time);

-- Enable Row Level Security
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Allow anyone to INSERT a booking (public booking form)
CREATE POLICY "allow_insert_bookings"
  ON bookings
  FOR INSERT
  WITH CHECK (true);

-- Allow anyone to SELECT bookings (needed to check slot availability)
-- NOTE: for production, restrict this to authenticated users or a service role
CREATE POLICY "allow_select_bookings"
  ON bookings
  FOR SELECT
  USING (true);


-- ============================================================
-- TABLE: contact_messages
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id         UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  name       TEXT        NOT NULL,
  email      TEXT        NOT NULL,
  subject    TEXT,
  message    TEXT        NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit a contact message
CREATE POLICY "allow_insert_contact"
  ON contact_messages
  FOR INSERT
  WITH CHECK (true);


-- ============================================================
-- VERIFY (optional check queries)
-- ============================================================
-- SELECT * FROM bookings ORDER BY created_at DESC LIMIT 20;
-- SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 20;
