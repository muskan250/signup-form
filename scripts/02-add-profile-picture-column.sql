-- Add profile_picture column to profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS profile_picture TEXT;

-- Update existing profiles to have a default profile picture
UPDATE profiles SET profile_picture = 'avatar-1' WHERE profile_picture IS NULL;
