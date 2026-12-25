// TrustLink Supabase connection

const SUPABASE_URL = "https://lxnvsolcyropdsnvhbqw.supabase.co/rest/v1/";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_sHN5cpxDLca6RZUVpKn_GA_irkc8EfH";

const { createClient } = window.supabase;

window.supabaseClient = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("TrustLink Supabase connection initialized.");
