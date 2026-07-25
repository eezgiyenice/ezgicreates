(function () {
    const translations = {
        tr: {
            nav_gallery: "Galeri",
            nav_about: "Hakkımda",
            nav_contact: "İletişim",
            nav_3d_gallery: "3D Galeri",
            nav_back_home: "Ana Sayfa",
            hero_title: "Ezgi'nin Resim Sergisi",
            hero_subtitle: "Hoş Geldiniz",
            about_title: "Ben kimim?",
            contact_title: "İletişim",
            contact_name_label: "İsim:",
            contact_email_label: "E-posta:",
            form_name_placeholder: "Adınız",
            form_message_placeholder: "Mesajınız...",
            form_submit: "Gönder",
            footer_copyright: "© 2026 Ezgi Yenice. Tüm hakları saklıdır.",
            enter_gallery: "Galeriye Gir",
            enter_hint: "Hareket etmek için WASD veya ok tuşları, etrafa bakmak için fareyi kullanın. Çıkmak için ESC.",
            loading: "Yükleniyor...",
            size_label: "Ölçü",
            medium_label: "Teknik",
            mobile_notice: "3D galeri deneyimi masaüstü tarayıcılarda daha iyi çalışır. Aşağıda eserleri inceleyebilirsiniz.",
            gallery_3d_title: "3D Sergi Salonu"
        },
        en: {
            nav_gallery: "Gallery",
            nav_about: "About",
            nav_contact: "Contact",
            nav_3d_gallery: "3D Gallery",
            nav_back_home: "Home",
            hero_title: "Ezgi's Art Exhibition",
            hero_subtitle: "Welcome",
            about_title: "About Me",
            contact_title: "Contact",
            contact_name_label: "Name:",
            contact_email_label: "Email:",
            form_name_placeholder: "Your Name",
            form_message_placeholder: "Your Message...",
            form_submit: "Send",
            footer_copyright: "© 2026 Ezgi Yenice. All rights reserved.",
            enter_gallery: "Enter Gallery",
            enter_hint: "Use WASD or arrow keys to move, mouse to look around. Press ESC to exit.",
            loading: "Loading...",
            size_label: "Size",
            medium_label: "Medium",
            mobile_notice: "The 3D gallery experience works best on desktop browsers. You can browse the artworks below.",
            gallery_3d_title: "3D Exhibition Room"
        }
    };

    function getLang() {
        return localStorage.getItem("ezgi-lang") || "tr";
    }

    function setLang(lang) {
        localStorage.setItem("ezgi-lang", lang);
        apply(lang);
    }

    function t(key) {
        const lang = getLang();
        return (translations[lang] && translations[lang][key]) || translations.tr[key] || key;
    }

    function apply(lang) {
        document.documentElement.lang = lang;
        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            const value = translations[lang][key];
            if (value === undefined) return;
            if (el.hasAttribute("data-i18n-placeholder")) {
                el.setAttribute("placeholder", value);
            } else {
                el.textContent = value;
            }
        });
        document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
            btn.textContent = lang === "tr" ? "EN" : "TR";
        });
        document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
    }

    function toggleLang() {
        setLang(getLang() === "tr" ? "en" : "tr");
    }

    window.i18n = { t, getLang, setLang, toggleLang, translations };

    document.addEventListener("DOMContentLoaded", () => {
        apply(getLang());
        document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
            btn.addEventListener("click", toggleLang);
        });
    });
})();
