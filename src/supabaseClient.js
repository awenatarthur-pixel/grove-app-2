import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// TEMPORARY DEBUG: shows problems on screen (there is no Mac to inspect the phone with).
function banner(text, bad) {
  try {
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:2147483647;padding:calc(env(safe-area-inset-top,0px) + 6px) 10px 6px;font:12px/1.35 monospace;white-space:pre-wrap;word-break:break-word;' + (bad ? 'background:#fff;color:#c00;border-bottom:3px solid #c00;' : 'background:#1f6b3f;color:#fff;');
    el.textContent = text;
    (document.body || document.documentElement).appendChild(el);
    if (!bad) setTimeout(() => el.remove(), 6000);
  } catch (e) {}
}
if (typeof window !== 'undefined') {
  window.addEventListener('error', (e) => banner('Error: ' + (e.message || e.error) + (e.filename ? '\n' + e.filename + ':' + e.lineno : ''), true));
  window.addEventListener('unhandledrejection', (e) => banner('Promise error: ' + (e.reason && (e.reason.message || e.reason)), true));
}

let client;
try {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase settings. URL: ' + (supabaseUrl ? 'ok' : 'MISSING') + ', key: ' + (supabaseAnonKey ? 'ok' : 'MISSING'));
  }
  client = createClient(supabaseUrl, supabaseAnonKey);
  banner('Grove debug: Supabase URL ok, key ok', false);
} catch (err) {
  banner(String(err && err.message ? err.message : err), true);
  client = createClient('https://placeholder.supabase.co', 'placeholder-key');
}

export const supabase = client;
