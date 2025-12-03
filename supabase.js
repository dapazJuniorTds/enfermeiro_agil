// supabase.js
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

export const SUPABASE_URL = "https://bybgvuxcfzklqegvwcpy.supabase.co";
export const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5Ymd2dXhjZnprbHFlZ3Z3Y3B5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3OTcwMjIsImV4cCI6MjA4MDM3MzAyMn0.WMEM_fzFKc4XgIBFtQdDFk6LwgPQ95M3UUZke9TCg1E";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
