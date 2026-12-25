import { createClient } from
    'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://ntookomjolqjtfxpccjm.supabase.co';

const SUPABASE_KEY = 'sb_publishable_uUHJ6PA2hONX8J3-WpFFLw_BeKA1XFL';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);