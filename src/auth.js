// Supabase sign-in and per-user lesson progress.
// The publishable key is safe in the browser; Row Level Security protects each user's rows.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://wtglxgvvevztyojgrxhd.supabase.co';
const SUPABASE_KEY = 'sb_publishable_mGP6poF5-EYcmrNXhphRvA_SmVoK7fO';
const table = 'lesson_progress';

const client = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

let user = null;
const listeners = new Set();
const notify = () => listeners.forEach(listener => listener(user));

const friendly = error => {
  const message = error?.message || String(error);
  if (/invalid login credentials/i.test(message)) return 'Email or password is incorrect.';
  if (/email not confirmed/i.test(message)) return 'Please confirm your email first, using the link we sent you.';
  if (/already registered/i.test(message)) return 'An account with this email already exists. Sign in instead.';
  if (/password should be at least/i.test(message)) return 'Password must be at least 6 characters.';
  return message;
};

async function loadProgress() {
  const { data, error } = await client.from(table).select('lesson_id');
  if (error) throw error;
  return data.map(row => row.lesson_id);
}

async function addLessons(ids) {
  if (!user || !ids.length) return;
  const rows = ids.map(lesson_id => ({ user_id: user.id, lesson_id }));
  const { error } = await client.from(table).upsert(rows, { onConflict: 'user_id,lesson_id', ignoreDuplicates: true });
  if (error) throw error;
}

async function setLesson(id, done) {
  if (!user) return;
  if (done) return addLessons([id]);
  const { error } = await client.from(table).delete().eq('user_id', user.id).eq('lesson_id', id);
  if (error) throw error;
}

async function signIn(email, password) {
  const { error } = await client.auth.signInWithPassword({ email, password });
  return error ? { error: friendly(error) } : { ok: true };
}

async function signUp(email, password) {
  const { data, error } = await client.auth.signUp({
    email, password, options: { emailRedirectTo: location.origin + location.pathname }
  });
  if (error) return { error: friendly(error) };
  return data.session ? { ok: true } : { ok: true, message: 'Account created. Check your email to confirm it, then sign in.' };
}

async function resetPassword(email) {
  const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
  return error ? { error: friendly(error) } : { ok: true, message: 'If that email has an account, a reset link is on its way.' };
}

async function signOut() {
  await client.auth.signOut();
}

client.auth.onAuthStateChange((_event, session) => {
  const next = session?.user || null;
  if (next?.id === user?.id) return;
  user = next;
  // Let Supabase finish its own callback before we query.
  setTimeout(notify, 0);
});

window.FullstackAuth = {
  get user() { return user; },
  onChange(listener) { listeners.add(listener); return () => listeners.delete(listener); },
  signIn, signUp, signOut, resetPassword, loadProgress, addLessons, setLesson
};
window.dispatchEvent(new Event('fullstack-auth-ready'));
