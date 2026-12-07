(() => {
  const waitForAuth = () => {
    if (!window.BAOAuth) return setTimeout(waitForAuth, 30);
    init();
  };
  function init() {
    let currentUser = null;
    let authMode = "signin";
    let pendingVerification = false;
    let pendingDisplayName = "";
    let continueToHost = false;
    const main = document.querySelector("main");
    const header = document.querySelector("header");
    const style = document.createElement("style");
    style.textContent = `
      .bao-account-btn{border:1px solid #465575;background:#1b2740;color:#fff;border-radius:10px;padding:10px 14px;font-weight:700;cursor:pointer}
      .bao-auth-wrap{max-width:520px;margin:30px auto;background:#111a2d;border:1px solid #293653;border-radius:20px;padding:25px}
      .bao-auth-wrap h2{margin:8px 0 6px;font-size:30px}.bao-auth-wrap p{color:#9aa8c2;font-size:13px;line-height:1.5}
      .bao-auth-wrap label{display:block;color:#9aa8c2;font-size:10px;letter-spacing:1px;margin:15px 0 5px}
      .bao-auth-wrap input{width:100%;background:#0c1425;border:1px solid #30405e;color:white;border-radius:9px;padding:13px;margin:5px 0;outline:none}
      .bao-auth-wrap input:focus{border-color:#8b7cff}.bao-auth-note{font-size:12px;color:#9aa8c2;margin-top:12px;min-height:18px}
      .bao-link{background:none;border:0;color:#5de1d2;cursor:pointer;padding:12px 0;font-weight:700}
      .bao-quiz-row{display:flex;justify-content:space-between;align-items:center;gap:12px;background:#172239;border:1px solid #293653;padding:15px;border-radius:12px;margin:9px 0}
      .bao-quiz-row small{display:block;color:#9aa8c2;margin-top:4px}
      .bao-user-line{color:#9aa8c2;font-size:13px;margin:12px 0 20px;overflow-wrap:anywhere}
      @media(max-width:600px){.bao-auth-wrap{padding:18px}.bao-quiz-row{align-items:flex-start;flex-direction:column}}
    `;
    document.head.appendChild(style);

    const accountButton = document.createElement("button");
    accountButton.className = "bao-account-btn";
    accountButton.textContent = "Kirish / Ro‘yxatdan o‘tish";
    header.appendChild(accountButton);

    const authScreen = document.createElement("section");
    authScreen.id = "baoAuthScreen";
    authScreen.className = "screen";
    authScreen.innerHTML = `
      <button class="back" id="baoAuthBack">← Orqaga</button>
      <div class="bao-auth-wrap">
        <div class="eyebrow">BAO — BILIM ARENA ONLINE</div>
        <h2 id="baoAuthTitle">Akkauntga kirish</h2>
        <p id="baoAuthDesc">Viktorinalaringizni yaratish va saqlash uchun akkauntingizga kiring.</p>
        <form id="baoAuthForm">
          <div id="baoNameField" hidden><label>ISMINGIZ</label><input id="baoDisplayName" maxlength="60" placeholder="Ism va familiya"></div>
          <label>EMAIL</label><input id="baoEmail" type="email" required autocomplete="email" placeholder="example@gmail.com">
          <div id="baoPasswordField"><label>PAROL</label><input id="baoPassword" type="password" required minlength="8" autocomplete="current-password" placeholder="Kamida 8 ta belgi"></div>
          <div id="baoOtpField" hidden><label>EMAILGA KELGAN 6 XONALI KOD</label><input id="baoOtpCode" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" placeholder="123456"></div>
          <button class="btn primary full" id="baoAuthSubmit" type="submit">Kirish</button>
        </form>
        <div class="bao-auth-note" id="baoAuthNote" aria-live="polite"></div>
        <button class="bao-link" id="baoResendEmail" type="button" hidden>Tasdiqlash xatini qayta yuborish</button>
        <button class="bao-link" id="baoAuthToggle" type="button">Akkauntingiz yo‘qmi? Ro‘yxatdan o‘ting</button>
      </div>`;
    main.appendChild(authScreen);

    const dashboard = document.createElement("section");
    dashboard.id = "baoDashboard";
    dashboard.className = "screen";
    dashboard.innerHTML = `
      <button class="back" id="baoDashBack">← Bosh sahifa</button>
      <div class="section-head"><div class="eyebrow">SHAXSIY KABINET</div><h2>BAO boshqaruv paneli</h2><p>Viktorinalaringizni shu yerdan boshqaring.</p></div>
      <div class="panel">
        <b id="baoUserEmail"></b><div class="bao-user-line">Akkauntingiz faol.</div>
        <button class="btn primary full" id="baoNewQuiz">＋ Yangi viktorina yaratish</button>
        <div class="panel-title" style="margin-top:25px"><b>Mening viktorinalarim</b><span class="counter" id="baoQuizCount">0 ta</span></div>
        <div id="baoQuizList"><div class="waiting">Yuklanmoqda…</div></div>
        <button class="bao-link" id="baoSignOut">Akkauntdan chiqish</button>
      </div>`;
    main.appendChild(dashboard);

    const titleField = document.createElement("div");
    titleField.innerHTML = '<label style="display:block;color:#9aa8c2;font-size:10px;letter-spacing:1px;margin:8px 0">VIKTORINA NOMI</label><input id="baoQuizTitle" maxlength="120" value="Yangi viktorina" style="width:100%;background:#0c1425;border:1px solid #30405e;color:white;border-radius:9px;padding:12px;margin:5px 0 16px">';
    document.querySelector("#questionEditor").before(titleField);

    function showAuth(mode = "signin") {
      authMode = mode;
      pendingVerification = false;
      document.querySelector("#baoPasswordField").hidden = false;
      document.querySelector("#baoPassword").required = true;
      document.querySelector("#baoOtpField").hidden = true;
      document.querySelector("#baoAuthTitle").textContent = mode === "signup" ? "Yangi akkaunt yarating" : "Akkauntga kirish";
      document.querySelector("#baoAuthDesc").textContent = mode === "signup"
        ? "Email manzilingizni tasdiqlab, BAO platformasida viktorinalar yarating."
        : "Viktorinalaringizni yaratish va saqlash uchun akkauntingizga kiring.";
      document.querySelector("#baoNameField").hidden = mode !== "signup";
      document.querySelector("#baoPassword").autocomplete = mode === "signup" ? "new-password" : "current-password";
      document.querySelector("#baoAuthSubmit").textContent = mode === "signup" ? "Ro‘yxatdan o‘tish" : "Kirish";
      document.querySelector("#baoAuthToggle").textContent = mode === "signup"
        ? "Akkauntingiz bormi? Kirish"
        : "Akkauntingiz yo‘qmi? Ro‘yxatdan o‘ting";
      document.querySelector("#baoAuthNote").textContent = "";
      document.querySelector("#baoResendEmail").hidden = true;
      document.querySelector("#baoResendEmail").textContent = "Kodni qayta yuborish";
      show("baoAuthScreen");
    }
    async function refreshUser() {
      currentUser = await BAOAuth.currentUser();
      accountButton.textContent = currentUser ? "Kabinet" : "Kirish / Ro‘yxatdan o‘tish";
      return currentUser;
    }
    async function showDashboard() {
      if (!currentUser && !(await refreshUser())) return showAuth("signin");
      document.querySelector("#baoUserEmail").textContent = currentUser.email || "BAO foydalanuvchisi";
      show("baoDashboard");
      loadQuizzes();
    }
    async function loadQuizzes() {
      const list = document.querySelector("#baoQuizList");
      list.innerHTML = '<div class="waiting">Viktorinalar yuklanmoqda…</div>';
      try {
        const rows = await BAOAuth.listQuizzes();
        document.querySelector("#baoQuizCount").textContent = rows.length + " ta";
        list.innerHTML = rows.length ? rows.map(q => `
          <div class="bao-quiz-row"><div><b>${escapeHtml(q.title)}</b><small>${new Date(q.created_at).toLocaleDateString("uz-UZ")} · ${q.status === "published" ? "Faol" : "Qoralama"}</small></div><span class="counter">Saqlangan</span></div>
        `).join("") : '<div class="waiting">Hozircha viktorinalar yo‘q. Birinchi viktorinangizni yarating!</div>';
      } catch (error) {
        list.innerHTML = '<div class="error">' + escapeHtml(error.message) + '</div>';
      }
    }
    function friendlyAuthError(error) {
      const message = error?.message || "";
      if (/email_not_confirmed/i.test(message) || /email not confirmed/i.test(message))
        return "Emailingiz hali tasdiqlanmagan. Emailga yuborilgan 6 xonali kodni kiriting.";
      if (/over_email_send_rate_limit|email rate limit|429/i.test(message))
        return "Email yuborish vaqtinchalik cheklangan. Iltimos, biroz kutib, keyin xatni faqat bir marta qayta yuboring.";
      if (/redirect_to|redirect url|not allowed/i.test(message))
        return "Email tasdiqlash sozlamasida ruxsat etilgan manzilni tekshiring.";
      if (/already registered|already been registered/i.test(message))
        return "Bu email bilan akkaunt mavjud. Kirishga urinib ko‘ring yoki tasdiqlash kodini qayta yuboring.";
      return message || "Xatolik yuz berdi. Qayta urinib ko‘ring.";
    }
    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
    }

    accountButton.onclick = () => currentUser ? showDashboard() : showAuth("signin");
    document.querySelector("#baoAuthBack").onclick = () => show("home");
    document.querySelector("#baoDashBack").onclick = () => show("home");
    document.querySelector("#baoAuthToggle").onclick = () => showAuth(authMode === "signup" ? "signin" : "signup");
    document.querySelector("#baoResendEmail").onclick = async () => {
      const email = document.querySelector("#baoEmail").value.trim();
      const note = document.querySelector("#baoAuthNote");
      const button = document.querySelector("#baoResendEmail");
      if (!email) { note.textContent = "Avval email manzilingizni kiriting."; return; }
      button.disabled = true;
      note.textContent = "Tasdiqlash xati yuborilmoqda…";
      try {
        await BAOAuth.resendConfirmation(email);
        note.textContent = "Tasdiqlash kodi qayta yuborildi. Emailingizning Inbox va Spam papkalarini tekshiring.";
      } catch (error) {
        note.textContent = friendlyAuthError(error);
      } finally { button.disabled = false; }
    };
    document.querySelector("#baoNewQuiz").onclick = () => {
      role = "host";
      questions = [{ text:"", options:["","","",""], correct:0, time:20, points:1000 }];
      renderEditor();
      document.querySelector("#baoQuizTitle").value = "Yangi viktorina";
      show("hostSetup");
    };
    document.querySelector("#baoSignOut").onclick = async () => {
      await BAOAuth.signOut();
      currentUser = null;
      accountButton.textContent = "Kirish / Ro‘yxatdan o‘tish";
      toast("Akkauntdan chiqdingiz");
      show("home");
    };
    document.querySelector("#baoAuthForm").onsubmit = async event => {
      event.preventDefault();
      const note = document.querySelector("#baoAuthNote");
      const submit = document.querySelector("#baoAuthSubmit");
      submit.disabled = true;
      note.textContent = "Iltimos, kuting…";
      try {
        const email = document.querySelector("#baoEmail").value.trim();
        if (pendingVerification) {
          const token = document.querySelector("#baoOtpCode").value.trim();
          if (!/^\\d{6}$/.test(token)) throw new Error("6 xonali kodni to‘liq kiriting.");
          await BAOAuth.verifySignupOtp(email, token);
          currentUser = await BAOAuth.currentUser();
          if (!currentUser) throw new Error("Kod tasdiqlandi, ammo akkaunt ma’lumotlari olinmadi. Qayta kiring.");
          await BAOAuth.saveProfile(currentUser, pendingDisplayName);
          pendingVerification = false;
        } else {
        const password = document.querySelector("#baoPassword").value;
        if (authMode === "signup") {
          const displayName = document.querySelector("#baoDisplayName").value.trim();
          if (displayName.length < 2) throw new Error("Ismingizni kiriting.");
          const result = await BAOAuth.signUp(email, password, displayName);
          if (!result.access_token) {
            pendingVerification = true;
            pendingDisplayName = displayName;
            document.querySelector("#baoNameField").hidden = true;
            document.querySelector("#baoPasswordField").hidden = true;
            document.querySelector("#baoPassword").required = false;
            document.querySelector("#baoOtpField").hidden = false;
            document.querySelector("#baoAuthTitle").textContent = "Emailni tasdiqlash";
            document.querySelector("#baoAuthDesc").textContent = "Emailingizga yuborilgan 6 xonali kodni kiriting.";
            document.querySelector("#baoAuthSubmit").textContent = "Kodni tasdiqlash";
            document.querySelector("#baoOtpCode").focus();
            note.textContent = "Kod yuborildi. Inbox va Spam papkalarini tekshiring.";
            document.querySelector("#baoResendEmail").hidden = false;
            return;
          }
          currentUser = await BAOAuth.currentUser();
          if (currentUser) await BAOAuth.saveProfile(currentUser, displayName);
        } else {
          await BAOAuth.signIn(email, password);
          currentUser = await BAOAuth.currentUser();
          if (currentUser) await BAOAuth.saveProfile(currentUser);
        }
        }
        if (!currentUser) throw new Error("Akkaunt ma’lumotlarini olish imkoni bo‘lmadi.");
        accountButton.textContent = "Kabinet";
        toast("Xush kelibsiz!");
        if (continueToHost) {
          continueToHost = false;
          role = "host";
          show("hostSetup");
        } else showDashboard();
      } catch (error) {
        note.textContent = friendlyAuthError(error);
        if (/email_not_confirmed|email not confirmed/i.test(error?.message || "")) document.querySelector("#baoResendEmail").hidden = false;
      } finally {
        submit.disabled = false;
      }
    };

    document.querySelector("#hostMode").onclick = () => {
      role = "host";
      if (!currentUser) {
        continueToHost = true;
        showAuth("signin");
        return;
      }
      questions = [
        {text:"O‘zbekistonning poytaxti qaysi shahar?",options:["Samarqand","Toshkent","Buxoro","Xiva"],correct:1,time:20,points:1000},
        {text:"Bir kilometr necha metrga teng?",options:["100","500","1000","10000"],correct:2,time:15,points:1000},
        {text:"Quyosh sistemasidagi eng katta sayyora qaysi?",options:["Mars","Yer","Saturn","Yupiter"],correct:3,time:20,points:1000}
      ];
      renderEditor();
      show("hostSetup");
    };

    document.querySelector("#createGame").onclick = async () => {
      const valid = questions.filter(q => q.text.trim() && q.options.length === 4 && q.options.every(o => o.trim()));
      if (!valid.length) return toast("Kamida bitta to‘liq savol kiriting");
      const title = document.querySelector("#baoQuizTitle").value.trim();
      if (title.length < 2) return toast("Viktorina nomini kiriting");
      const button = document.querySelector("#createGame");
      button.disabled = true;
      button.textContent = "Viktorina saqlanmoqda…";
      try {
        const saved = await BAOAuth.saveQuiz(title, valid);
        socket.emit("createRoom", { questions: valid }, res => {
          if (!res?.ok) return toast("Xona yaratilmadi");
          roomCode = res.code;
          document.querySelector("#hostCode").textContent = roomCode;
          show("hostRoom");
          toast("Viktorina bazaga saqlandi va xona yaratildi");
        });
      } catch (error) {
        toast("Saqlashda xatolik: " + error.message);
      } finally {
        button.disabled = false;
        button.textContent = "Xona yaratish →";
      }
    };

    refreshUser().then(user => { if (user) accountButton.textContent = "Kabinet"; });
  }
  waitForAuth();
})();