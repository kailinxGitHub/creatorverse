import { createClient } from '@supabase/supabase-js';

const URL = 'https://zhxbyzcflyzlbjkspeit.supabase.co';

const API_KEY = 'sb_publishable_IfMZbfRVY0OvDw3yRVEI-Q_p1uk-crf';

export const supabase = createClient(URL, API_KEY);

