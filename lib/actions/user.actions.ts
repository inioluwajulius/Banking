'use server';

import { createClient } from '@/lib/server';
import { revalidatePath } from 'next/cache';

const parseStringify = (value: any) => JSON.parse(JSON.stringify(value));

export const signIn = async ({ email, password }: signInProps) => {
  try {
    const supabase = await createClient();
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    
    return parseStringify(data.user);
  } catch (error) {
    console.error('Error signing in:', error);
    throw error;
  }
}

export const signUp = async ({ password, ...userData }: SignUpParams) => {
  try {
    const supabase = await createClient();

    // 1. Create Supabase Auth User
    const { data, error } = await supabase.auth.signUp({
      email: userData.email,
      password: password,
      options: {
        data: {
          first_name: userData.firstName,
          last_name: userData.lastName,
        }
      }
    });

    if (error) throw error;
    if (!data.user) throw new Error("User creation failed.");

    // 2. Add to public.users table (if not handled by Supabase trigger automatically)
    // Note: The provided SQL schema does NOT contain a trigger, so we must insert it.
    const { error: dbError } = await supabase
      .from('users')
      .insert({
        id: data.user.id,
        email: userData.email,
        first_name: userData.firstName,
        last_name: userData.lastName,
        address1: userData.address1,
        city: userData.city,
        state: userData.state,
        postal_code: userData.postalCode,
        date_of_birth: userData.dateOfBirth,
        ssn: userData.ssn,
      });

    if (dbError) throw dbError;

    // TODO: Create Dwolla Customer

    return parseStringify(data.user);
  } catch (error) {
    console.error('Error signing up:', error);
    throw error;
  }
}

export async function getLoggedInUser() {
  try {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { data: userProfile, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) throw error;

    return parseStringify(userProfile);
  } catch (error) {
    return null;
  }
}

export const logoutAccount = async () => {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
    revalidatePath('/');
  } catch (error) {
    return null;
  }
}
