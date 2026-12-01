// Gaelion configuration.
//
// Crowd rarity (optional): paste your Supabase project URL and its
// publishable/anon key below. Leave them blank and the game uses the
// hand-written tiers in prompts.js. See README.md for setup.
// The anon/publishable key is meant to be public; never put the
// service_role / secret key here.

export const CONFIG = {
  name: 'Gaelion',
  supabaseUrl: '',      // e.g. 'https://abcdefgh.supabase.co'
  supabaseAnonKey: '',  // e.g. 'sb_publishable_...' or the legacy anon JWT
  minCrowd: 30,         // answers needed on a prompt before crowd rarity replaces the hand-written tier
  shareUrl: '',         // optional; defaults to the page's own URL
};
