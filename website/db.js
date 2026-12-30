/* ===================== the data layer =====================
   The app keeps everything in one `state` object and every page renders from
   it. Rather than rewrite those pages, this file fills `state` from Supabase on
   load and pushes changes back on save, so the feed, profile, sessions, search
   and messages keep working untouched.

   The key below is meant to be public. It identifies the project, not the
   person, and it is in the published JavaScript of a public repository by
   design. What actually protects the data is Row Level Security: rules in the
   database that decide, per row, what the signed-in person may read or write.
   If RLS is ever switched off for a table, this key stops being safe. */
const SUPABASE_URL = 'https://eohnjymuirxhkjqghumo.supabase.co';
const SUPABASE_KEY = 'sb_publishable_03rO0S5GYdP843tBt1mRwQ_C3Vd2PHV';

let sbClient = null;
/* The library is loaded from a CDN, so it can be absent — on a slow network, a
   blocked script, or offline. Everything here returns null rather than throwing
   in that case, and the app falls back to its local behaviour. */
function db(){
  if (sbClient) return sbClient;
  const lib = window.supabase;
  if (!lib || typeof lib.createClient !== 'function') return null;
  sbClient = lib.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  return sbClient;
}

/* Every UPDATE and DELETE goes through written(). Row-level security does not
   refuse an update or delete it does not permit: the policy filters the row out,
   nothing matches, and Supabase reports success. So ask for the rows back and
   treat none as the failure it is. Inserts are different, a refused insert
   raises an error, so they do not need this. tools/check.rb fails the build on
   any update or delete in this file that does not go through here. */
async function written(query, failMessage){
  const { data, error } = await query.select();
  if (error) return { error };
  if (!data || !data.length) return { error: { message: failMessage || 'That could not be saved.', code: 'NO_ROWS' } };
  return { data };
}
const dbReady = () => !!db();

/* A read-only check that the project answers and that the tables are there.
   Used while wiring this up; it writes nothing. */
async function dbCheck(){
  const c = db();
  if (!c) return { ok:false, why:'the Supabase library did not load' };
  const out = { ok:true, tables:{}, session:null };
  for (const t of ['profiles','studios','sessions','plans','connections','messages','reports','session_tags','saved_studios']) {
    const { error } = await c.from(t).select('*', { count:'exact', head:true });
    out.tables[t] = error ? `${error.code||'err'}: ${error.message}` : 'reachable';
  }
  const { data } = await c.auth.getSession();
  out.session = data?.session ? data.session.user.email : 'signed out';
  return out;
}

/* ===================== accounts =====================
   Who is signed in, according to Supabase rather than according to this
   browser's localStorage. `authUser` is the single source of truth; the app's
   `state.profile` is filled from the database once that exists. */
let authUser = null;

/* Confirmation links come back as #access_token=… in the URL fragment, which is
   also where this app keeps its routes. Supabase reads the fragment, and then
   this clears it so the router does not try to treat a token as a page. */
function dbClaimUrlSession(){
  const h = location.hash || '';
  if (/access_token=|error_description=|type=recovery/.test(h)) {
    const failed = /error/.test(h);
    history.replaceState(null, '', location.pathname + location.search);
    return failed ? 'error' : (/type=recovery/.test(h) ? 'recovery' : 'claimed');
  }
  return null;
}

async function dbBoot(){
  const c = db();
  if (!c) return null;
  const claim = dbClaimUrlSession();
  /* The community is closed. A session in this browser now belongs to a Night
     School account, which night-school/ handles itself; reading it here would
     show the old member menu to someone who only signed up for a course. */
  authUser = null;
  return { user: authUser, claim };
}

async function dbSignUp(email, password, fields){
  const c = db();
  if (!c) return { error: { message: 'Not connected to the server.' } };
  /* No hash here: Supabase appends its own #access_token=…, and this app
     keeps its routes in the hash. A bare URL lets dbClaimUrlSession clear
     the fragment and the router start clean. */
  const back = location.origin + location.pathname;
  return await c.auth.signUp({
    email, password,
    options: { emailRedirectTo: back, data: fields }
  });
}

async function dbSignIn(email, password){
  const c = db();
  if (!c) return { error: { message: 'Not connected to the server.' } };
  const res = await c.auth.signInWithPassword({ email, password });
  if (!res.error) { authUser = res.data.user; await dbLoadProfile(); }
  return res;
}

/* Forgotten passwords. The email's link comes back to the bare site with
   #access_token=…&type=recovery, which dbClaimUrlSession recognises, and the
   app opens the "choose a new password" page signed in for that one purpose.
   The request answers the same way whether or not the address has an
   account, so the form cannot be used to find out who is a member. */
async function dbSendPasswordReset(email){
  const c = db(); if (!c) return { error: { message: 'Not connected to the server.' } };
  const addr = String(email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(addr)) return { error: { message: 'Enter the email address you signed up with.' } };
  const { error } = await c.auth.resetPasswordForEmail(addr, { redirectTo: location.origin + location.pathname });
  if (error && /rate|seconds|too many/i.test(error.message || ''))
    return { error: { message: 'Too many tries just now. Wait a minute and try again.' } };
  return { data: true };
}

async function dbUpdatePassword(password){
  const c = db();
  if (!c || !authUser) return { error: { message: 'That link has expired or has already been used. Ask for a new one.' } };
  const { error } = await c.auth.updateUser({ password });
  if (error) return { error: /different|same/i.test(error.message || '')
    ? { message: 'Choose a password different from your old one.' } : error };
  return { data: true };
}

async function dbSignOut(){
  const c = db();
  if (c) await c.auth.signOut();
  authUser = null;
  state.profile = null;
}

/* The database column names and the app's own field names differ; this is the
   one place that translation lives, so the pages never have to know. */
async function dbLoadProfile(){
  const c = db();
  if (!c || !authUser) return null;
  const { data, error } = await c.from('profiles')
    .select('*').eq('id', authUser.id).maybeSingle();
  if (error || !data) {
    /* Leaving the previous value in place meant that when a profile could not
       be read, the pages carried on showing whoever last used this browser —
       another person's name, bio and neighbourhood, to someone who is not
       them. Nothing loaded means nothing shown. */
    state.profile = null;
    state.connections = []; state.requests = []; state.incoming = [];
    state.threads = {}; state.unread = []; state.feed = [];
    state.saved = []; state.posts = []; state.plans = [];
    return null;
  }
  const saved = await c.from('saved_studios').select('studio_id').eq('profile_id', authUser.id);
  state.profile = {
    name: data.name || '',
    email: authUser.email || '',
    area: data.area || '', region: data.region || '', city: data.city || '',
    bio: data.bio || '',
    photo: '',   /* filled just below, once a signed link exists */
    birthYear: data.birth_year ? String(data.birth_year) : '',
    birthDate: data.birth_date || '',
    college: data.college || '',
    collegeYear: data.college_year ? String(data.college_year) : '',
    industry: data.industry || '',
    interests: data.activities || [],
    times: data.times || [],
    showAge: !!data.show_age,
    emailDigest: data.email_digest !== false,
    eligibilityConfirmedAt: data.eligibility_confirmed_at || null,
    studios: []
  };
  state.saved = (saved.data || []).map(r => r.studio_id);
  state.profile.photo = await dbPhotoUrl(data.photo_path);
  await dbClaimPendingShowAge();
  await dbClaimPendingEligibility();
  await dbClaimPendingStudios();
  await dbClaimPendingPhoto();
  await dbClaimPendingInvite();
  await dbLoadBlocks();
  await dbLoadGallery();
  await dbLoadRoutines();
  await dbLoadGoals();
  state.weekLoaded = true;   /* the start-of-week prompt waits for both */
  await dbLoadConnections();
  await dbLoadMessages();
  await dbLoadFeed();
  await dbLoadSessions();
  await dbLoadPlans();
  return state.profile;
}

/* joinData uses the app's names; the sign-up trigger expects the database's. */
const dbProfileFields = j => ({
  name: j.name,
  area: j.city || j.region || '',
  region: j.region || '',
  city: j.city || '',
  bio: j.bio || '',
  birth_year: j.birthYear || (j.birthDate ? j.birthDate.slice(0,4) : ''),
  birth_date: j.birthDate || null,
  college: j.college || '',
  college_year: j.collegeYear || '',
  industry: j.industry || '',
  activities: (j.forms || []).filter(x => x !== JOIN_ANY.forms),
  times: j.times || [],
  /* the code of the friend whose link brought her here, so the invite still counts
     when the confirmation email is opened on another device */
  invite: (() => { try { return localStorage.getItem('viri-invite') || ''; } catch (e) { return ''; } })(),
  show_age: !!j.showAge,
  /* Recorded only when somebody actually ticked the box. This used to be set on
     every sign-up regardless, which meant the database held a consent record for
     consent nobody had given — worse than holding none, if it were ever relied on. */
  terms_version: j.agree ? TERMS_VERSION : null,
  terms_accepted_at: j.agree ? new Date().toISOString() : null
});
const TERMS_VERSION = '2026-10-03';

/* ===================== sessions, plans and saved studios =====================
   Column names and the app's own field names differ, so every translation lives
   here and the pages never have to know which is which. */
const rowToSession = r => ({
  id: r.id,
  title: r.title,
  activity: r.activity || '',
  place: r.place || '',
  duration: r.duration_min || 0,
  distance: r.distance || '',
  description: r.note || '',
  photo: r.photo_path || '',
  photoPath: r.photo_path || '',
  ownerId: r.profile_id,
  went: r.went_count || 1,
  withIds: r.withIds || [],
  date: r.happened_at,
  fromPlan: r.from_plan_id || null
});
const rowToPlan = r => ({
  id: r.class_ref || r.id,
  rowId: r.id,
  title: r.title,
  cat: r.activity || '',
  place: r.place || '',
  start: new Date(r.starts_at).getTime(),
  dur: r.duration_min || 45,
  going: []
});

async function dbLoadSessions(){
  const c = db(); if (!c || !authUser) return;
  const { data } = await c.from('sessions').select('*')
    .eq('profile_id', authUser.id).order('happened_at', { ascending: true });
  state.posts = (data || []).map(rowToSession);
  /* each stored path becomes a signed link the page can render */
  await Promise.all(state.posts.map(async p => { p.photo = await dbPhotoUrl(p.photo); }));
  await dbAttachTags(state.posts);
  await dbLoadComments(state.posts.map(p => p.id));
  await dbLoadLikes(state.posts.map(p => p.id));
}

async function dbLoadPlans(){
  const c = db(); if (!c || !authUser) return;
  const { data } = await c.from('plans').select('*')
    .eq('profile_id', authUser.id).order('starts_at', { ascending: true });
  const rows = data || [];
  state.plans  = rows.map(rowToPlan);
  state.joined = rows.map(r => r.class_ref).filter(Boolean);
  /* answered_at carries both answers — went and did not go. Either way the
     prompt should stop asking, which is what state.logged means. */
  state.logged = rows.filter(r => r.answered_at).map(r => r.class_ref || r.id);
}

