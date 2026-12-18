// Login session value. The cookie holds a hash that only the server can work
// out (it mixes in the password and the server-only Supabase key), so a cookie
// someone makes up by hand is rejected.
export async function sessionToken(): Promise<string> {
    const data = new TextEncoder().encode(
        `${process.env.APP_USER}:${process.env.APP_PASSWORD}:${process.env.SUPABASE_SERVICE_ROLE_KEY}`
    );
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
}

export async function isAuthed(value: string | undefined): Promise<boolean> {
    if (!value) return false;
    return value === (await sessionToken());
}
