// =====================================================================
// Samra English Public Higher Secondary School - Online Exams
// SETTINGS FILE  (edit only the two lines marked  <-- CHANGE)
//
// Where to find them: Supabase Dashboard > Project Settings > API
//   SUPABASE_URL      = "Project URL"                     (https://xxxx.supabase.co)
//   SUPABASE_ANON_KEY = "anon public" key  (starts with eyJ...)
//                       OR the "publishable" key (starts with sb_publishable_...)
//
// WARNING: NEVER put the "service_role" or "secret" key here.
//          The anon/publishable key is safe to be public - the database
//          rules (RLS) are what protect your data.
// =====================================================================
window.APP_CONFIG = {
  SUPABASE_URL: "https://ttjnfxtwqaxoqjoqxqac.supabase.co",          // <-- CHANGE
  SUPABASE_ANON_KEY: "sb_publishable_G3hdY60pNEByy3MYdk7gIQ_As6fjez1", // <-- CHANGE

  // Students log in with a username. Behind the scenes it becomes
  // username@EMAIL_DOMAIN. Keep this as it is (do not change after
  // students are registered).
  EMAIL_DOMAIN: "samra-students.com",

  // Pass mark in percent (used for the Passed / Failed label)
  PASS_PERCENT: 40
};