async function dbAddSession(p){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const row = {
    profile_id: authUser.id,
    title: p.title,
    activity: p.activity || null,
    place: p.place || null,
    duration_min: Number(p.duration) || null,
    distance: p.distance || null,
    note: p.description || null,
    photo_path: p.photo || null,
    went_count: p.went || 1,
    happened_at: p.date || new Date().toISOString()
  };
  const { data, error } = await c.from('sessions').insert(row).select().maybeSingle();
  if (!error && data && (p.withIds || []).length) {
    await c.from('session_tags').insert(
      p.withIds.map(id => ({ session_id: data.id, profile_id: id })));
  }
  return { data, error };
}

/* Editing a logged session. Who was tagged is left alone: tags are saved but
   not yet read back, so there is nothing reliable to show or change. The photo
   column is only written when the photo actually changed. */
async function dbUpdateSession(p, { photoChanged = false } = {}){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  if (!p.id) return { error: { message: 'That session is still saving. Try again in a moment.' } };
  const row = {
    title: p.title,
    activity: p.activity || null,
    place: p.place || null,
    duration_min: Number(p.duration) || null,
    distance: p.distance || null,
    note: p.description || null,
    went_count: p.went || 1
  };
  if (photoChanged) row.photo_path = p.photoPath || null;
  return written(c.from('sessions').update(row).eq('id', p.id).eq('profile_id', authUser.id),
    'Those changes could not be saved.');
}

/* Deleting one of your own sessions. Its tags go with it (017 makes them
   cascade), and its photo is removed from storage rather than left behind
   with nothing pointing at it. */
async function dbDeleteSession(p){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  if (!p || !p.id) return { error: { message: 'That session is still saving. Try again in a moment.' } };
  const { error } = await written(c.from('sessions').delete().eq('id', p.id).eq('profile_id', authUser.id),
    'That session could not be deleted.');
  if (error) return { error: /foreign key/.test(error.message || '')
    ? { message: 'Sessions can be deleted once the latest database update (017) is run.' } : error };
  if (p.photoPath && !/^data:|^https?:/.test(p.photoPath)) await c.storage.from('photos').remove([p.photoPath]);
  state.posts = (state.posts || []).filter(x => x.id !== p.id);
  return { data: true };
}

/* ===================== who was there, and what people said =====================
   Both hang off a session and are seen by the same people as the session: the
   member who logged it and her friends (018's can_see_session). Tags used to be
   written and never read back, so a session forgot who was there. */
async function dbAttachTags(sessions){
  const c = db(); if (!c || !authUser) return;
  const ids = (sessions || []).map(s => s.id).filter(Boolean);
  if (!ids.length) return;
  const { data, error } = await c.from('session_tags').select('session_id,profile_id').in('session_id', ids);
  if (error) return;
  const by = {};
  for (const t of data || []) (by[t.session_id] = by[t.session_id] || []).push(t.profile_id);
  for (const s of sessions) if (by[s.id]) s.withIds = by[s.id];
  await dbPeople((data || []).map(t => t.profile_id));
}

async function dbLoadComments(sessionIds){
  const c = db(); if (!c || !authUser) return;
  const ids = [...new Set(sessionIds || [])].filter(Boolean);
  state.comments = state.comments || {};
  if (!ids.length) return;
  const { data, error } = await c.from('session_comments').select('*')
    .in('session_id', ids).order('created_at', { ascending: true });
  if (error) return;                       /* before 018 the table does not exist */
  for (const id of ids) state.comments[id] = [];
  for (const r of data || []) state.comments[r.session_id].push(
    { id: r.id, sessionId: r.session_id, authorId: r.author_id, body: r.body, at: r.created_at,
      parentId: r.parent_id || null });
  await dbLoadCommentLikes((data || []).map(r => r.id));
  await dbPeople((data || []).map(r => r.author_id));
}

/* Who has liked each comment (025). Before 025 the table does not exist and
   every comment simply shows no likes. */
async function dbLoadCommentLikes(commentIds){
  const c = db(); if (!c || !authUser) return;
  const ids = [...new Set(commentIds || [])].filter(Boolean);
  state.commentLikes = state.commentLikes || {};
  if (!ids.length) return;
  const { data, error } = await c.from('comment_likes').select('comment_id,profile_id').in('comment_id', ids);
  if (error) return;
  for (const id of ids) state.commentLikes[id] = [];
  for (const r of data || []) state.commentLikes[r.comment_id].push(r.profile_id);
}

async function dbSetCommentLike(commentId, on){
  const c = db(); if (!c || !authUser) return { error: { message: 'Sign in to like a comment.' } };
  if (on) {
    const { error } = await c.from('comment_likes').insert({ comment_id: commentId, profile_id: authUser.id });
    if (error && error.code !== '23505') return { error: /comment_likes|schema cache|does not exist/.test(error.message || '')
      ? { message: 'Liking comments switches on once the latest database update (025) is run.' } : error };
    return { data: true };
  }
  return written(c.from('comment_likes').delete().eq('comment_id', commentId).eq('profile_id', authUser.id),
    'That like could not be taken back.');
}

/* Likes: who has liked each session, seen by the same people as the session.
   020's trigger tells the owner, once per person per session. */
async function dbLoadLikes(sessionIds){
  const c = db(); if (!c || !authUser) return;
  const ids = [...new Set(sessionIds || [])].filter(Boolean);
  state.likes = state.likes || {};
  if (!ids.length) return;
  const { data, error } = await c.from('session_likes').select('session_id,profile_id').in('session_id', ids);
  if (error) return;                       /* before 020 the table does not exist */
  for (const id of ids) state.likes[id] = [];
  for (const r of data || []) state.likes[r.session_id].push(r.profile_id);
  await dbPeople((data || []).map(r => r.profile_id));
}

async function dbSetLike(sessionId, on){
  const c = db(); if (!c || !authUser) return { error: { message: 'Sign in to like a session.' } };
  if (on) {
    const { error } = await c.from('session_likes').insert({ session_id: sessionId, profile_id: authUser.id });
    if (error && error.code !== '23505') return { error: /session_likes|schema cache|does not exist/.test(error.message || '')
      ? { message: 'Likes switch on once the latest database update (020) is run.' } : error };
    return { data: true };
  }
  return written(c.from('session_likes').delete().eq('session_id', sessionId).eq('profile_id', authUser.id),
    'That like could not be taken back.');
}

async function dbAddComment(sessionId, body, parentId){
  const c = db(); if (!c || !authUser) return { error: { message: 'Sign in to comment.' } };
  const text = String(body || '').trim();
  if (!text) return { error: { message: 'Write something first.' } };
  if (text.length > 500) return { error: { message: 'A comment can be 500 characters at most.' } };
  const row = { session_id: sessionId, author_id: authUser.id, body: text };
  if (parentId) row.parent_id = parentId;
  const { data, error } = await c.from('session_comments').insert(row).select().maybeSingle();
  if (error && parentId && /parent_id/.test(error.message || ''))
    return { error: { message: 'Replies switch on once the latest database update (025) is run.' } };
  if (error) return { error: /session_comments|schema cache|does not exist/.test(error.message || '')
    ? { message: 'Comments switch on once the latest database update (018) is run.' } : error };
  if (!data) return { error: { message: 'That comment could not be posted.' } };
  state.comments = state.comments || {};
  (state.comments[sessionId] = state.comments[sessionId] || []).push(
    { id: data.id, sessionId, authorId: authUser.id, body: data.body, at: data.created_at,
      parentId: data.parent_id || null });
  return { data: true };
}

async function dbDeleteComment(id, sessionId){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await written(c.from('session_comments').delete().eq('id', id),
    'That comment could not be removed.');
  if (error) return { error };
  if (state.comments && state.comments[sessionId])
    state.comments[sessionId] = state.comments[sessionId].filter(x => x.id !== id && x.parentId !== id);
  return { data: true };
}

/* ===================== notifications =====================
   Written by the database itself (019's triggers) when someone comments on
   your session, tags you in theirs, or adds your routine to their week. Read
   here, and marked read when the Notifications page is opened. */
async function dbLoadNotifications(){
  const c = db(); if (!c || !authUser) return;
  const { data, error } = await c.from('notifications').select('*')
    .order('created_at', { ascending: false }).limit(50);
  if (error) return;                      /* before 019 the table does not exist */
  state.notifications = (data || []).map(n => ({ id: n.id, kind: n.kind, actorId: n.actor_id,
    sessionId: n.session_id, routineId: n.routine_id, passId: n.pass_id, detail: n.detail || {}, at: n.created_at, read: !!n.read_at }));
  state.unseenNotes = state.notifications.filter(n => !n.read).length;
  await dbPeople(state.notifications.map(n => n.actorId));
}

async function dbMarkNotificationsRead(){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  if (!state.unseenNotes) return { data: true };
  const { error } = await written(c.from('notifications').update({ read_at: new Date().toISOString() })
    .eq('recipient_id', authUser.id).is('read_at', null), 'Notifications could not be marked as read.');
  if (error) return { error };
  (state.notifications || []).forEach(n => { n.read = true; });
  state.unseenNotes = 0;
  return { data: true };
}

/* ===================== guest passes (024) =====================
   A member lists a pass she will not use; another member asks for it; the owner
   says yes or no. VIRI holds none of it: no pass, no payment, no check. Kept in
   plain variables rather than `state`, so a stale list is never saved to the
   device and never shown to the next person who signs in on it. */
const passBoard = { loaded: false, ready: true, list: [], asks: {}, incoming: [] };

const localDay = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

async function dbLoadGuestPasses(){
  const c = db(); if (!c || !authUser) { passBoard.loaded = true; return { error: { message: 'Not signed in.' } }; }
  /* from yesterday, so a pass for today is still there whatever the time zone */
  const from = new Date(); from.setDate(from.getDate() - 1);
  const { data, error } = await c.from('guest_passes').select('*')
    .gte('pass_date', localDay(from)).order('pass_date').order('created_at').limit(300);
  if (error) { passBoard.ready = false; passBoard.loaded = true; passBoard.list = []; return { error }; }   /* before 024 */
  passBoard.ready = true;
  const today = localDay(new Date());
  passBoard.list = (data || []).filter(r => r.pass_date >= today).map(r => ({
    id: r.id, ownerId: r.owner_id, venueId: r.venue_id || '', venue: r.venue_label, cityId: r.city_id || '',
    activity: r.activity, date: r.pass_date, band: r.time_band, spots: r.spots, left: r.spots_left,
    note: r.note || '', createdAt: r.created_at
  }));
  const reqs = await c.from('guest_pass_requests').select('*').order('created_at');
  passBoard.asks = {}; passBoard.incoming = [];
  for (const q of reqs.data || []) {
    const row = { id: q.id, passId: q.pass_id, requesterId: q.requester_id, note: q.note || '',
                  status: q.status, at: q.created_at };
    if (q.requester_id === authUser.id) passBoard.asks[q.pass_id] = row;
    else passBoard.incoming.push(row);
  }
  passBoard.loaded = true;
  await dbPeople([...passBoard.list.map(p => p.ownerId), ...passBoard.incoming.map(q => q.requesterId)]);
  return { data: true };
}

