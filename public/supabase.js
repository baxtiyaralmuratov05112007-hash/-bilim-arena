(() => {
  const SUPABASE_URL = "https://oyticsxeemkoxabqcxwy.supabase.co";
  const SUPABASE_KEY = "sb_publishable_23fjrcJ4Hih1i3uejeyYGg_xOw8nvoa";
  const SESSION_KEY = "bao_auth_session";
  const readSession = () => {
    try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); }
    catch { return null; }
  };
  const saveSession = value => {
    if (value?.access_token) {
      value.expires_at = value.expires_at || Math.floor(Date.now()/1000) + (value.expires_in || 3600);
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(value));
    } else sessionStorage.removeItem(SESSION_KEY);
  };
  async function raw(path, options = {}, token) {
    const headers = { apikey: SUPABASE_KEY, "Content-Type": "application/json", ...(options.headers || {}) };
    if (token) headers.Authorization = "Bearer " + token;
    const response = await fetch(SUPABASE_URL + path, { ...options, headers });
    const body = await response.text();
    let data = null;
    try { data = body ? JSON.parse(body) : null; } catch { data = body; }
    if (!response.ok) throw new Error(data?.msg || data?.message || data?.error_description || data?.error || "So‘rov bajarilmadi (" + response.status + ")");
    return data;
  }
  async function refresh() {
    const session = readSession();
    if (!session?.refresh_token) return null;
    const next = await raw("/auth/v1/token?grant_type=refresh_token", {
      method: "POST", body: JSON.stringify({ refresh_token: session.refresh_token })
    });
    saveSession(next);
    return next;
  }
  async function getSession() {
    let session = readSession();
    if (!session) return null;
    if (session.expires_at && session.expires_at < Math.floor(Date.now()/1000) + 45) {
      try { session = await refresh(); } catch { saveSession(null); return null; }
    }
    return session;
  }
  async function authRequest(path, body) {
    return raw(path, { method: "POST", body: JSON.stringify(body) });
  }
  const redirectUrl = () => window.location.origin + "/";
  async function signUp(email, password, displayName) {
    const data = await authRequest("/auth/v1/signup", {
      email, password, data: { display_name: displayName },
      options: { emailRedirectTo: redirectUrl() }
    });
    if (data?.access_token) saveSession(data);
    return data;
  }
  async function resendConfirmation(email) {
    return authRequest("/auth/v1/resend", { type: "signup", email });
  }
  async function verifySignupOtp(email, token) {
    const data = await authRequest("/auth/v1/verify", { type: "signup", email, token });
    if (data?.access_token) saveSession(data);
    return data;
  }
  async function signIn(email, password) {
    const data = await authRequest("/auth/v1/token?grant_type=password", { email, password });
    saveSession(data);
    return data;
  }
  async function signOut() {
    const session = await getSession();
    if (session?.access_token) {
      try { await raw("/auth/v1/logout", { method: "POST" }, session.access_token); } catch {}
    }
    saveSession(null);
  }
  async function currentUser() {
    const session = await getSession();
    if (!session?.access_token) return null;
    try { return await raw("/auth/v1/user", {}, session.access_token); }
    catch { saveSession(null); return null; }
  }
  async function rest(path, options = {}) {
    const session = await getSession();
    if (!session?.access_token) throw new Error("Avval akkauntingizga kiring.");
    return raw("/rest/v1/" + path, options, session.access_token);
  }
  async function saveProfile(user, displayName) {
    return rest("profiles?on_conflict=id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({ id: user.id, display_name: displayName || user.user_metadata?.display_name || user.email.split("@")[0] })
    });
  }
  async function listQuizzes() {
    return rest("quizzes?select=id,title,description,status,created_at&order=created_at.desc");
  }
  async function saveQuiz(title, questions) {
    const session = await getSession();
    const user = await currentUser();
    if (!session || !user) throw new Error("Sessiya tugagan. Qayta kiring.");
    const rows = await rest("quizzes?select=id", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({ owner_id: user.id, title, status: "published" })
    });
    const quiz = Array.isArray(rows) ? rows[0] : null;
    if (!quiz?.id) throw new Error("Viktorina bazaga saqlanmadi.");
    try {
      await rest("quiz_questions", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify(questions.map((q, index) => ({
          quiz_id: quiz.id, position: index, prompt: q.text,
          options: q.options, correct_option: q.correct,
          points: q.points || 1000, time_limit_seconds: q.time || 20
        })))
      });
    } catch (error) {
      try { await rest("quizzes?id=eq." + quiz.id, { method: "DELETE" }); } catch {}
      throw error;
    }
    return quiz;
  }
  window.BAOAuth = { signUp, signIn, signOut, currentUser, saveProfile, listQuizzes, saveQuiz, resendConfirmation, verifySignupOtp };
})();