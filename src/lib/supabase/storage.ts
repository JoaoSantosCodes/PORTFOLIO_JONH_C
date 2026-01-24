/**
 * Supabase Storage
 * 
 * Storage utilities for images and media files.
 * 
 * Storage bucket expected: 'images' or 'media'
 */

import { getSupabaseClient, isSupabaseAvailable } from './client';
import { logError } from '@/lib/logger';

/**
 * Upload image to Supabase Storage
 */
export const uploadImageToSupabase = async (
  file: File,
  bucket: string = 'images'
): Promise<string | null> => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase not configured');
  }

  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `${Date.now()}-${fileName}`;

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      logError(error, { context: 'uploadImageToSupabase', bucket, filePath });
      return null;
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(data.path);

    return urlData.publicUrl;
  } catch (error) {
    logError(error as Error, { context: 'uploadImageToSupabase', bucket });
    return null;
  }
};

/**
 * Delete image from Supabase Storage
 */
export const deleteImageFromSupabase = async (
  filePath: string,
  bucket: string = 'images'
): Promise<boolean> => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return false;
  }

  try {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([filePath]);

    if (error) {
      logError(error, { context: 'deleteImageFromSupabase', bucket, filePath });
      return false;
    }

    return true;
  } catch (error) {
    logError(error as Error, { context: 'deleteImageFromSupabase', bucket, filePath });
    return false;
  }
};

/**
 * Get image URL from Supabase Storage
 */
export const getImageUrlFromSupabase = (
  filePath: string,
  bucket: string = 'images'
): string | null => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return null;
  }

  try {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return data.publicUrl;
  } catch (error) {
    logError(error as Error, { context: 'getImageUrlFromSupabase', bucket, filePath });
    return null;
  }
};

/**
 * List images from Supabase Storage
 */
export const listImagesFromSupabase = async (
  bucket: string = 'images',
  limit: number = 100
): Promise<Array<{ name: string; url: string; size: number; created_at: string }>> => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return [];
  }

  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list('', {
        limit,
        sortBy: { column: 'created_at', order: 'desc' },
      });

    if (error) {
      logError(error, { context: 'listImagesFromSupabase', bucket });
      return [];
    }

    return (data || []).map((file) => ({
      name: file.name,
      url: getImageUrlFromSupabase(file.name, bucket) || '',
      size: file.metadata?.size || 0,
      created_at: file.created_at || new Date().toISOString(),
    }));
  } catch (error) {
    logError(error as Error, { context: 'listImagesFromSupabase', bucket });
    return [];
  }
};