/* One row per date, inserted one at a time so a date already listed is skipped
   and counted instead of failing the lot. */
async function dbCreateGuestPasses({ venueId, venueLabel, cityId, activity, band, dates, spots, note }){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const label = String(venueLabel || '').trim();
  if (!label) return { error: { message: 'A guest pass needs a studio.' } };
  const list = [...new Set(dates || [])].sort();
  if (!list.length) return { error: { message: 'Pick at least one date.' } };
  let added = 0, duplicates = 0, failure = null;
  for (const date of list) {
    const { error } = await c.from('guest_passes').insert({
      owner_id: authUser.id, venue_id: venueId || null, venue_label: label, city_id: cityId || null,
      activity, pass_date: date, time_band: band, spots: Number(spots) || 1,
      spots_left: Number(spots) || 1, note: String(note || '').trim().slice(0, 200) || null
    });
    if (!error) added++;
    else if (error.code === '23505') duplicates++;
    else failure = failure || (/relation .* does not exist|schema cache/i.test(error.message || '')
      ? { message: 'Guest passes are not switched on yet (the latest database update, 024, has not been run).' } : error);
  }
  if (!added && failure) return { error: failure };
  if (!added) return { error: { message: 'That guest pass is already listed.' } };
  await dbLoadGuestPasses();
  return { data: { added, duplicates, failure } };
}

async function dbDeleteGuestPass(id){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await written(c.from('guest_passes').delete().eq('id', id).eq('owner_id', authUser.id),
    'That guest pass could not be removed.');
  if (error) return { error };
  passBoard.list = passBoard.list.filter(p => p.id !== id);
  passBoard.incoming = passBoard.incoming.filter(q => q.passId !== id);
  return { data: true };
}

async function dbRequestPass(passId, note){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { data, error } = await c.from('guest_pass_requests')
    .insert({ pass_id: passId, requester_id: authUser.id, note: String(note || '').trim().slice(0, 300) || null })
    .select().maybeSingle();
  if (error && error.code === '23505') return { error: { message: 'You have already asked for this one.' } };
  if (error) return { error: { message: /row-level security/i.test(error.message || '')
    ? 'That guest pass is no longer available.' : error.message } };
  if (!data) return { error: { message: 'That request could not be sent.' } };
  passBoard.asks[passId] = { id: data.id, passId, requesterId: authUser.id, note: data.note || '',
                             status: data.status, at: data.created_at };
  return { data: true };
}

async function dbWithdrawPassRequest(requestId){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await written(c.from('guest_pass_requests').delete().eq('id', requestId).eq('requester_id', authUser.id),
    'That request could not be withdrawn.');
  if (error) return { error };
  for (const k of Object.keys(passBoard.asks)) if (passBoard.asks[k].id === requestId) delete passBoard.asks[k];
  return { data: true };
}

async function dbAnswerPassRequest(requestId, accept){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await c.rpc('answer_pass_request', { p_request: requestId, p_accept: !!accept });
  if (error) return { error: { message: error.message || 'That could not be saved.' } };
  const q = passBoard.incoming.find(x => x.id === requestId);
  if (q) {
    q.status = accept ? 'accepted' : 'declined';
    const p = passBoard.list.find(x => x.id === q.passId);
    if (accept && p) p.left = Math.max(0, p.left - 1);
  }
  return { data: true };
}

/* ===================== invites (027) =====================
   A member's link is #/i/<code>. Whoever joins (or signs in) through it sends her a
   friend request, marked as coming from her invite: a request she accepts, not an
   automatic friendship, because a link can travel anywhere and friends see sessions. */
async function dbMyInviteCode(){
  const c = db(); if (!c || !authUser) return null;
  const { data, error } = await c.rpc('my_invite_code');
  return error ? null : data;                      /* before 027 there is no code */
}
async function dbInvitePreview(code){
  const c = db(); if (!c) return null;
  const { data, error } = await c.rpc('invite_preview', { p_code: code });
  return error ? null : (data || null);
}
async function dbRedeemInvite(code){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { data, error } = await c.rpc('redeem_invite', { p_code: code });
  return error ? { error } : { data };
}
/* Tried once per device after sign-in; the database ignores a repeat. */
async function dbClaimPendingInvite(){
  let code = null, name = null;
  try { code = localStorage.getItem('viri-invite'); name = localStorage.getItem('viri-invite-name'); } catch (e) {}
  code = code || (authUser && authUser.user_metadata && authUser.user_metadata.invite) || null;
  if (!code || !/^[a-z0-9]{6,16}$/i.test(code)) return;
  try { if (localStorage.getItem('viri-invite-done-' + code)) { localStorage.removeItem('viri-invite'); return; } } catch (e) {}
  const r = await dbRedeemInvite(code);
  if (r.error) return;                             /* before 027: try again another time */
  try { localStorage.setItem('viri-invite-done-' + code, '1'); localStorage.removeItem('viri-invite'); localStorage.removeItem('viri-invite-name'); } catch (e) {}
  if (r.data === 'requested' && typeof toast === 'function')
    setTimeout(() => toast(`We sent ${name || 'your friend'} a friend request from you.`), 1200);
}
/* Admins only: totals, never anything about a person (027's admin_stats). */
async function dbAdminStats(){
  const c = db(); if (!c || !authUser) return null;
  const { data, error } = await c.rpc('admin_stats');
  return error ? { error: /admin_stats|schema cache/.test(error.message || '') ? 'The numbers switch on once the latest database update (027) is run.' : error.message } : data;
}

/* ===================== moderation =====================
   Only for the admins listed in `admins` (022). Every function here is also
   refused by the database for anyone else, so hiding the tab is a courtesy, not
   the protection. */
async function dbIsAdmin(){
  const c = db(); if (!c || !authUser) return false;
  const { data, error } = await c.rpc('is_admin');
  return !error && data === true;                 /* before 022 the function does not exist */
}

async function dbLoadReports(){
  const c = db(); if (!c || !authUser) return null;
  const { data, error } = await c.from('reports').select('*').order('created_at', { ascending: false }).limit(200);
  if (error) return null;
  const out = (data || []).map(r => ({ id: r.id, reporterId: r.reporter_id, reportedId: r.reported_profile_id,
    reason: r.reason, detail: r.detail || '', status: r.status, at: r.created_at,
    handledBy: r.handled_by || null, handledAt: r.handled_at || null, action: r.action || null, note: r.admin_note || '' }));
  await dbPeople(out.flatMap(r => [r.reporterId, r.reportedId, r.handledBy]).filter(Boolean));
  /* who is suspended right now, so "lift suspension" shows only where it applies */
  const ids = [...new Set(out.map(r => r.reportedId).filter(Boolean))];
  const sus = {};
  if (ids.length) {
    const p = await c.from('profiles').select('id,suspended_at').in('id', ids);
    if (!p.error) for (const row of p.data || []) if (row.suspended_at) sus[row.id] = true;
  }
  return { reports: out, suspended: sus };
}

const adminError = e => e && e.code === '42501' ? { message: 'Only VIRI admins can do that.' }
  : e && /could not find the function|schema cache/i.test(e.message || '') ? { message: 'Moderation needs the latest database update (022).' } : e;
async function dbAdminResolve(reportId, status, note){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await c.rpc('admin_resolve_report', { p_report: reportId, p_status: status, p_note: note || null });
  return error ? { error: adminError(error) } : { data: true };
}
async function dbAdminSuspend(memberId, note){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await c.rpc('admin_suspend', { p_member: memberId, p_note: note || null });
  return error ? { error: adminError(error) } : { data: true };
}
async function dbAdminUnsuspend(memberId){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await c.rpc('admin_unsuspend', { p_member: memberId });
  return error ? { error: adminError(error) } : { data: true };
}
async function dbAdminDeleteAccount(memberId, note){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await c.rpc('admin_delete_account', { p_member: memberId, p_note: note || null });
  return error ? { error: adminError(error) } : { data: true };
}

/* Who was there, changed after the fact. Only the difference is written. */
async function dbSetSessionTags(sessionId, before, after){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const gone = before.filter(id => !after.includes(id));
  const added = after.filter(id => !before.includes(id));
  if (gone.length) {
    const { error } = await written(c.from('session_tags').delete().eq('session_id', sessionId).in('profile_id', gone),
      'Who you went with could not be updated.');
    if (error) return { error };
  }
  if (added.length) {
    const { error } = await c.from('session_tags').insert(added.map(id => ({ session_id: sessionId, profile_id: id })));
    if (error) return { error };
  }
  return { data: true };
}

async function dbAddPlan(plan){
  const c = db(); if (!c || !authUser) return;
  /* There is no unique index on (profile_id, class_ref), so an upsert would
     have nothing to match on. Checking first is enough for one person adding
     one plan; a constraint would be better if this ever races. */
  const { data: seen } = await c.from('plans').select('id')
    .eq('profile_id', authUser.id).eq('class_ref', plan.id).maybeSingle();
  if (seen) return { data: true };
  return c.from('plans').insert({
    profile_id: authUser.id,
    class_ref: plan.id,
    title: plan.title,
    activity: plan.cat || null,
    place: plan.place || null,
    starts_at: new Date(plan.start).toISOString(),
    duration_min: plan.dur || null
  });
}

async function dbAnswerPlan(classRef){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  return written(c.from('plans').update({ answered_at: new Date().toISOString() })
    .eq('profile_id', authUser.id).eq('class_ref', classRef), 'That answer could not be saved.');
}

/* "Did you go?" has to create the plan before it can mark it answered. They used
   to be fired side by side, so the update raced the insert, matched no row and
   reported nothing; written() now makes that failure visible, which is how it
   was found. Always record an answer through this, never dbAnswerPlan alone. */
async function dbRecordPlanAnswer(plan){
  const added = await dbAddPlan(plan);
  if (added && added.error) return added;
  return dbAnswerPlan(plan.id);
}

async function dbDropPlan(classRef){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  return written(c.from('plans').delete().eq('profile_id', authUser.id).eq('class_ref', classRef), 'That plan could not be removed.');
}

async function dbSetStudio(studioId, on){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  if (on) return c.from('saved_studios')
    .upsert({ profile_id: authUser.id, studio_id: studioId }, { onConflict: 'profile_id,studio_id' });
  return written(c.from('saved_studios')
    .delete().eq('profile_id', authUser.id).eq('studio_id', studioId), 'That studio could not be removed.');
}

