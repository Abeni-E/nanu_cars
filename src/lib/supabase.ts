import {createClient, type SupabaseClient} from '@supabase/supabase-js';
import type {Car, CarInput, CarStatus, Inquiry, InquiryWithCar} from '../types/database';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '';
const supabaseAnonKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? '';

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const isSupabaseConfigured =
  Boolean(supabaseUrl) && Boolean(supabaseAnonKey) && isValidHttpUrl(supabaseUrl);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;

export const CAR_IMAGES_BUCKET = 'car-images';

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);
const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB

function getClient(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment variables.',
    );
  }
  return supabase;
}

function normalizeCar(row: Record<string, unknown>): Car {
  return {
    id: String(row.id),
    make: String(row.make ?? ''),
    model: String(row.model ?? ''),
    year: Number(row.year ?? 0),
    price: Number(row.price ?? 0),
    mileage: Number(row.mileage ?? 0),
    fuel_type: String(row.fuel_type ?? ''),
    transmission: String(row.transmission ?? ''),
    color: String(row.color ?? ''),
    condition: String(row.condition ?? ''),
    description: String(row.description ?? ''),
    features: Array.isArray(row.features) ? row.features.map(String) : [],
    images: Array.isArray(row.images) ? row.images.map(String) : [],
    status: row.status === 'sold' ? 'sold' : 'available',
    created_at: String(row.created_at ?? ''),
  };
}

export async function fetchAvailableCars(limit?: number): Promise<Car[]> {
  const client = getClient();
  let query = client
    .from('cars')
    .select('*')
    .eq('status', 'available')
    .order('created_at', {ascending: false});

  if (typeof limit === 'number' && limit > 0) {
    query = query.limit(limit);
  }

  const {data, error} = await query;
  if (error) {
    throw new Error(error.message);
  }
  return (data ?? []).map((row) => normalizeCar(row as Record<string, unknown>));
}

export async function fetchCarById(id: string): Promise<Car | null> {
  const client = getClient();
  const {data, error} = await client.from('cars').select('*').eq('id', id).maybeSingle();
  if (error) {
    throw new Error(error.message);
  }
  return data ? normalizeCar(data as Record<string, unknown>) : null;
}

export async function submitInquiry(payload: {
  car_id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
}): Promise<Inquiry> {
  const client = getClient();
  const {data, error} = await client
    .from('inquiries')
    .insert({
      car_id: payload.car_id,
      name: payload.name.trim(),
      phone: payload.phone.trim(),
      email: payload.email.trim(),
      message: payload.message.trim(),
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return data as Inquiry;
}

// --- Admin Queries (Authenticated) ---

export async function fetchAllCarsAdmin(): Promise<Car[]> {
  const client = getClient();
  const {data, error} = await client
    .from('cars')
    .select('*')
    .order('created_at', {ascending: false});

  if (error) {
    throw new Error(error.message);
  }
  return (data ?? []).map((row) => normalizeCar(row as Record<string, unknown>));
}

export async function createCarAdmin(input: CarInput): Promise<Car> {
  const client = getClient();
  const {data, error} = await client
    .from('cars')
    .insert({
      ...input,
      make: input.make.trim(),
      model: input.model.trim(),
      color: input.color.trim(),
      description: input.description.trim(),
      features: input.features.map((f) => f.trim()).filter(Boolean),
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return normalizeCar(data as Record<string, unknown>);
}

export async function updateCarAdmin(id: string, input: Partial<CarInput>): Promise<Car> {
  const client = getClient();
  const {data, error} = await client
    .from('cars')
    .update({
      ...input,
      ...(input.make !== undefined ? {make: input.make.trim()} : {}),
      ...(input.model !== undefined ? {model: input.model.trim()} : {}),
      ...(input.color !== undefined ? {color: input.color.trim()} : {}),
      ...(input.description !== undefined ? {description: input.description.trim()} : {}),
      ...(input.features !== undefined
        ? {features: input.features.map((f) => f.trim()).filter(Boolean)}
        : {}),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return normalizeCar(data as Record<string, unknown>);
}

export async function updateCarStatusAdmin(id: string, status: CarStatus): Promise<Car> {
  return updateCarAdmin(id, {status});
}

export async function deleteCarAdmin(id: string): Promise<void> {
  const client = getClient();
  const {error} = await client.from('cars').delete().eq('id', id);
  if (error) {
    throw new Error(error.message);
  }
}

export async function fetchInquiriesAdmin(): Promise<InquiryWithCar[]> {
  const client = getClient();
  const {data, error} = await client
    .from('inquiries')
    .select('*, cars(id, make, model, year)')
    .order('created_at', {ascending: false});

  if (error) {
    throw new Error(error.message);
  }
  return (data ?? []) as InquiryWithCar[];
}

export async function uploadCarImages(files: File[]): Promise<string[]> {
  const client = getClient();
  const uploadedUrls: string[] = [];

  for (const file of files) {
    if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
      throw new Error(
        `Unsupported file type for "${file.name}". Please upload JPEG, PNG, WebP, or AVIF images.`,
      );
    }
    if (file.size > MAX_IMAGE_BYTES) {
      throw new Error(`"${file.name}" exceeds the 10 MB size limit.`);
    }

    const rawExt = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
    const safeExt = /^[a-z0-9]+$/.test(rawExt) ? rawExt : 'jpg';
    const uniqueName =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const filePath = `cars/${uniqueName}.${safeExt}`;

    const {error: uploadError} = await client.storage
      .from(CAR_IMAGES_BUCKET)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) {
      throw new Error(`Failed to upload "${file.name}": ${uploadError.message}`);
    }

    const {data} = client.storage.from(CAR_IMAGES_BUCKET).getPublicUrl(filePath);
    if (data?.publicUrl) {
      uploadedUrls.push(data.publicUrl);
    }
  }

  return uploadedUrls;
}
