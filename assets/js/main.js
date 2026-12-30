      const languageToggle = document.getElementById("language-toggle");
      const languageTranslations = {
        es: {
          pageTitle: "NUMEDEV — Victor Reynoso | Portafolio",
          metaDescription:
            "Portafolio de Victor Reynoso (@numedev) — Desarrollador de software especializado en HTML, CSS, Python, React Native y Expo.",
          brandLabel: "numedev — Ir al Inicio",
          mainNavigation: "Navegación principal",
          mobileNavigation: "Navegación móvil",
          dashboard: "Inicio",
          projects: "Proyectos",
          contact: "Contacto",
          availability: "Disponible para nuevos proyectos y colaboraciones",
          identity: "Identidad profesional",
          openInstagram: "Abrir Instagram de @numedev",
          verifiedProfile: "Perfil verificado",
          heroName: "Victor Reynoso",
          softwareDeveloper: "Desarrollador de software",
          openMenu: "Abrir menú",
          exploreProjects: "Explorar proyectos",
          goToContact: "Ir a contacto",
          social: "Redes",
          socialLinks: "Redes sociales de Victor Reynoso",
          githubVictor: "GitHub de Victor Reynoso",
          linkedinVictor: "LinkedIn de Victor Reynoso",
          instagramVictor: "Instagram de Victor Reynoso",
          profilePhoto: "Foto de perfil de Victor Reynoso",
          aboutEyebrow: "Sobre mí",
          aboutLead:
            "Me especializo en <strong>HTML, CSS y Python</strong>, tecnologías con las que desarrollo soluciones funcionales, interfaces modernas y experiencias web intuitivas. Cuento con certificaciones de <strong>Google en HTML y CSS, Microsoft en Python y Cisco en IT Essentials</strong>.",
          aboutLearning:
            "Actualmente estoy ampliando mis conocimientos en <strong>React Native y Expo</strong>, enfocado en el desarrollo de aplicaciones móviles modernas y multiplataforma.",
          aboutGoal:
            "Mi objetivo es evolucionar constantemente como desarrollador, dominar nuevas tecnologías y convertir ideas en soluciones digitales que generen impacto.",
          motto:
            "La tecnología es mi herramienta. La innovación, mi motivación. El código, mi lenguaje.",
          specialization: "Especialización",
          inProgress: "En formación activa",
          certifications: "Certificaciones",
          certHtmlCss: "HTML y CSS",
          certItEssentials: "Fundamentos de TI",
          projectsEyebrow: "02 // Portafolio",
          projectsDescription:
            "Sistemas y experiencias web desarrolladas con foco en arquitectura limpia, detalle visual y rendimiento.",
          production: "En producción · 2026",
          projectTitle: "Portfolio Personal",
          projectDescription:
            "Diseño y desarrollo de un portafolio personal moderno, minimalista e interactivo, enfocado en presentar mi identidad profesional y mis proyectos tecnológicos.",
          technologies: "TECNOLOGÍAS",
          visitProject: "Visitar proyecto",
          repositoryPending: "Enlace al repositorio pendiente de configurar",
          githubPending: "GitHub (enlace pendiente)",
          contactEyebrow: "03 // Contacto",
          contactDescription:
            "¿Tienes un proyecto, propuesta técnica o colaboración en mente? Envía un mensaje directo a Victor Reynoso.",
          directChannel: "CANAL DIRECTO",
          contactHeading: "Hablemos de ingeniería y producto",
          contactDetails:
            "Respondo consultas sobre desarrollo web, Python, aplicaciones móviles con React Native y colaboraciones tecnológicas.",
          previewNotice:
            "● Modo de vista previa local: el formulario valida los campos en vivo y no simula envíos exitosos sin un backend conectado.",
          fullName: "Nombre completo",
          namePlaceholder: "Ej. Laura Martínez",
          email: "Correo electrónico",
          emailPlaceholder: "nombre@empresa.com",
          subject: "Asunto",
          subjectPlaceholder: "Propuesta de proyecto o consulta técnica",
          message: "Mensaje",
          messagePlaceholder:
            "Cuéntame los objetivos, el contexto técnico o los plazos estimados...",
          formNotice:
            "Validación correcta. Este archivo HTML estático no tiene un backend conectado; configura un endpoint (por ejemplo, Formspree, Resend o <code>VITE_CONTACT_ENDPOINT</code>) para habilitar el envío real.",
          requiredFields: "* Campos obligatorios",
          sendMessage: "Enviar mensaje",
          validation: {
            nameRequired: "Por favor, introduce tu nombre completo.",
            nameShort: "Mínimo 2 caracteres.",
            emailRequired: "El correo electrónico es obligatorio.",
            emailInvalid: "Formato de correo inválido.",
            subjectRequired: "Indica un asunto para tu mensaje.",
            subjectShort: "Mínimo 3 caracteres.",
            messageRequired: "Escribe un mensaje antes de enviar.",
            messageShort: "Mínimo 10 caracteres.",
          },
        },
        en: {
          pageTitle: "NUMEDEV — Victor Reynoso | Portfolio",
          metaDescription:
            "Portfolio of Victor Reynoso (@numedev) — Software developer specializing in HTML, CSS, Python, React Native, and Expo.",
          brandLabel: "numedev — Go to Dashboard",
          mainNavigation: "Main navigation",
          mobileNavigation: "Mobile navigation",
          dashboard: "Dashboard",
          projects: "Projects",
          contact: "Contact",
          availability: "Available for new projects and collaborations",
          identity: "Professional identity",
          openInstagram: "Open @numedev on Instagram",
          verifiedProfile: "Verified profile",
          heroName: "Victor Reynoso",
          softwareDeveloper: "Software Developer",
          openMenu: "Open menu",
          exploreProjects: "Explore projects",
          goToContact: "Go to contact",
          social: "Social",
          socialLinks: "Victor Reynoso's social links",
          githubVictor: "Victor Reynoso on GitHub",
          linkedinVictor: "Victor Reynoso on LinkedIn",
          instagramVictor: "Victor Reynoso on Instagram",
          profilePhoto: "Victor Reynoso's profile photo",
          aboutEyebrow: "About me",
          aboutLead:
            "I specialize in <strong>HTML, CSS, and Python</strong>, building functional solutions, modern interfaces, and intuitive web experiences. I hold certifications from <strong>Google in HTML and CSS, Microsoft in Python, and Cisco in IT Essentials</strong>.",
          aboutLearning:
            "I am currently expanding my knowledge of <strong>React Native and Expo</strong>, focusing on building modern, cross-platform mobile applications.",
          aboutGoal:
            "My goal is to keep growing as a developer, master new technologies, and turn ideas into impactful digital solutions.",
          motto:
            "Technology is my tool. Innovation, my motivation. Code, my language.",
          specialization: "Specialization",
          inProgress: "Currently learning",
          certifications: "Certifications",
          certHtmlCss: "HTML and CSS",
          certItEssentials: "IT Essentials",
          projectsEyebrow: "02 // Portfolio",
          projectsDescription:
            "Web systems and experiences built with a focus on clean architecture, visual detail, and performance.",
          production: "In production · 2026",
          projectTitle: "Personal Portfolio",
          projectDescription:
            "Design and development of a modern, minimalist, interactive personal portfolio focused on presenting my professional identity and technology projects.",
          technologies: "TECHNOLOGIES",
          visitProject: "View project",
          repositoryPending: "Repository link not configured yet",
          githubPending: "GitHub (link pending)",
          contactEyebrow: "03 // Contact",
          contactDescription:
            "Have a project, technical proposal, or collaboration in mind? Send Victor Reynoso a message.",
          directChannel: "DIRECT CHANNEL",
          contactHeading: "Let's talk engineering and product",
          contactDetails:
            "I welcome inquiries about web development, Python, React Native mobile apps, and technology collaborations.",
          previewNotice:
            "● Local preview mode: the form validates fields live and does not simulate successful submissions without a connected backend.",
          fullName: "Full name",
          namePlaceholder: "e.g. Laura Martinez",
          email: "Email address",
          emailPlaceholder: "name@company.com",
          subject: "Subject",
          subjectPlaceholder: "Project proposal or technical inquiry",
          message: "Message",
          messagePlaceholder:
            "Tell me about your goals, technical context, or estimated timeline...",
          formNotice:
            "Validation successful. This static HTML file has no backend connected; configure an endpoint (e.g. Formspree, Resend, or <code>VITE_CONTACT_ENDPOINT</code>) to enable actual submissions.",
          requiredFields: "* Required fields",
          sendMessage: "Send message",
          validation: {
            nameRequired: "Please enter your full name.",
            nameShort: "At least 2 characters.",
            emailRequired: "Email address is required.",
            emailInvalid: "Invalid email format.",
            subjectRequired: "Please enter a subject.",
            subjectShort: "At least 3 characters.",
            messageRequired: "Please enter a message before sending.",
            messageShort: "At least 10 characters.",
          },
        },
      };

      let currentLanguage = "es";
      let roleText = "";
      let restartTypewriter = null;

      function applyLanguage(language) {
        currentLanguage = language === "en" ? "en" : "es";
        const translations = languageTranslations[currentLanguage];
        document.documentElement.lang = currentLanguage;
        document.title = translations.pageTitle;
        document.querySelector('meta[name="description"]').content =
          translations.metaDescription;

        document.querySelectorAll("[data-i18n]").forEach((element) => {
          const translation = translations[element.dataset.i18n];
          if (translation !== undefined) element.textContent = translation;
        });
        document.querySelectorAll("[data-i18n-html]").forEach((element) => {
          const translation = translations[element.dataset.i18nHtml];
          if (translation !== undefined) element.innerHTML = translation;
        });
        [
          { key: "aria", name: "aria-label" },
          { key: "title", name: "title" },
          { key: "placeholder", name: "placeholder" },
          { key: "alt", name: "alt" },
        ].forEach(({ key, name }) => {
          document
            .querySelectorAll(`[data-i18n-${key}]`)
            .forEach((element) => {
              const translationKey =
                element.dataset[
                  `i18n${key[0].toUpperCase()}${key.slice(1)}`
                ];
              const translation = translations[translationKey];
              if (translation !== undefined) {
                element.setAttribute(name, translation);
              }
            });
        });

        const targetLanguage = currentLanguage === "es" ? "en" : "es";
        languageToggle.querySelector("span").textContent =
          targetLanguage.toUpperCase();
        languageToggle.setAttribute(
          "aria-label",
          currentLanguage === "es"
            ? "Cambiar idioma a inglés"
            : "Switch language to Spanish"
        );
        languageToggle.setAttribute(
          "title",
          currentLanguage === "es"
            ? "Cambiar idioma a inglés"
            : "Switch language to Spanish"
        );
        languageToggle.setAttribute(
          "aria-pressed",
          String(currentLanguage === "en")
        );
        const themeButton = document.getElementById("theme-toggle");
        const isLight = document.documentElement.classList.contains("light");
        themeButton.setAttribute(
          "aria-label",
          currentLanguage === "es"
            ? isLight
              ? "Cambiar a modo oscuro"
              : "Cambiar a modo claro"
            : isLight
              ? "Switch to dark mode"
              : "Switch to light mode"
        );
        themeButton.setAttribute(
          "title",
          currentLanguage === "es" ? "Cambiar tema" : "Change theme"
        );

        roleText = translations.softwareDeveloper;
        if (restartTypewriter) restartTypewriter();
      }

      let savedLanguage = null;
      try {
        savedLanguage = localStorage.getItem("portfolio-language");
      } catch (_) {}
      applyLanguage(savedLanguage || "es");

      languageToggle.addEventListener("click", () => {
        const nextLanguage = currentLanguage === "es" ? "en" : "es";
        applyLanguage(nextLanguage);
        try {
          localStorage.setItem("portfolio-language", nextLanguage);
        } catch (_) {}

        fields.forEach((field) => {
          if (field.input.classList.contains("error")) validateField(field);
        });
      });