/* Studios chosen during sign-up cannot be saved then — there is no session until
   the email is confirmed — so they wait in this browser and are claimed on the
   first signed-in load. */
async function dbClaimPendingStudios(){
  const c = db(); if (!c || !authUser) return;
  let ids = [];
  try { ids = JSON.parse(localStorage.getItem('viri-pending-studios') || '[]'); } catch (e) {}
  if (!ids.length) return;
  const { error } = await c.from('saved_studios').upsert(
    ids.map(id => ({ profile_id: authUser.id, studio_id: id })),
    { onConflict: 'profile_id,studio_id' });
  if (error) return;              /* keep them parked and try again next load */
  try { localStorage.removeItem('viri-pending-studios'); } catch (e) {}
  state.saved = [...new Set([...(state.saved || []), ...ids])];
}

/* ===================== photographs =====================
   The bucket is private, so nothing is served by a guessable URL. A row stores
   only the path; a signed link is minted at read time and expires. The cost is
   that links cannot be cached forever, which is the right trade for pictures of
   members on a product where people meet strangers. */
const PHOTO_TTL = 60 * 60 * 24 * 7;

async function dbUploadPhoto(dataUrl, kind){
  const c = db();
  if (!c || !authUser || !dataUrl || !/^data:/.test(dataUrl)) return null;
  const blob = await (await fetch(dataUrl)).blob();
  /* The path begins with the owner's id because the storage policy reads the
     first folder segment to decide who may write here. */
  const path = `${authUser.id}/${kind}-${Date.now()}.jpg`;
  const { error } = await c.storage.from('photos')
    .upload(path, blob, { contentType: 'image/jpeg', upsert: true });
  /* The bucket name is case sensitive, and nothing here can check it ahead of
     time: storage.buckets is hidden by RLS, so getBucket() reports a bucket
     that exists as missing, and list() reports one that does not as empty.
     Attempting the upload is the only real test, so trust its message. */
  if (error) { console.warn('photo upload failed:', error.message); return null; }
  return path;
}

async function dbPhotoUrl(path){
  const c = db();
  if (!c || !path) return '';
  if (/^data:|^https?:/.test(path)) return path;   /* already a usable link */
  const { data } = await c.storage.from('photos').createSignedUrl(path, PHOTO_TTL);
  return data?.signedUrl || '';
}

/* An avatar chosen during sign-up has nowhere to go yet — there is no session
   until the address is confirmed — so it waits here, like the studios do. */
async function dbClaimPendingPhoto(){
  const c = db(); if (!c || !authUser) return;
  let dataUrl = '';
  try { dataUrl = localStorage.getItem('viri-pending-photo') || ''; } catch (e) {}
  if (!dataUrl) return;
  const path = await dbUploadPhoto(dataUrl, 'avatar');
  /* Only forget the parked copy once it is safely somewhere else. Clearing
     it regardless meant a failed upload destroyed the only copy, silently. */
  if (!path) {
    if (typeof toast === 'function') toast('Your photo could not be uploaded. It is still saved here and will retry.');
    return;
  }
  const { error } = await written(c.from('profiles').update({ photo_path: path }).eq('id', authUser.id), 'Your photo could not be saved.');
  if (error) {
    if (typeof toast === 'function') toast('Your photo uploaded but could not be attached to your profile.');
    return;
  }
  state.profile.photo = await dbPhotoUrl(path);
  try { localStorage.removeItem('viri-pending-photo'); } catch (e) {}
}

async function dbSetAvatar(dataUrl){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const path = await dbUploadPhoto(dataUrl, 'avatar');
  if (!path) return { error: { message: 'That photo could not be uploaded.' } };
  const { error } = await written(c.from('profiles').update({ photo_path: path }).eq('id', authUser.id), 'Your photo could not be saved.');
  if (!error) state.profile.photo = await dbPhotoUrl(path);
  return { error };
}

/* ===================== taking your data out, and leaving =====================
   Two things a person is entitled to do with an account: get everything out
   of it, and end it. Both belong next to each other so neither is forgotten
   when a new table is added — anything stored about someone has to appear in both. */

const EXPORT_TABLES = [
  ['profile',       'profiles',      'id'],
  ['sessions',      'sessions',      'profile_id'],
  ['plans',         'plans',         'profile_id'],
  ['saved_studios', 'saved_studios', 'profile_id'],
  ['reports_filed', 'reports',       'reporter_id'],
  ['blocks',        'blocks',        'blocker_id'],
];

async function dbExportData(){
  const c = db();
  if (!c || !authUser) return { error: { message: 'Not signed in.' } };

  const out = {
    exported_at: new Date().toISOString(),
    account: { id: authUser.id, email: authUser.email, created_at: authUser.created_at },
  };

  for (const [key, table, col] of EXPORT_TABLES) {
    const { data, error } = await c.from(table).select('*').eq(col, authUser.id);
    if (error) return { error };
    out[key] = key === 'profile' ? (data || [])[0] || null : (data || []);
  }

  /* Who you logged a session with, and who logged one with you. */
  const mine = (out.sessions || []).map(r => r.id);
  const tags = await c.from('session_tags').select('*')
    .or(`profile_id.eq.${authUser.id}${mine.length ? `,session_id.in.(${mine.join(',')})` : ''}`);
  if (tags.error) return { error: tags.error };
  out.session_tags = tags.data || [];

  /* Comments you wrote. Before 018 the table does not exist, so nothing to add. */
  const comments = await c.from('session_comments').select('*').eq('author_id', authUser.id);
  out.session_comments = comments.error ? [] : (comments.data || []);
  const likes = await c.from('session_likes').select('*').eq('profile_id', authUser.id);
  out.session_likes = likes.error ? [] : (likes.data || []);
  const clikes = await c.from('comment_likes').select('*').eq('profile_id', authUser.id);
  out.comment_likes = clikes.error ? [] : (clikes.data || []);
  const passes = await c.from('guest_passes').select('*').eq('owner_id', authUser.id);
  out.guest_passes = passes.error ? [] : (passes.data || []);
  const asks = await c.from('guest_pass_requests').select('*').eq('requester_id', authUser.id);
  out.guest_pass_requests = asks.error ? [] : (asks.data || []);
  const inv = await c.from('invite_redemptions').select('*').or(`invitee_id.eq.${authUser.id},inviter_id.eq.${authUser.id}`);
  out.invite_redemptions = inv.error ? [] : (inv.data || []);
  const notes = await c.from('notifications').select('*').eq('recipient_id', authUser.id);
  out.notifications = notes.error ? [] : (notes.data || []);

  /* Signed links expire, so the pictures travel as part of the file rather
     than as addresses that stop working a week after the export. */
  out.photos = [];
  const { data: files } = await c.storage.from('photos').list(authUser.id, { limit: 1000 });
  for (const file of files || []) {
    const path = `${authUser.id}/${file.name}`;
    const { data: blob } = await c.storage.from('photos').download(path);
    if (!blob) { out.photos.push({ path, error: 'could not be read' }); continue; }
    out.photos.push({
      path,
      bytes: blob.size,
      image: await new Promise(res => {
        const fr = new FileReader();
        fr.onload  = () => res(fr.result);
        fr.onerror = () => res(null);
        fr.readAsDataURL(blob);
      })
    });
  }

  return { data: out };
}

async function dbDeleteAccount(){
  const c = db();
  if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const uid = authUser.id;

  /* The rows and the login go first, deliberately. Deleting the pictures first
     reads better — tidy up, then close the account — but it fails badly: if the
     call below then errors, the person still has an account and their photographs
     are already gone. This way the worst case leaves unreachable files behind
     rather than destroying something on a live account. */
  const { error } = await c.rpc('delete_my_account');
  if (error) return { error };

  /* The token still carries the id the storage policy checks, so this works for
     the few seconds it needs to even though the account no longer exists. */
  const { data: files } = await c.storage.from('photos').list(uid, { limit: 1000 });
  const paths = (files || []).map(f => `${uid}/${f.name}`);
  if (paths.length) {
    let { error: rmError } = await c.storage.from('photos').remove(paths);
    if (rmError) ({ error: rmError } = await c.storage.from('photos').remove(paths));
    if (rmError) console.warn('account deleted, but these files remain:', paths);
  }

  await c.auth.signOut();
  authUser = null;
  return { data: true };
}

/* ===================== reporting and blocking =====================
   The report is written to the database first and only then emailed. If the
   mail fails the report still exists; if it were the other way round a failed
   send would lose the thing entirely.

   The free text of a report is deliberately NOT emailed. It is somebody's
   account of what another named person did to them, and the relay that carries
   our mail today is a free third-party service. The notification carries enough
   to triage — who, what kind, when — and the account itself stays in the
   database. Once mail goes out through our own domain this can carry the lot. */

/* Read every day rather than on the two-day cycle, so the notification says
   so in the subject line and the daily check is a glance at an inbox rather
   than a query someone has to remember to run.

   Impersonation is here because it is usually spam but is also exactly what
   catfishing looks like in the days before a first meeting, and the cost of
   reading a spam report a day early is nothing. */
const URGENT_REASONS = ['harassment', 'safety', 'impersonation'];

const REPORT_REASONS = [
  ['harassment',   'Harassment or abuse'],
  ['inappropriate','Inappropriate photographs or messages'],
  ['impersonation','Pretending to be someone else'],
  ['spam',         'Spam or advertising'],
  ['safety',       'I felt unsafe meeting this person'],
  ['other',        'Something else'],
];

/* FormSubmit answers 200 with {"success":"false"} when it will not send —
   an unactivated address, a rate limit, a rejected field. Checking res.ok
   alone reads every one of those as a delivered message, which is how a
   contact form can show a thank-you page for a note nobody ever receives. */
async function relayDelivered(res){
  if (!res || !res.ok) throw new Error('The message could not be sent.');
  let body = null;
  try { body = await res.clone().json(); } catch (e) { return true; }
  if (body && String(body.success) === 'false') {
    throw new Error(body.message || 'The message was not delivered.');
  }
  return true;
}

async function dbReport(reportedId, reason, detail){
  const c = db();
  if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  if (reportedId === authUser.id) return { error: { message: 'You cannot report yourself.' } };

  const { data, error } = await c.from('reports').insert({
    reporter_id: authUser.id,
    reported_profile_id: reportedId,
    reason,
    detail: detail || null,
    status: 'open'
  }).select().maybeSingle();
  if (error) return { error };

  /* The report is saved either way; this is only the nudge to go and read it.
     Still worth saying out loud when it fails, or a broken relay stays
     invisible until somebody wonders why no reports ever arrive. */
  dbNotifyReport(data, reason).catch(e => console.warn('report email not delivered:', e.message));
  return { data };
}

