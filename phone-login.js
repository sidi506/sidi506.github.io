/* SENVO: phone-number sign-in (on top of the existing email login) + one-time welcome message.
   To undo: remove the script tag from index.html. Existing accounts (email) keep working. */
(function () {
  var DOMAIN = "@phone.senvo.mr";

  var TXT = {
    ar: {
      ph: "رقم الهاتف أو البريد الإلكتروني",
      bad: "رقم الهاتف غير صحيح، اكتب 8 أرقام",
      title: "أهلاً بك في SENVO",
      items: [
        "تصفّح منتجات ومتاجر موريتانية في مكان واحد",
        "احفظ ما يعجبك في المفضلة",
        "تواصل مع البائع مباشرة عبر واتساب",
        "عندك متجر؟ أنشئه مجاناً، وأضف منتجاتك وشاركها مع زبائنك"
      ],
      go: "ابدأ"
    },
    fr: {
      ph: "Numéro de téléphone ou e-mail",
      bad: "Numéro invalide, saisissez 8 chiffres",
      title: "Bienvenue sur SENVO",
      items: [
        "Parcourez des produits et des boutiques mauritaniens au même endroit",
        "Enregistrez vos produits préférés en favoris",
        "Contactez le vendeur directement sur WhatsApp",
        "Vous avez une boutique ? Créez-la gratuitement, ajoutez vos produits et partagez-la avec vos clients"
      ],
      go: "Commencer"
    },
    en: {
      ph: "Phone number or email",
      bad: "Invalid number, enter 8 digits",
      title: "Welcome to SENVO",
      items: [
        "Browse Mauritanian products and shops in one place",
        "Save what you like to your favorites",
        "Contact the seller directly on WhatsApp",
        "Have a shop? Create it for free, add your products and share it with your customers"
      ],
      go: "Get started"
    }
  };

  function getLang() {
    var l = "ar";
    try {
      if (typeof lang !== "undefined" && lang) l = lang;
      else l = localStorage.getItem("lang") || "ar";
    } catch (e) {}
    return TXT[l] ? l : "ar";
  }

  // "22 12 34 56", "+222 22123456", "0022222123456" -> "22123456"; returns "" if invalid
  function normalizePhone(v) {
    var d = String(v || "").replace(/\D/g, "");
    if (d.indexOf("00") === 0) d = d.slice(2);
    if (d.length === 11 && d.indexOf("222") === 0) d = d.slice(3);
    return d.length === 8 ? d : "";
  }

  function showWelcome() {
    if (document.getElementById("senvoWelcome")) return;
    var l = getLang(), t = TXT[l];
    var rtl = l === "ar";
    var ov = document.createElement("div");
    ov.id = "senvoWelcome";
    ov.style.cssText = "position:fixed;inset:0;z-index:99998;background:rgba(7,21,47,.7);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;";
    var card = document.createElement("div");
    card.style.cssText = "background:#fff;border-radius:22px;max-width:360px;width:100%;padding:24px 20px;box-shadow:0 16px 40px rgba(7,21,47,.35);font-family:Tahoma,'Segoe UI',sans-serif;direction:" + (rtl ? "rtl" : "ltr") + ";text-align:" + (rtl ? "right" : "left") + ";";
    var h = document.createElement("h2");
    h.textContent = t.title;
    h.style.cssText = "margin:0 0 14px;font-size:22px;font-weight:800;color:#0755D9;";
    card.appendChild(h);
    for (var i = 0; i < t.items.length; i++) {
      var p = document.createElement("p");
      p.textContent = "• " + t.items[i];
      p.style.cssText = "margin:0 0 10px;font-size:15px;line-height:1.7;color:#07152F;";
      card.appendChild(p);
    }
    var b = document.createElement("button");
    b.textContent = t.go;
    b.style.cssText = "width:100%;margin-top:10px;padding:13px;border:0;border-radius:14px;background:linear-gradient(135deg,#0755D9,#087FFF);color:#fff;font-size:17px;font-weight:800;cursor:pointer;";
    b.onclick = function () {
      ov.remove();
    };
    card.appendChild(b);
    ov.appendChild(card);
    document.body.appendChild(ov);
  }

  async function maybeWelcome() {
    try {
      var s = await sb.auth.getSession();
      var u = s && s.data && s.data.session && s.data.session.user;
      if (!u) return;
      var key = "senvo_welcome_" + u.id;
      try {
        if (localStorage.getItem(key)) return;
        localStorage.setItem(key, "1");
      } catch (e) {}
      setTimeout(showWelcome, 500);
    } catch (e) {}
  }

  function patchField() {
    var el = document.getElementById("aemail");
    if (!el) return;
    el.type = "text";
    el.setAttribute("autocomplete", "username");
    el.placeholder = TXT[getLang()].ph;
  }

  var patched = false;
  function patch() {
    if (patched) return;
    var origAuth = window.authAct;
    var origRender = window.renderModal;
    if (typeof origAuth !== "function") return;
    patched = true;

    window.authAct = async function (mode) {
      var el = document.getElementById("aemail");
      var raw = el ? el.value : "";
      var swapped = false;
      if (el && raw.trim() && raw.indexOf("@") < 0) {
        var d = normalizePhone(raw);
        if (!d) {
          var note = document.getElementById("note");
          if (note) note.textContent = TXT[getLang()].bad;
          return;
        }
        el.value = d + DOMAIN;
        swapped = true;
      }
      var p;
      try {
        p = origAuth.call(this, mode); // reads the field synchronously, before its first await
      } finally {
        if (swapped && el) el.value = raw;
      }
      await p;
      maybeWelcome();
    };

    if (typeof origRender === "function") {
      window.renderModal = function () {
        var r = origRender.apply(this, arguments);
        patchField();
        return r;
      };
    }
    patchField();
  }

  window.senvoPhone = normalizePhone;

  document.addEventListener("DOMContentLoaded", patch);
  window.addEventListener("load", patch);
})();