// Tema claro/oscuro con preferencia persistente
      const themeToggle = document.getElementById("theme-toggle");
      const themeMeta = document.querySelector('meta[name="theme-color"]');

      function applyTheme(theme) {
        const isLight = theme === "light";
        document.documentElement.classList.toggle("light", isLight);
        themeToggle.setAttribute(
          "aria-label",
          currentLanguage === "es"
            ? isLight
              ? "Cambiar a modo oscuro"
              : "Cambiar a modo claro"
            : isLight
              ? "Switch to dark mode"
              : "Switch to light mode"
        );
        themeToggle.setAttribute(
          "aria-pressed",
          String(isLight)
        );
        themeToggle.setAttribute(
          "title",
          currentLanguage === "es" ? "Cambiar tema" : "Change theme"
        );
        themeMeta.setAttribute("content", isLight ? "#f4f7fa" : "#050608");
      }

      let savedTheme = null;
      try {
        savedTheme = localStorage.getItem("portfolio-theme");
      } catch (_) {}

      applyTheme(savedTheme || "dark");

      themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.classList.contains("light")
          ? "dark"
          : "light";
        applyTheme(nextTheme);
        try {
          localStorage.setItem("portfolio-theme", nextTheme);
        } catch (_) {}
      });

      // Año dinámico en footer
      document.getElementById("year").textContent = String(
        new Date().getFullYear()
      );

      // Avatar estático (muestra la foto si existe o las iniciales VR)
      const avatarImg = document.getElementById("avatar-img");
      const avatarFallback = document.getElementById("avatar-fallback");

      avatarImg.addEventListener("load", () => {
        avatarImg.style.display = "block";
        avatarFallback.style.display = "none";
      });

      avatarImg.addEventListener("error", () => {
        avatarImg.style.display = "none";
        avatarFallback.style.display = "flex";
      });

      avatarImg.src = "assets/images/victor-reynoso.JPEG";

      // Animación de título por carácter
      const heroEl = document.getElementById("hero-name");
      const words = "Victor Reynoso".split(" ");
      let charIdx = 0;
      words.forEach((word) => {
        const wordSpan = document.createElement("span");
        wordSpan.className = "hero-word";
        word.split("").forEach((ch) => {
          const mask = document.createElement("span");
          mask.className = "hero-char-mask";
          const charSpan = document.createElement("span");
          charSpan.className = "hero-char";
          charSpan.textContent = ch;
          charSpan.style.animationDelay = `${0.08 + charIdx * 0.032}s`;
          charIdx += 1;
          mask.appendChild(charSpan);
          wordSpan.appendChild(mask);
        });
        heroEl.appendChild(wordSpan);
      });

      // Efecto Typewriter
      const twEl = document.getElementById("typewriter-text");
      roleText = languageTranslations[currentLanguage].softwareDeveloper;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduced) {
        restartTypewriter = () => {
          twEl.textContent = roleText;
        };
        restartTypewriter();
      } else {
        let count = 0;
        let phase = "typing";
        function tick() {
          if (phase === "typing") {
            if (count < roleText.length) {
              count += 1;
              const current = roleText.slice(0, count);
              twEl.textContent = current;
              typewriterTimer = setTimeout(tick, 90 + ((count * 17) % 46));
            } else {
              phase = "pausing";
              typewriterTimer = setTimeout(tick, 1800);
            }
          } else if (phase === "pausing") {
            phase = "deleting";
            typewriterTimer = setTimeout(tick, 70);
          } else if (phase === "deleting") {
            if (count > 0) {
              count -= 1;
              const current = roleText.slice(0, count);
              twEl.textContent = current;
              typewriterTimer = setTimeout(tick, 70);
            } else {
              phase = "typing";
              typewriterTimer = setTimeout(tick, 500);
            }
          }
        }
        let typewriterTimer = null;
        restartTypewriter = () => {
          clearTimeout(typewriterTimer);
          count = 0;
          phase = "typing";
          twEl.textContent = "";
          typewriterTimer = setTimeout(tick, 220);
        };
        restartTypewriter();
      }

      // Navegación entre secciones con soporte de hash URL
      const menuToggle = document.getElementById("menu-toggle");
      const mobileNav = document.getElementById("mobile-nav");
      const validSections = new Set(["dashboard", "projects", "contact"]);

      function closeMobileNav() {
        mobileNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }

      function navigate(sectionId, updateHash = true) {
        const target = validSections.has(sectionId) ? sectionId : "dashboard";

        document.querySelectorAll(".section").forEach((sec) => {
          sec.classList.toggle("active", sec.id === `section-${target}`);
        });

        document.querySelectorAll("[data-nav]").forEach((btn) => {
          if (btn.classList.contains("brand-btn")) return;
          const isCurrent = btn.getAttribute("data-nav") === target;
          btn.classList.toggle("active", isCurrent);
          if (isCurrent) {
            btn.setAttribute("aria-current", "page");
          } else {
            btn.removeAttribute("aria-current");
          }

          const indicator = btn.querySelector(".mobile-indicator");
          if (indicator) {
            indicator.textContent = isCurrent ? "●" : "→";
          }
        });

        if (updateHash && window.location.hash !== `#${target}`) {
          history.replaceState(null, "", `#${target}`);
        }

        closeMobileNav();
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }

      document.querySelectorAll("[data-nav]").forEach((btn) => {
        btn.addEventListener("click", () =>
          navigate(btn.getAttribute("data-nav"))
        );
      });

      menuToggle.addEventListener("click", () => {
        const open = mobileNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });

      document.addEventListener("click", (e) => {
        if (
          mobileNav.classList.contains("open") &&
          !mobileNav.contains(e.target) &&
          !menuToggle.contains(e.target)
        ) {
          closeMobileNav();
        }
      });

      window.addEventListener("hashchange", () => {
        const hash = window.location.hash.replace("#", "");
        if (validSections.has(hash)) navigate(hash, false);
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMobileNav();
        const tag = e.target && e.target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (e.key === "1") navigate("dashboard");
        if (e.key === "2") navigate("projects");
        if (e.key === "3") navigate("contact");
      });

      const initialHash = window.location.hash.replace("#", "");
      if (validSections.has(initialHash)) {
        navigate(initialHash, false);
      }

      // Validación de formulario
      const form = document.getElementById("contact-form");
      const notice = document.getElementById("form-notice");
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      const fields = [
        {
          input: document.getElementById("f-name"),
          err: document.getElementById("err-name"),
          validate: (v) => {
            const validation = languageTranslations[currentLanguage].validation;
            return (
              !v
                ? validation.nameRequired
                : v.length < 2
                  ? validation.nameShort
                  : ""
            );
          },
        },
        {
          input: document.getElementById("f-email"),
          err: document.getElementById("err-email"),
          validate: (v) => {
            const validation = languageTranslations[currentLanguage].validation;
            return (
              !v
                ? validation.emailRequired
                : !emailRe.test(v)
                  ? validation.emailInvalid
                  : ""
            );
          },
        },
        {
          input: document.getElementById("f-subject"),
          err: document.getElementById("err-subject"),
          validate: (v) => {
            const validation = languageTranslations[currentLanguage].validation;
            return (
              !v
                ? validation.subjectRequired
                : v.length < 3
                  ? validation.subjectShort
                  : ""
            );
          },
        },
        {
          input: document.getElementById("f-message"),
          err: document.getElementById("err-message"),
          validate: (v) => {
            const validation = languageTranslations[currentLanguage].validation;
            return (
              !v
                ? validation.messageRequired
                : v.length < 10
                  ? validation.messageShort
                  : ""
            );
          },
        },
      ];

      function validateField({ input, err, validate }) {
        const msg = validate(input.value.trim());
        err.textContent = msg;
        input.classList.toggle("error", Boolean(msg));
        return !msg;
      }

      fields.forEach((field) => {
        field.input.addEventListener("input", () => {
          if (field.input.classList.contains("error")) {
            validateField(field);
          }
        });
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        notice.style.display = "none";

        let valid = true;
        fields.forEach((field) => {
          if (!validateField(field)) valid = false;
        });

        if (valid) {
          notice.style.display = "flex";
        }
      });
