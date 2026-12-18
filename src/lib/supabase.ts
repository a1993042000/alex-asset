import { createClient } from '@supabase/supabase-js';

// Server-only client. It uses the secret key, which bypasses RLS, so never
// import this file from a 'use client' component.
export function makeServerClient() {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!,
        { auth: { persistSession: false, autoRefreshToken: false } }
    );
}
