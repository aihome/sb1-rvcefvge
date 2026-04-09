/*
  # Create Worker Registrations Table

  1. New Tables
    - `worker_registrations`
      - `id` (uuid, primary key)
      - `name` (text, required) - Full name of applicant
      - `phone` (text, required) - Phone number
      - `email` (text, unique, required) - Email address
      - `address` (text, required) - Home address
      - `created_at` (timestamptz) - Submission timestamp

  2. Security
    - Enable RLS on `worker_registrations` table
    - Add policy for anyone to insert (public registration form)
    - No read policy for public (data is private)
*/

CREATE TABLE IF NOT EXISTS worker_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text UNIQUE NOT NULL,
  address text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE worker_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a registration"
  ON worker_registrations
  FOR INSERT
  TO anon
  WITH CHECK (true);
