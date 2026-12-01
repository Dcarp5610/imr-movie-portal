/*
 * Description: This file provides a reusable function for uploading movie
 * poster images to Supabase Storage. It accepts an image file, generates
 * a unique file name, and uploads the image to the movie-posters bucket.
 * After a successful upload, it retrieves and returns the public image URL.
 * Input: An image file selected by the user.
 * Processing: Generates a unique filename and uploads the image to Supabase.
 * Output: The public URL of the uploaded poster image.
 */

// Import the shared Supabase client
import { supabase } from './supabase';

// Upload a movie poster to Supabase Storage
export async function uploadPoster(file) {
  // Generate a unique filename
  const fileExtension = file.name.split('.').pop();
  const fileName = `${Date.now()}.${fileExtension}`;

  // Upload the image to the movie-posters bucket
  const { error } = await supabase.storage
    .from('movie-posters')
    .upload(fileName, file);

  // Handle upload errors
  if (error) {
    throw new Error(`Poster upload failed: ${error.message}`);
  }

  // Retrieve the public URL of the uploaded image
  const { data } = supabase.storage
    .from('movie-posters')
    .getPublicUrl(fileName);

  // Return the public poster URL
  return data.publicUrl;
}