/* Deliberately not awaited by the caller: a slow relay should never hold up
   telling somebody their report was filed. */
async function dbNotifyReport(row, reason){
  if (typeof contactEndpoint !== 'function') return;
  const url = contactEndpoint();
  if (!url) return;
  const label = (REPORT_REASONS.find(r => r[0] === reason) || [, reason])[1];
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: 'VIRI safety',
      email: authUser.email,
      message:
        `A member reported another member.\n\n` +
        `Reason: ${label}${URGENT_REASONS.includes(reason) ? '  (read today, not on the two-day cycle)' : ''}\n` +
        `Report id: ${row && row.id}\n` +
        `Reported account: ${row && row.reported_profile_id}\n` +
        `Reported by: ${authUser.email} (${authUser.id})\n` +
        `Filed: ${row && row.created_at}\n\n` +
        `What they wrote is in the reports table in Supabase. It is not included ` +
        `here on purpose — see the note in db.js.`,
      _subject: `${URGENT_REASONS.includes(reason) ? 'URGENT — ' : ''}VIRI report — ${label}`,
      _captcha: 'false',
      _template: 'table'
    })
  });
  await relayDelivered(res);
}

async function dbBlock(blockedId){
  const c = db();
  if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  if (blockedId === authUser.id) return { error: { message: 'You cannot block yourself.' } };
  const { error } = await c.from('blocks')
    .upsert({ blocker_id: authUser.id, blocked_id: blockedId },
            { onConflict: 'blocker_id,blocked_id' });
  if (error) return { error };
  if (!state.blocked) state.blocked = [];
  if (!state.blocked.includes(blockedId)) state.blocked.push(blockedId);
  return { data: true };
}

async function dbUnblock(blockedId){
  const c = db();
  if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await written(c.from('blocks').delete()
    .eq('blocker_id', authUser.id).eq('blocked_id', blockedId), 'That person could not be unblocked.');
  if (error) return { error };
  state.blocked = (state.blocked || []).filter(x => x !== blockedId);
  return { data: true };
}

async function dbLoadBlocks(){
  const c = db(); if (!c || !authUser) return;
  const { data } = await c.from('blocks').select('blocked_id').eq('blocker_id', authUser.id);
  state.blocked = (data || []).map(r => r.blocked_id);
}

/* The sign-up trigger builds the profile row from the metadata passed at
   registration, and whether it carries a column added later is not something
   this side can see. Rather than depend on it, the choice is parked locally and
   applied on the first authenticated load — the same approach the saved studios
   and the photograph already take. */
/* Same reason as the age preference: a column added after the sign-up trigger
   was written is not something this side can assume the trigger carries. The
   confirmation is parked at sign-up and written on the first authenticated
   load, and stays parked until it is written. */
async function dbClaimPendingEligibility(){
  const c = db(); if (!c || !authUser || !state.profile) return;
  let pending = null;
  try { pending = localStorage.getItem('viri-pending-eligibility'); } catch (e) {}
  if (pending !== '1' || state.profile.eligibilityConfirmedAt) {
    if (state.profile.eligibilityConfirmedAt) { try { localStorage.removeItem('viri-pending-eligibility'); } catch (e) {} }
    return;
  }
  const when = new Date().toISOString();
  const { error } = await written(c.from('profiles').update({ eligibility_confirmed_at: when }).eq('id', authUser.id), 'Your confirmation could not be saved.');
  if (error) return;
  state.profile.eligibilityConfirmedAt = when;
  try { localStorage.removeItem('viri-pending-eligibility'); } catch (e) {}
}

async function dbClaimPendingShowAge(){
  const c = db(); if (!c || !authUser || !state.profile) return;
  let pending = null;
  try { pending = localStorage.getItem('viri-pending-showage'); } catch (e) {}
  if (pending === null) return;
  const want = pending === '1';
  if (want !== state.profile.showAge) {
    const { error } = await written(c.from('profiles').update({ show_age: want }).eq('id', authUser.id), 'That setting could not be saved.');
    if (error) return;            /* keep it parked and try again next time */
    state.profile.showAge = want;
  }
  try { localStorage.removeItem('viri-pending-showage'); } catch (e) {}
}

/* The once-a-day summary email (023). On by default, and off with this switch or
   with the stop link in any of the emails. */
async function dbSetEmailDigest(on){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await written(c.from('profiles').update({ email_digest: !!on }).eq('id', authUser.id),
    'That setting could not be saved.');
  if (error) return { error: /email_digest|schema cache/.test(error.message || '')
    ? { message: 'This switch works once the latest database update (023) is run.' } : error };
  if (state.profile) state.profile.emailDigest = !!on;
  return { data: true };
}

/* The stop link in an email. Works without signing in: the token is the proof. */
async function dbStopDigestEmails(token){
  const c = db(); if (!c) return { error: { message: 'Not connected to the server.' } };
  if (!/^[0-9a-f-]{36}$/i.test(String(token || ''))) return { data: false };
  const { data, error } = await c.rpc('unsubscribe_digest', { p_token: token });
  if (error) return { error };
  return { data: !!data };
}

async function dbSetShowAge(on){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await written(c.from('profiles').update({ show_age: !!on }).eq('id', authUser.id), 'That setting could not be saved.');
  if (!error && state.profile) state.profile.showAge = !!on;
  return { error };
}

/* ===================== real people, connections and messages =====================
   Everything above this point concerned one member and her own rows. This is
   the part where members can see each other, which is the product.

   state.people is a registry keyed by account id, filled on demand rather than
   by reading every profile: fine at today's size either way, but a habit worth
   keeping before the table is large. */

const rowToPerson = r => ({
  id: r.id,
  name: r.name || 'A member',
  area: r.area || r.city || '',
  city: r.city || '',
  bio: r.bio || '',
  interests: r.activities || [],
  times: r.times || [],
  age: r.show_age ? (typeof ageOf === 'function' ? ageOf(r.birth_date || r.birth_year) : null) : null,
  photoPath: r.photo_path || '',
  photo: ''
});

async function dbPeople(ids){
  const c = db(); if (!c || !authUser) return {};
  state.people = state.people || {};
  const want = [...new Set(ids)].filter(id => id && id !== authUser.id && !state.people[id]);
  if (!want.length) return state.people;
  const { data } = await c.from('profiles').select('*').in('id', want);
  for (const row of data || []) {
    const p = rowToPerson(row);
    p.photo = await dbPhotoUrl(p.photoPath);
    state.people[p.id] = p;
  }
  /* Anyone asked for but not returned has deleted their account. Remembering
     that stops us asking again on every render. */
  for (const id of want) if (!state.people[id]) state.people[id] = { id, name: 'A former member', gone: true, interests: [], times: [] };
  return state.people;
}

/* ------------------------------------------------------------- connections */

async function dbLoadConnections(){
  const c = db(); if (!c || !authUser) return;
  const me = authUser.id;
  const { data } = await c.from('connections').select('*')
    .or(`requester_id.eq.${me},addressee_id.eq.${me}`);
  const rows = data || [];
  const other = r => r.requester_id === me ? r.addressee_id : r.requester_id;

  /* Unique by person, not by row. Two people who requested each other before
     either answered produce two rows for one friendship, which showed up as
     a doubled friends count and the same thread listed twice in Messages. */
  const uniq = xs => [...new Set(xs)];
  state.connections = uniq(rows.filter(r => r.status === 'accepted').map(other));
  /* Sent by me and not yet answered. */
  state.requests = uniq(rows.filter(r => r.status === 'pending' && r.requester_id === me).map(r => r.addressee_id))
    .filter(id => !state.connections.includes(id));
  /* Sent to me and waiting on an answer — the half the preview had no idea existed. */
  state.incoming = uniq(rows.filter(r => r.status === 'pending' && r.addressee_id === me).map(r => r.requester_id))
    .filter(id => !state.connections.includes(id));

  await dbPeople([...state.connections, ...state.requests, ...state.incoming]);
}

async function dbRequestConnection(otherId){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  if (otherId === authUser.id) return { error: { message: 'That is you.' } };
  /* If they already asked you, asking back is an acceptance rather than a
     second row — otherwise two people who both pressed the button sit waiting
     on each other forever. */
  if ((state.incoming || []).includes(otherId)) return await dbAcceptConnection(otherId);
  const { error } = await c.from('connections')
    .insert({ requester_id: authUser.id, addressee_id: otherId, status: 'pending' });
  /* 23505 means the pair index caught a row we could not see yet — they asked
     at the same moment. Accepting is what the person meant either way. */
  if (error && error.code === '23505') { await dbLoadConnections(); return await dbAcceptConnection(otherId); }
  if (error) return { error };
  state.requests = [...(state.requests || []), otherId];
  await dbPeople([otherId]);
  return { data: true };
}

async function dbAcceptConnection(otherId){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  /* Without the row check in written() the interface congratulates somebody
     on a friendship the database never recorded. */
  const { error } = await written(c.from('connections').update({ status: 'accepted' })
    .eq('requester_id', otherId).eq('addressee_id', authUser.id).eq('status', 'pending'),
    'That request could not be accepted.');
  if (error) return { error };
  state.incoming = (state.incoming || []).filter(x => x !== otherId);
  if (!(state.connections || []).includes(otherId)) state.connections = [...(state.connections || []), otherId];
  return { data: true };
}

/* Declining, withdrawing and unfriending are the same row going away. Kept as
   one function so none of them can be half-implemented. */
async function dbRemoveConnection(otherId){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const me = authUser.id;
  const { error } = await written(c.from('connections').delete()
    .or(`and(requester_id.eq.${me},addressee_id.eq.${otherId}),and(requester_id.eq.${otherId},addressee_id.eq.${me})`),
    'Nothing to remove.');
  if (error) return { error };
  state.connections = (state.connections || []).filter(x => x !== otherId);
  state.requests    = (state.requests    || []).filter(x => x !== otherId);
  state.incoming    = (state.incoming    || []).filter(x => x !== otherId);
  return { data: true };
}

/* ---------------------------------------------------------------- messages */

async function dbLoadMessages(){
  const c = db(); if (!c || !authUser) return;
  const me = authUser.id;
  const { data } = await c.from('messages').select('*')
    .or(`sender_id.eq.${me},recipient_id.eq.${me}`)
    .order('created_at', { ascending: true });
  const rows = data || [];
  const threads = {};
  for (const m of rows) {
    const other = m.sender_id === me ? m.recipient_id : m.sender_id;
    (threads[other] = threads[other] || []).push({
      id: m.id, from: m.sender_id, mine: m.sender_id === me,
      body: m.body, at: m.created_at, readAt: m.read_at
    });
  }
  /* Keyed by row id so the same message cannot appear twice. */
  for (const k of Object.keys(threads)) {
    const seen = new Set();
    threads[k] = threads[k].filter(m => !m.id || (!seen.has(m.id) && seen.add(m.id)));
  }
  state.threads = threads;
  state.unread = Object.entries(threads)
    .filter(([, ms]) => ms.some(m => !m.mine && !m.readAt)).map(([id]) => id);
  await dbPeople(Object.keys(threads));
}

