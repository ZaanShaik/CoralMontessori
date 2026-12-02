/* Creates the connection to the backend, or leaves it empty if config.js is not filled in yet. */
window.coralDB = (function(){
  var c = window.CORAL_SUPABASE || {};
  if (!window.supabase || !c.url || !c.anonKey || /PASTE/.test(c.url + c.anonKey)) return null;
  return window.supabase.createClient(c.url, c.anonKey);
})();
