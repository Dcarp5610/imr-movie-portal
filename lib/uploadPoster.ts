/*
 * File: lib/uploadPoster.ts
 * Name: Daniel Carpintero
 * Date: 2026-12-01
 * Description: Provides a reusable function for uploading movie poster
 * images to Supabase Storage and retrieving their public URLs.
 * Input: An image file selected by the user.
 * Processing: Generates a unique filename, uploads the image, and retrieves
 * its public URL.
 * Output: The public URL of the uploaded poster image.
 */

import { supabase } from './supabase';

export async function uploadPoster(file: File): Promise<string> {
  const fileExtension = file.name.split('.').pop() || 'jpg';
  const fileName = `${Date.now()}.${fileExtension}`;

  const { error } = await supabase.storage
    .from('movie-posters')
    .upload(fileName, file);

  if (error) {
    throw new Error(`Poster upload failed: ${error.message}`);
  }

  const { data } = supabase.storage
    .from('movie-posters')
    .getPublicUrl(fileName);

  return data.publicUrl;
}