async function dbSendMessage(toId, body){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const text = String(body || '').trim();
  if (!text) return { error: { message: 'Nothing to send.' } };
  const { data, error } = await c.from('messages')
    .insert({ sender_id: authUser.id, recipient_id: toId, body: text }).select().maybeSingle();
  /* The restrictive policy refuses anything across a block. Saying so plainly
     beats a silent failure, without confirming who blocked whom. */
  if (error) return { error: { message: /row-level security/i.test(error.message)
    ? 'You cannot message this person.' : error.message } };
  state.threads = state.threads || {};
  (state.threads[toId] = state.threads[toId] || []).push({
    id: data && data.id, from: authUser.id, mine: true, body: text,
    at: (data && data.created_at) || new Date().toISOString(), readAt: null
  });
  return { data: true };
}

async function dbMarkThreadRead(otherId){
  const c = db(); if (!c || !authUser) return;
  const unread = (state.threads?.[otherId] || []).filter(m => !m.mine && !m.readAt);
  if (!unread.length) return;
  const when = new Date().toISOString();
  const { error } = await written(c.from('messages').update({ read_at: when })
    .eq('sender_id', otherId).eq('recipient_id', authUser.id).is('read_at', null));
  if (error) return;   /* nothing written, so do not pretend locally */
  unread.forEach(m => { m.readAt = when; });
  state.unread = (state.unread || []).filter(x => x !== otherId);
}

/* ------------------------------------------------------------------ search */

/* Who else trains the way you do. Blocked people are filtered here rather than
   in the query because the block may run in either direction and only
   blocked_with() can see both. */
/* `cityTerms` are the spellings people actually type for one city ("New York",
   "NYC", "Brooklyn"); a term starting with = must match the whole field, so
   "LA" does not catch Atlanta. `name` is a fragment of a member's name. */
