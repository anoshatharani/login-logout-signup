import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const supabaseurl = "https://pnelbjtmqmttlrtraiud.supabase.co"
const supabasekey = process.env.SUPABASE_KEY
const supabase = createClient(supabaseUrl, supabaseKey)
export default supabase