async function dbSearchPeople({ activities = [], times = [], city = '', cityTerms = null, name = '' } = {}){
  const c = db(); if (!c || !authUser) return [];
  let q = c.from('profiles').select('*').neq('id', authUser.id).limit(60);
  const who = String(name || '').replace(/[%_\\,()"*]/g, ' ').trim();
  if (who) q = q.ilike('name', `%${who}%`);
  if (cityTerms && cityTerms.length) {
    q = q.or(cityTerms.map(t => t.startsWith('=')
      ? `city.ilike."${t.slice(1).replace(/"/g, '')}"`
      : `city.ilike."*${t.replace(/"/g, '')}*"`).join(','));
  } else if (city) q = q.ilike('city', `%${city}%`);
  if (activities.length) q = q.overlaps('activities', activities);
  if (times.length) q = q.overlaps('times', times);
  const { data, error } = await q;
  if (error) return [];
  const out = [];
  const mine = state.profile || {};
  const shareOf = (a, b) => (a || []).filter(x => (b || []).includes(x));
  for (const row of data || []) {
    if ((state.blocked || []).includes(row.id)) continue;
    const p = rowToPerson(row);
    p.photo = await dbPhotoUrl(p.photoPath);
    /* What you have in common, and how much of it. Ordering by overlap is
       the product: the point is somebody whose week fits yours, not
       whoever happens to have signed up most recently. */
    p.shared = shareOf(p.interests, mine.interests);
    p.sharedTimes = shareOf(p.times, mine.times);
    p.score = p.shared.length * 2 + p.sharedTimes.length;
    state.people = state.people || {};
    state.people[p.id] = p;
    out.push(p);
  }
  return out.sort((a, b) => b.score - a.score);
}

/* ----------------------------------------------------- other people's days */

/* Friends only, deliberately. A feed of every member's sessions would publish
   where each woman trains and at what time to everybody who signed up, which
   is the one thing this product should be most careful with. Discovery belongs
   in search, where you choose to look; the feed is for people you have already
   agreed to share with. */
/* Who to show somebody whose feed is empty.
   People, not their sessions: a stranger's logged workouts would publish where
   she trains and when, which is the thing the friends-only feed exists to
   avoid. A profile is what search shows anyway. Ranked by how much of your
   week overlaps theirs, because that is the whole proposition. */
async function dbLoadSuggestions(){
  const c = db(); if (!c || !authUser || !state.profile) { state.suggested = []; return []; }
  const mine = state.profile;
  const people = await dbSearchPeople({ city: mine.city || mine.area || '' });
  const known = new Set([...(state.connections||[]), ...(state.requests||[]), ...(state.incoming||[])]);
  const overlap = (a, b) => (a||[]).filter(x => (b||[]).includes(x)).length;
  const candidates = people.filter(p => !known.has(p.id) && !(state.blocked||[]).includes(p.id));
  /* Their routines are already visible to members (that is how matching works),
     so the card can say when she usually trains, and when that is when you do. */
  const byPerson = {};
  if (candidates.length) {
    const { data } = await thisWeekOnly(c.from('routines').select('profile_id,activity,weekday,time_band')
      .in('profile_id', candidates.map(p => p.id)));
    for (const r of data || []) (byPerson[r.profile_id] = byPerson[r.profile_id] || [])
      .push({ activity: r.activity || '', weekday: r.weekday, band: r.time_band });
  }
  const mySlots = new Set((state.routines || []).map(r => `${r.weekday}|${r.band}`));
  state.suggested = candidates
    .map(p => {
      const rts = (byPerson[p.id] || []).sort((a, b) => a.weekday - b.weekday);
      const slotMatches = rts.filter(r => mySlots.has(`${r.weekday}|${r.band}`));
      return { ...p, routines: rts, slotMatches,
        usual: rts.slice(0, 2).map(r => `${r.activity || 'Training'} ${WEEKDAYS[r.weekday].slice(0, 3)} ${r.band}`).join(' · '),
        /* the same day and time is the strongest sign she is a fit */
        score: overlap(p.interests, mine.interests) * 2 + overlap(p.times, mine.times) + slotMatches.length * 3,
        shared: (p.interests||[]).filter(x => (mine.interests||[]).includes(x)) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);
  return state.suggested;
}

/* One session by id, for the post page. Row-level security decides whether it can
   be seen at all; nothing comes back for a session that is not yours or a friend's. */
async function dbLoadSession(id){
  const c = db(); if (!c || !authUser) return null;
  const { data, error } = await c.from('sessions').select('*').eq('id', id).maybeSingle();
  if (error || !data) return null;
  await dbPeople([data.profile_id]);
  const sess = rowToSession(data);
  sess.photo = await dbPhotoUrl(data.photo_path);
  sess.ownerId = data.profile_id;
  sess.by = data.profile_id === authUser.id ? null : (state.people[data.profile_id] || null);
  await dbAttachTags([sess]);
  await dbLoadComments([sess.id]);
  await dbLoadLikes([sess.id]);
  return sess;
}

async function dbLoadFeed(){
  const c = db(); if (!c || !authUser) { state.feed = []; return []; }
  const friends = (state.connections || []).filter(id => !(state.blocked || []).includes(id));
  if (!friends.length) { state.feed = []; await dbLoadSuggestions(); return []; }
  const { data } = await c.from('sessions').select('*')
    .in('profile_id', friends)
    .order('happened_at', { ascending: false }).limit(40);
  await dbPeople((data || []).map(r => r.profile_id));
  const out = [];
  for (const r of data || []) {
    const sess = rowToSession(r);
    sess.photo = await dbPhotoUrl(r.photo_path);
    sess.by = state.people[r.profile_id] || null;
    out.push(sess);
  }
  await dbAttachTags(out);
  await dbLoadComments(out.map(s => s.id));
  await dbLoadLikes(out.map(s => s.id));
  state.feed = out;
  /* friends who have not logged anything yet leave the feed just as empty as having
     no friends, so suggest members nearby then too */
  if (out.length) state.suggested = []; else await dbLoadSuggestions();
  return out;
}

/* The VIRI edit list.
   Collected here rather than pushed straight to Resend, because adding a
   contact to an audience needs the secret key and this page is readable by
   anybody. Insert-only: the table has no select policy, so a subscriber can
   add their address and nobody can download the list. */
async function dbSubscribe(email, source){
  const c = db(); if (!c) return { error: { message: 'Subscribing is unavailable right now.' } };
  const addr = String(email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(addr)) return { error: { message: 'Please enter a valid email address.' } };
  /* subscribe() (032) adds the address straight to the list, with no
     confirmation email. It answers the same way whether or not the address
     was already there, so the form cannot be used to find out who is on it. */
  const { error } = await c.rpc('subscribe', { p_email: addr, p_source: source || 'site' });
  if (!error) return { data: 'added' };
  if (/subscribe|PGRST202|schema cache/.test((error.code || '') + ' ' + (error.message || ''))) {
    /* before 021: the old direct insert */
    const old = await c.from('subscribers').insert({ email: addr, source: source || 'site' });
    if (old.error && old.error.code === '23505') return { data: 'already' };
    if (old.error) return { error: { message: 'That did not save. Please try again in a moment.' } };
    return { data: 'added' };
  }
  if (/valid email/i.test(error.message || '')) return { error: { message: 'Please enter a valid email address.' } };
  return { error: { message: 'That did not save. Please try again in a moment.' } };
}

/* Email someone the Winter Arc they just built. Only the picked goal ids go up;
   the wording is filled in by send_winter_arc() (supabase/033). data is true
   only when an email was actually queued; false when it was skipped (rate
   limit, not on the list). Before 033 is run, this returns an error and the
   planner simply says nothing about email. */
async function dbSendWinterArc(email, plan){
  const c = db(); if (!c) return { error: { message: 'Not connected to the server.' } };
  const { data, error } = await c.rpc('send_winter_arc', { p_email: email, p_plan: plan });
  if (error) return { error };
  return { data: data === true };
}

/* The link in the confirmation email. True when it matched a sign-up. */
async function dbConfirmSubscription(token){
  const c = db(); if (!c) return { error: { message: 'Not connected to the server.' } };
  if (!/^[0-9a-f-]{36}$/i.test(String(token || ''))) return { data: false };
  const { data, error } = await c.rpc('confirm_subscription', { p_token: token });
  if (error) return { error };
  return { data: !!data };
}

/* Up to GALLERY_MAX photographs per profile, the way somebody decides whether
   they would get on with you. Stored as rows rather than by listing the
   storage folder, because order is part of what a person is choosing. */
const GALLERY_MAX = 10;

async function dbLoadGallery(profileId){
  const c = db(); if (!c || !authUser) return [];
  const who = profileId || authUser.id;
  const { data } = await c.from('profile_photos').select('*')
    .eq('profile_id', who).order('position').order('created_at');
  const out = [];
  for (const row of data || []) out.push({ id: row.id, path: row.path, url: await dbPhotoUrl(row.path) });
  if (who === authUser.id) state.gallery = out;
  else if (state.people && state.people[who]) state.people[who].gallery = out;
  return out;
}

async function dbAddGalleryPhoto(dataUrl){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const have = (state.gallery || []).length;
  if (have >= GALLERY_MAX) return { error: { message: `You can have ${GALLERY_MAX} photos. Remove one first.` } };
  const path = await dbUploadPhoto(dataUrl, 'gallery');
  if (!path) return { error: { message: 'That photo could not be uploaded.' } };
  const { data, error } = await c.from('profile_photos')
    .insert({ profile_id: authUser.id, path, position: have }).select().maybeSingle();
  if (error) return { error };
  state.gallery = [...(state.gallery || []), { id: data.id, path, url: await dbPhotoUrl(path) }];
  return { data: true };
}

async function dbRemoveGalleryPhoto(photoId){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const row = (state.gallery || []).find(p => p.id === photoId);
  const { error } = await written(c.from('profile_photos').delete()
    .eq('id', photoId).eq('profile_id', authUser.id), 'That photo could not be removed.');
  if (error) return { error };
  /* The row is what the gallery reads, so the file goes too rather than
     sitting in storage forever with nothing pointing at it. */
  if (row) await c.storage.from('photos').remove([row.path]);
  state.gallery = (state.gallery || []).filter(p => p.id !== photoId);
  return { data: true };
}

/* Everything sign-up asks for can be changed afterwards, so the mapping lives
   in one place rather than growing a line per field each time. */
const EDITABLE = {
  name:'name', area:'area', region:'region', city:'city', bio:'bio',
  college:'college', collegeYear:'college_year', industry:'industry',
  interests:'activities', times:'times', birthDate:'birth_date', showAge:'show_age'
};

/* ===================== routines =====================
   A routine is what somebody says they do in a week, which replaces the
   generated class schedule Explore used to invent. Everything downstream —
   your week, the did-you-go prompt, who you are matched with — now rests on
   a member's own statement rather than on made-up data. */

const WEEKDAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

/* Your week is for one week (029). Each routine carries the Sunday it was planned
   for, and only this week's are shown, matched on or counted; on Sunday the week
   starts empty. Last week's are kept to hand for "Same as last week" and so a
   Saturday class can still be asked about on Sunday. Before 029 is run there is
   no week_start column, and everything falls back to the old repeating week. */
let ROUTINES_WEEKLY = true;
const thisWeekStart = () => periodStart('week');
const lastWeekStart = () => { const d = new Date(thisWeekStart() + 'T12:00:00'); d.setDate(d.getDate() - 7); return asDate(d); };
const thisWeekOnly = q => ROUTINES_WEEKLY ? q.in('week_start', startsNear(thisWeekStart())) : q;
const noWeekColumn = e => !!(e && /week_start/.test(e.message || ''));

async function dbLoadRoutines(profileId){
  const c = db(); if (!c || !authUser) return [];
  const who = profileId || authUser.id;
  const mine = who === authUser.id;
  const base = () => c.from('routines').select('*').eq('profile_id', who).order('weekday').order('time_band');
  const weeks = mine ? [...startsNear(lastWeekStart()), ...startsNear(thisWeekStart())] : startsNear(thisWeekStart());
  let res = ROUTINES_WEEKLY ? await base().in('week_start', weeks) : await base();
  if (noWeekColumn(res.error)) { ROUTINES_WEEKLY = false; res = await base(); }
  const all = (res.data || []).map(r => ({
    id: r.id, venueId: r.venue_id, venue: r.venue_label,
    activity: r.activity || '', weekday: r.weekday, band: r.time_band,
    createdAt: r.created_at, week: r.week_start || null
  }));
  const now = startsNear(thisWeekStart());
  const out = ROUTINES_WEEKLY ? all.filter(r => now.includes(r.week)) : all;
  if (mine) state.lastWeekRoutines = ROUTINES_WEEKLY ? all.filter(r => !now.includes(r.week)) : [];
  if (mine) state.routines = out;
  else if (state.people && state.people[who]) state.people[who].routines = out;
  return out;
}

async function dbAddRoutine({ venueId, venueLabel, activity, weekday, band, joinedFrom }){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  if (!activity) return { error: { message: 'What are you doing?' } };
  const row = {
    profile_id: authUser.id,
    venue_id: venueId || null,
    venue_label: (venueLabel || '').trim() || null,
    activity, weekday: Number(weekday), time_band: band
  };
  /* added with "Join them next time": 019's trigger tells the friend */
  if (joinedFrom) row.joined_from = joinedFrom;
  if (ROUTINES_WEEKLY) row.week_start = thisWeekStart();
  let { data, error } = await c.from('routines').insert(row).select().maybeSingle();
  if (noWeekColumn(error)) {   /* before 029 */
    ROUTINES_WEEKLY = false; delete row.week_start;
    ({ data, error } = await c.from('routines').insert(row).select().maybeSingle());
  }
  if (error && joinedFrom && /joined_from/.test(error.message || '')) {   /* before 019 */
    delete row.joined_from;
    ({ data, error } = await c.from('routines').insert(row).select().maybeSingle());
  }
  if (error && error.code === '23505') return { error: { message: 'That is already in your week.' }, duplicate: true };
  if (error) return { error };
  /* no row back means no policy matched the write — success here would be a lie */
  if (!data) return { error: { message: 'That could not be added to your week.' } };
  state.routines = [...(state.routines || []), {
    id: data.id, venueId: venueId || '', venue: (venueLabel || '').trim(),
    activity, weekday: Number(weekday), band,
    createdAt: data.created_at || new Date().toISOString(), week: data.week_start || null
  }].sort((a,b) => a.weekday - b.weekday);
  return { data: true };
}

/* "Same as last week": last week's routines, added again for this one. */
async function dbCopyLastWeek(){
  const last = state.lastWeekRoutines || [];
  if (!last.length) return { error: { message: 'There is nothing from last week to copy.' } };
  let added = 0, failure = null;
  for (const r of last) {
    const x = await dbAddRoutine({ venueId: r.venueId, venueLabel: r.venue, activity: r.activity, weekday: r.weekday, band: r.band });
    if (x.error && !x.duplicate) failure = failure || x.error; else if (!x.error) added++;
  }
  if (!added && failure) return { error: failure };
  return { data: { added } };
}

/* One routine per day, inserted one at a time on purpose: the unique slot index
   is an expression index, so a single multi-row insert would fail as a whole on
   one duplicate. A day already in the week is skipped and counted, not an error. */
async function dbAddRoutineDays({ venueId, venueLabel, activity, days, band, joinedFrom }){
  const list = [...new Set((days || []).map(Number))].sort((a,b) => a - b);
  if (!list.length) return { error: { message: 'Pick at least one day.' } };
  let added = 0, duplicates = 0, failure = null;
  for (const weekday of list) {
    const r = await dbAddRoutine({ venueId, venueLabel, activity, weekday, band, joinedFrom });
    if (r.duplicate) duplicates++;
    else if (r.error) failure = failure || r.error;
    else added++;
  }
  if (!added && failure) return { error: failure };
  if (!added) return { error: { message: list.length === 1
    ? 'That is already in your week.' : 'Those are all already in your week.' } };
  return { data: { added, duplicates } };
}

/* Changing a routine in place. Needs 018's update policy. */
async function dbUpdateRoutine(id, { venueId, venueLabel, activity, weekday, band }){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  if (!activity) return { error: { message: 'What are you doing?' } };
  const row = { venue_id: venueId || null, venue_label: (venueLabel || '').trim() || null,
                activity, weekday: Number(weekday), time_band: band };
  const { error } = await written(c.from('routines').update(row).eq('id', id).eq('profile_id', authUser.id),
    'That could not be changed. If this keeps happening, the latest database update (018) has not been run.');
  if (error && error.code === '23505') return { error: { message: 'That is already in your week.' } };
  if (error) return { error };
  const r = (state.routines || []).find(x => x.id === id);
  /* a changed slot counts from now, so "did you go?" does not ask about one before the change */
  if (r) Object.assign(r, { venueId: venueId || '', venue: (venueLabel || '').trim(), activity,
                            weekday: Number(weekday), band, createdAt: new Date().toISOString() });
  state.routines = [...(state.routines || [])].sort((a, b) => a.weekday - b.weekday);
  return { data: true };
}

async function dbRemoveRoutine(id){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await written(c.from('routines').delete()
    .eq('id', id).eq('profile_id', authUser.id), 'That could not be removed.');
  if (error) return { error };
  state.routines = (state.routines || []).filter(r => r.id !== id);
  return { data: true };
}

/* Who else says they are in the same room at the same sort of time. Matching
   on the routine rather than on a shared interest is the difference between
   "you both like pilates" and "you are both at Logan Circle on Tuesdays". */
async function dbRoutineMatches(){
  const c = db(); if (!c || !authUser) return [];
  const mine = state.routines || [];
  if (!mine.length) { state.roomMatches = []; return []; }
  /* Match on the studio where there is one, and on the activity where there
     is not — two people running on Tuesday mornings are as much in the same
     room as two people at the same barre class. */
  const venues = [...new Set(mine.map(r => r.venueId).filter(Boolean))];
  const acts   = [...new Set(mine.map(r => r.activity).filter(Boolean))];
  const ors = [];
  if (venues.length) ors.push(`venue_id.in.(${venues.join(',')})`);
  if (acts.length)   ors.push(`activity.in.(${acts.map(x => `"${x}"`).join(',')})`);
  if (!ors.length) { state.roomMatches = []; return []; }
  const { data } = await thisWeekOnly(c.from('routines').select('*')
    .or(ors.join(',')).neq('profile_id', authUser.id));
  const byPerson = {};
  for (const r of data || []) {
    if ((state.blocked || []).includes(r.profile_id)) continue;
    const sameSlot = mine.some(m => m.weekday === r.weekday && m.band === r.time_band &&
      (m.venueId && r.venue_id ? m.venueId === r.venue_id : m.activity === r.activity));
    const sameVenue = !!(r.venue_id && venues.includes(r.venue_id));
    /* The same activity somewhere else at another time is not "in the room":
       it listed someone at CycleBar to a member who only does indoor cycling,
       worded as though she went there too. Search covers shared activities. */
    if (!sameSlot && !sameVenue) continue;
    const entry = byPerson[r.profile_id] || (byPerson[r.profile_id] = { id: r.profile_id, slots: [], exact: 0 });
    entry.slots.push({ venue: r.venue_label, activity: r.activity || '', weekday: r.weekday, band: r.time_band,
                       exact: sameSlot, sameVenue });
    if (sameSlot) entry.exact++;
  }
  await dbPeople(Object.keys(byPerson));
  const out = Object.values(byPerson)
    .map(e => ({ ...(state.people[e.id] || { id: e.id, name: 'A member' }), slots: e.slots, exact: e.exact }))
    .sort((a, b) => b.exact - a.exact || b.slots.length - a.slots.length);
  state.roomMatches = out;
  return out;
}

/* ===================== goals =====================
   Three a week, three a month, and a question each morning about yesterday.
   Progress is counted from the answers rather than held as a number, so
   opening the site twice cannot advance a bar, and a day missed on Tuesday
   can still be answered on Thursday. */

const GOALS_PER_PERIOD = 3;

/* Progress is the answers, counted. Keeping a tally instead meant an answer
   that was later corrected could not take its point back — say yes on
   Tuesday, change it to no, and the bar stayed where it was until a reload.
   The answers live in a map keyed by date so there is one of each, and this
   is the only place a goal's numbers are worked out. */
function scoreGoal(g){
  g.done = Object.values(g.answers || {}).filter(Boolean).length;
  g.pct  = Math.min(100, Math.round((g.done / g.target) * 100));
  return g;
}
/* A calendar date in the member's own timezone. This used toISOString(), which is UTC:
   anywhere ahead of UTC (Europe, for one) local midnight on 1 October is still
   30 September in UTC, so "this month" came out as 2026-09-30, a goal saved as
   2026-10-01 no longer matched, and it moved to Past goals while the month was on. */
const asDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/* The week turns on Sunday, the month on the 1st. */
function periodStart(period, when){
  const d = when ? new Date(when) : new Date();
  d.setHours(0,0,0,0);
  if (period === 'month') return asDate(new Date(d.getFullYear(), d.getMonth(), 1));
  d.setDate(d.getDate() - d.getDay());
  return asDate(d);
}

/* The current period's start and the day either side. Goals saved from a device ahead
   of UTC before the fix above carry a start one day early, and a goal saved on one
   device should still count as current on another, so a day's slack either way is
   allowed. A week or a month apart can never fall inside it. */
function startsNear(start){
  const base = new Date(start + 'T12:00:00');
  return [-1, 0, 1].map(n => { const d = new Date(base); d.setDate(d.getDate() + n); return asDate(d); });
}
const currentStarts = period => startsNear(periodStart(period));
const isCurrentGoal = g => currentStarts(g.period).includes(g.period_start);

async function dbLoadGoals(profileId){
  const c = db(); if (!c || !authUser) return [];
  const who = profileId || authUser.id;
  const starts = [...currentStarts('week'), ...currentStarts('month')];
  const { data: goals } = await c.from('goals').select('*')
    .eq('profile_id', who).in('period_start', starts);
  const rows = goals || [];
  let checks = [];
  if (rows.length) {
    const { data } = await c.from('goal_checkins').select('*').in('goal_id', rows.map(g => g.id));
    checks = data || [];
  }
  const out = rows
    .filter(isCurrentGoal)   /* this week's, this month's */
    .map(g => {
      const mine = checks.filter(k => k.goal_id === g.id);
      return scoreGoal({
        id: g.id, period: g.period, periodStart: g.period_start,
        title: g.title, target: g.target, createdAt: g.created_at,
        checkDays: g.check_days || null, checkDates: g.check_dates || null,
        answers: Object.fromEntries(mine.map(k => [k.on_date, !!k.done]))
      });
    });
  if (who === authUser.id) state.goals = out;
  else if (state.people && state.people[who]) state.people[who].goals = out;
  return out;
}

/* Every goal you have set whose week or month is over, newest first. The
   current period's goals stay in state.goals; this is the record behind them. */
async function dbLoadGoalHistory(){
  const c = db(); if (!c || !authUser) return [];
  const { data: goals, error } = await c.from('goals').select('*')
    .eq('profile_id', authUser.id).order('period_start', { ascending: false }).limit(300);
  if (error) return null;
  const past = (goals || []).filter(g => !isCurrentGoal(g));
  let checks = [];
  if (past.length) {
    const { data } = await c.from('goal_checkins').select('goal_id,on_date,done').in('goal_id', past.map(g => g.id));
    checks = data || [];
  }
  state.goalHistory = past.map(g => scoreGoal({
    id: g.id, period: g.period, periodStart: g.period_start, title: g.title, target: g.target,
    createdAt: g.created_at,
    answers: Object.fromEntries(checks.filter(k => k.goal_id === g.id).map(k => [k.on_date, !!k.done]))
  }));
  return state.goalHistory;
}

async function dbAddGoal({ period, title, target, checkDays = null, checkDates = null }){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const text = String(title || '').trim();
  if (!text) return { error: { message: 'Give the goal a name.' } };
  const have = (state.goals || []).filter(g => g.period === period).length;
  if (have >= GOALS_PER_PERIOD) return { error: { message: `Three ${period === 'week' ? 'weekly' : 'monthly'} goals is the limit. Remove one first.` } };
  const { data, error } = await c.from('goals').insert({
    profile_id: authUser.id, period, period_start: periodStart(period),
    title: text, target: Number(target) || 1,
    /* only sent when used, so an every-day goal still saves before 016 is run */
    ...(checkDays ? { check_days: checkDays } : {}),
    ...(checkDates ? { check_dates: checkDates } : {})
  }).select().maybeSingle();
  if (error && /check_(days|dates)/.test(error.message || '')) return { error: { message: 'Asking on chosen days needs the latest database update (016). Pick "Every day" for now.' } };
  if (error) return { error };
  state.goals = [...(state.goals || []), scoreGoal({
    id: data.id, period, periodStart: data.period_start, title: text,
    target: Number(target) || 1, answers: {}, createdAt: data.created_at || new Date().toISOString(),
    checkDays, checkDates
  })];
  return { data: true };
}

/* Changing a goal after it is set: its name, its target, or when to ask. */
async function dbUpdateGoal(id, { title, target, checkDays = null, checkDates = null }){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const text = String(title || '').trim();
  if (!text) return { error: { message: 'Give the goal a name.' } };
  const row = { title: text, target: Number(target) || 1, check_days: checkDays, check_dates: checkDates };
  const { error } = await written(c.from('goals').update(row).eq('id', id).eq('profile_id', authUser.id),
    'That goal could not be changed.');
  if (error) return { error: /check_(days|dates)|schema cache/.test(error.message || '')
    ? { message: 'Goals can be edited once the latest database update (016) is run.' } : error };
  const g = (state.goals || []).find(x => x.id === id);
  if (g) { Object.assign(g, { title: text, target: Number(target) || 1, checkDays, checkDates }); scoreGoal(g); }
  return { data: true };
}

async function dbRemoveGoal(id){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await written(c.from('goals').delete()
    .eq('id', id).eq('profile_id', authUser.id), 'That goal could not be removed.');
  if (error) return { error };
  state.goals = (state.goals || []).filter(g => g.id !== id);
  if (state.goalHistory) state.goalHistory = state.goalHistory.filter(g => g.id !== id);
  return { data: true };
}

/* One answer per goal per day. Answering again corrects it rather than
   counting twice, which is what the unique index is there to guarantee. */
async function dbCheckIn(goalId, onDate, done){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const { error } = await c.from('goal_checkins')
    .upsert({ goal_id: goalId, profile_id: authUser.id, on_date: onDate, done: !!done },
            { onConflict: 'goal_id,on_date' });
  if (error) return { error };
  const g = (state.goals || []).find(x => x.id === goalId);
  /* Record the answer and recount. Changing yesterday's answer now moves
     the bar in whichever direction is true. */
  if (g) { (g.answers = g.answers || {})[onDate] = !!done; scoreGoal(g); }
  return { data: true };
}

/* The oldest day since a goal began that has not been answered yet, so the
   prompt catches up rather than only ever asking about yesterday. "Began" is
   the later of the period's start and the day the goal was set: a monthly goal
   set on the 4th used to be asked about the 1st, 2nd and 3rd. A goal with no
   recorded start (an old cached copy) asks about nothing until reloaded. */
/* Whether a goal is asked about on a given day: every day, on chosen weekdays,
   or on chosen dates. Asked the morning after, as ever. */
function goalAsksOn(g, d){
  if (g.checkDates && g.checkDates.length) return g.checkDates.includes(asDate(d));
  if (g.checkDays && g.checkDays.length) return g.checkDays.includes(d.getDay());
  return true;
}
function goalsAwaitingAnswer(){

  const today = new Date(); today.setHours(0,0,0,0);
  const out = [];
  for (const g of state.goals || []) {
    const from = new Date(g.periodStart + 'T00:00:00');
    const set = g.createdAt ? new Date(g.createdAt) : new Date(today);
    set.setHours(0,0,0,0);
    if (set > from) from.setTime(set.getTime());
    for (let d = new Date(from); d < today; d.setDate(d.getDate() + 1)) {
      const day = asDate(d);
      if (!goalAsksOn(g, d)) continue;
      if ((g.answers || {})[day] === undefined) { out.push({ goal: g, day }); break; }
    }
  }
  return out;
}

/* How many members train at each studio. A count, never names: it is the
   signal that makes a directory worth browsing, and it says nothing about
   who is in the room on a Tuesday. */
/* Counted over the last four weeks rather than this one, so the numbers do not
   drop to nothing every Sunday morning before anyone has planned her week. */
async function dbVenueCounts(){
  const c = db(); if (!c || !authUser) { state.venueCounts = {}; return {}; }
  const since = new Date(thisWeekStart() + 'T12:00:00'); since.setDate(since.getDate() - 22);
  let q = c.from('routines').select('venue_id,profile_id');
  if (ROUTINES_WEEKLY) q = q.gte('week_start', asDate(since));
  const { data } = await q;
  const seen = {}, counts = {};
  for (const r of data || []) {
    const key = r.venue_id + '|' + r.profile_id;
    if (seen[key]) continue;
    seen[key] = 1;
    counts[r.venue_id] = (counts[r.venue_id] || 0) + 1;
  }
  state.venueCounts = counts;
  return counts;
}

async function dbSaveProfileEdits(patch){
  const c = db(); if (!c || !authUser) return { error: { message: 'Not signed in.' } };
  const row = {};
  for (const [field, column] of Object.entries(EDITABLE)) {
    if (patch[field] === undefined) continue;
    row[column] = patch[field];
  }
  /* birth_year is derived, so it can never disagree with the date. */
  if (patch.birthDate !== undefined) row.birth_year = patch.birthDate ? Number(String(patch.birthDate).slice(0,4)) : null;
  if (!Object.keys(row).length) return { data: true };
  row.updated_at = new Date().toISOString();
  const { error } = await written(c.from('profiles').update(row).eq('id', authUser.id),
    'Those changes could not be saved.');
  if (error) return { error };
  return { data: true };
}
