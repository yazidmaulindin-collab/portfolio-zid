(() => {
  'use strict';

  // ==========================================
  // HELPER
  // ==========================================
  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];


  // ==========================================
  // INITIALIZE
  // ==========================================
  document.addEventListener('DOMContentLoaded', () => {

    /*
     * Setiap fitur dijalankan secara terpisah.
     * Kalau satu fitur error, fitur lainnya
     * tetap berjalan.
     */
    const features = [
      initTheme,
      initMobileMenu,
      initTyping,
      initReveal,
      initCounters,
      initFilters,
      initProjectModal,
      initContactForm,
      initBackTop,
      initActiveNav,
      initCursorGlow
    ];

    features.forEach(fn => {
      try {
        fn();
      } catch (error) {
        console.error(
          `[Portfolio] ${fn.name} failed:`,
          error
        );
      }
    });


    // Tahun footer otomatis
    const year = $('#year');

    if (year) {
      year.textContent =
        new Date().getFullYear();
    }

  });


  // ==========================================
  // DARK / LIGHT MODE
  // ==========================================
  function initTheme() {

    const toggle = $('#themeToggle');

    if (!toggle) return;


    // Ambil theme yang tersimpan
    const saved =
      localStorage.getItem('yazid-theme');


    // Cek theme bawaan sistem
    const systemLight =
      window.matchMedia(
        '(prefers-color-scheme: light)'
      ).matches;


    // Gunakan light mode jika sebelumnya
    // sudah dipilih atau sistem menggunakan light
    if (
      saved === 'light' ||
      (!saved && systemLight)
    ) {
      document.body.classList.add('light');
    }


    updateThemeIcon();


    // Ketika tombol theme ditekan
    toggle.addEventListener(
      'click',
      () => {

        document.body.classList.toggle(
          'light'
        );


        // Simpan pilihan user
        localStorage.setItem(
          'yazid-theme',
          document.body.classList.contains(
            'light'
          )
            ? 'light'
            : 'dark'
        );


        updateThemeIcon();

      }
    );


    function updateThemeIcon() {

      const icon =
        $('i', toggle);

      if (!icon) return;


      icon.className =
        document.body.classList.contains(
          'light'
        )
          ? 'fa-solid fa-sun'
          : 'fa-solid fa-moon';

    }

  }


  // ==========================================
  // MOBILE MENU
  // ==========================================
  function initMobileMenu() {

    const btn =
      $('#menuToggle');

    const menu =
      $('#navMenu');


    if (!btn || !menu) return;


    // Buka / tutup menu
    btn.addEventListener(
      'click',
      () => {

        const open =
          menu.classList.toggle(
            'open'
          );


        btn.setAttribute(
          'aria-expanded',
          String(open)
        );


        const icon =
          $('i', btn);


        if (icon) {

          icon.className =
            open
              ? 'fa-solid fa-xmark'
              : 'fa-solid fa-bars';

        }

      }
    );


    // Ketika link diklik,
    // menu otomatis ditutup
    $$('#navMenu a')
      .forEach(link => {

        link.addEventListener(
          'click',
          () => {

            menu.classList.remove(
              'open'
            );


            btn.setAttribute(
              'aria-expanded',
              'false'
            );


            const icon =
              $('i', btn);


            if (icon) {

              icon.className =
                'fa-solid fa-bars';

            }

          }
        );

      });


    // Klik di luar menu
    // otomatis menutup menu
    document.addEventListener(
      'click',
      event => {

        if (
          !menu.contains(
            event.target
          ) &&
          !btn.contains(
            event.target
          )
        ) {

          menu.classList.remove(
            'open'
          );


          btn.setAttribute(
            'aria-expanded',
            'false'
          );


          const icon =
            $('i', btn);


          if (icon) {

            icon.className =
              'fa-solid fa-bars';

          }

        }

      }
    );

  }


  // ==========================================
  // TYPING EFFECT
  // ==========================================
  function initTyping() {

    const el =
      $('#typing');


    if (!el) return;


    const words = [
      'Web Developer',
      'Full Stack Developer',
      'Problem Solver'
    ];


    let wordIndex = 0;

    let charIndex = 0;

    let deleting = false;


    const tick = () => {

      const word =
        words[wordIndex];


      // Hapus huruf
      if (deleting) {

        charIndex--;

      }

      // Tambahkan huruf
      else {

        charIndex++;

      }


      el.textContent =
        word.slice(
          0,
          charIndex
        );


      let delay =
        deleting
          ? 45
          : 80;


      // Kalau sudah selesai mengetik
      if (
        !deleting &&
        charIndex === word.length
      ) {

        deleting = true;

        delay = 1700;

      }


      // Kalau sudah selesai menghapus
      if (
        deleting &&
        charIndex === 0
      ) {

        deleting = false;


        wordIndex =
          (wordIndex + 1) %
          words.length;


        delay = 450;

      }


      window.setTimeout(
        tick,
        delay
      );

    };


    tick();

  }


  // ==========================================
  // SCROLL REVEAL
  // ==========================================
  function initReveal() {

    const items =
      $$('.reveal');


    if (!items.length) return;


    /*
     * Penting:
     *
     * Elemen .reveal jangan langsung
     * disembunyikan sebelum JS berjalan.
     *
     * Kita tambahkan reveal-ready hanya
     * setelah JS aktif.
     */
    items.forEach(
      el => {
        el.classList.add(
          'reveal-ready'
        );
      }
    );


    // Fungsi untuk menampilkan elemen
    const show = el => {

      el.classList.add(
        'visible'
      );


      el.classList.remove(
        'reveal-ready'
      );

    };


    // Jika browser tidak mendukung
    // IntersectionObserver
    if (
      !(
        'IntersectionObserver'
        in window
      )
    ) {

      items.forEach(show);

      return;

    }


    const observer =
      new IntersectionObserver(
        entries => {

          entries.forEach(
            entry => {

              if (
                entry.isIntersecting
              ) {

                show(
                  entry.target
                );


                observer.unobserve(
                  entry.target
                );

              }

            }
          );

        },
        {
          threshold: 0.08,

          rootMargin:
            '0px 0px -5% 0px'
        }
      );


    // Pantau semua element reveal
    items.forEach(
      el => observer.observe(el)
    );


    /*
     * HERO harus langsung tampil.
     *
     * Ini yang mencegah halaman terlihat
     * kosong ketika pertama dibuka.
     */
    items
      .filter(
        el =>
          el.closest('.hero')
      )
      .forEach(show);

  }


  // ==========================================
  // COUNTER ANIMATION
  // ==========================================
  function initCounters() {

    const counters =
      $$('[data-target]');


    if (!counters.length) return;


    const run = el => {

      const target =
        Number(
          el.dataset.target
        ) || 0;


      const duration = 850;

      const start =
        performance.now();


      const frame = now => {

        const progress =
          Math.min(
            (now - start) /
              duration,
            1
          );


        // Easing supaya animasi
        // lebih smooth
        const eased =
          1 -
          Math.pow(
            1 - progress,
            3
          );


        el.textContent =
          Math.floor(
            target * eased
          );


        if (progress < 1) {

          requestAnimationFrame(
            frame
          );

        }

        else {

          el.textContent =
            `${target}+`;

        }

      };


      requestAnimationFrame(
        frame
      );

    };


    // Fallback jika IntersectionObserver
    // tidak tersedia
    if (
      !(
        'IntersectionObserver'
        in window
      )
    ) {

      counters.forEach(run);

      return;

    }


    const observer =
      new IntersectionObserver(
        entries => {

          entries.forEach(
            entry => {

              if (
                entry.isIntersecting
              ) {

                run(
                  entry.target
                );


                observer.unobserve(
                  entry.target
                );

              }

            }
          );

        },
        {
          threshold: 0.6
        }
      );


    counters.forEach(
      el =>
        observer.observe(el)
    );

  }


  // ==========================================
  // PROJECT FILTER
  // ==========================================
  function initFilters() {

    const buttons =
      $$('.filter-bar button');


    const cards =
      $$('.project-card');


    const empty =
      $('#emptyState');


    if (
      !buttons.length ||
      !cards.length
    ) {
      return;
    }


    buttons.forEach(
      button => {

        button.addEventListener(
          'click',
          () => {


            // Update tombol aktif
            buttons.forEach(
              btn => {

                btn.classList.toggle(
                  'active',
                  btn === button
                );

              }
            );


            const filter =
              button.dataset.filter;


            let visible = 0;


            cards.forEach(
              card => {

                const tags =
                  (
                    card.dataset.tags ||
                    ''
                  )
                    .split(/\s+/)
                    .filter(Boolean);


                const show =
                  filter === 'all' ||
                  tags.includes(
                    filter
                  );


                card.classList.toggle(
                  'is-hidden',
                  !show
                );


                if (show) {

                  visible++;


                  // Restart animasi
                  card.style.animation =
                    'none';


                  requestAnimationFrame(
                    () => {

                      card.style.animation =
                        'fadeSlide .45s ease both';

                    }
                  );

                }

              }
            );


            // Empty state
            if (empty) {

              empty.classList.toggle(
                'show',
                visible === 0
              );

            }

          }
        );

      }
    );

  }


  // ==========================================
  // PROJECT MODAL
  // ==========================================
  function initProjectModal() {

    const modal =
      $('#projectModal');


    const close =
      $('#modalClose');


    if (!modal) return;


    // ==============================
    // OPEN MODAL
    // ==============================
    const open = card => {

      const title =
        $('#modalTitle');


      const desc =
        $('#modalDesc');


      const tags =
        $('#modalTags');


      // Judul
      if (title) {

        title.textContent =
          card.dataset.title ||
          'Project';

      }


      // Deskripsi
      if (desc) {

        desc.textContent =
          card.dataset.desc ||
          'Project details.';

      }


      // Technology tags
      if (tags) {

        tags.innerHTML = '';


        (
          card.dataset.tech ||
          ''
        )
          .split(',')

          .map(
            text =>
              text.trim()
          )

          .filter(Boolean)

          .forEach(
            text => {

              const span =
                document.createElement(
                  'span'
                );


              span.textContent =
                text;


              tags.appendChild(
                span
              );

            }
          );

      }


      // Tampilkan modal
      modal.classList.add(
        'active'
      );


      modal.setAttribute(
        'aria-hidden',
        'false'
      );


      // Lock scroll
      document.body.style.overflow =
        'hidden';


      // Focus close button
      close?.focus();

    };


    // ==============================
    // CLOSE MODAL
    // ==============================
    const closeModal = () => {

      modal.classList.remove(
        'active'
      );


      modal.setAttribute(
        'aria-hidden',
        'true'
      );


      document.body.style.overflow =
        '';

    };


    // Semua project card
    $$('.project-card')
      .forEach(
        card => {

          card.addEventListener(
            'click',
            event => {


              /*
               * Jangan membuka modal
               * ketika user sedang menekan
               * button di dalam card.
               */
              if (
                event.target.closest(
                  'button'
                )
              ) {

                event.stopPropagation();

              }


              open(card);

            }
          );

        }
      );


    // Tombol close
    close?.addEventListener(
      'click',
      closeModal
    );


    // Link modal
    $('#modalLink')?.addEventListener(
      'click',
      closeModal
    );


    // Klik backdrop
    modal.addEventListener(
      'click',
      event => {

        if (
          event.target === modal
        ) {

          closeModal();

        }

      }
    );


    // Tombol Escape
    document.addEventListener(
      'keydown',
      event => {

        if (
          event.key === 'Escape' &&
          modal.classList.contains(
            'active'
          )
        ) {

          closeModal();

        }

      }
    );

  }


  // ==========================================
  // CONTACT FORM
  // ==========================================
  function initContactForm() {

    const form =
      $('#contactForm');


    if (!form) return;


    const feedback =
      $('#formFeedback');


    const submit =
      $('.btn', form);


    form.addEventListener(
      'submit',
      event => {

        event.preventDefault();


        // Ambil data
        const name =
          $('#formName')
            ?.value
            .trim();


        const email =
          $('#formEmail')
            ?.value
            .trim();


        const message =
          $('#formMessage')
            ?.value
            .trim();


        // Reset feedback
        if (feedback) {

          feedback.className =
            'form-feedback';

          feedback.textContent =
            '';

        }


        // Validasi field
        if (
          !name ||
          !email ||
          !message
        ) {

          return show(
            'Isi semua field dulu ya.',
            'error'
          );

        }


        // Validasi email
        if (
          !/^\S+@\S+\.\S+$/
            .test(email)
        ) {

          return show(
            'Email belum valid.',
            'error'
          );

        }


        // Buat pesan WhatsApp
        const text =
          `Halo Yazid, saya ${name}.\n\n` +
          `Email: ${email}\n\n` +
          `${message}`;


        // Nomor WhatsApp
        const url =
          `https://wa.me/6285717674513?text=` +
          encodeURIComponent(
            text
          );


        // Loading
        submit?.classList.add(
          'loading'
        );


        const buttonText =
          submit?.querySelector(
            '.btn-text'
          );


        if (buttonText) {

          buttonText.textContent =
            'Membuka WhatsApp...';

        }


        // Buka WhatsApp
        window.setTimeout(
          () => {

            window.open(
              url,
              '_blank',
              'noopener,noreferrer'
            );


            submit?.classList.remove(
              'loading'
            );


            if (buttonText) {

              buttonText.textContent =
                'Open WhatsApp';

            }


            show(
              'WhatsApp dibuka. Tinggal kirim pesannya.',
              'success'
            );

          },
          250
        );

      }
    );


    // Feedback helper
    function show(
      message,
      type
    ) {

      if (!feedback) return;


      feedback.textContent =
        message;


      feedback.className =
        `form-feedback show ${type}`;

    }

  }


  // ==========================================
  // BACK TO TOP
  // ==========================================
  function initBackTop() {

    const btn =
      $('#backTop');


    if (!btn) return;


    const update = () => {

      btn.classList.toggle(
        'show',
        window.scrollY > 500
      );

    };


    window.addEventListener(
      'scroll',
      update,
      {
        passive: true
      }
    );


    update();


    btn.addEventListener(
      'click',
      () => {

        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });

      }
    );

  }


  // ==========================================
  // ACTIVE NAVIGATION
  // ==========================================
  function initActiveNav() {

    const links =
      $$('.nav-menu a');


    const sections =
      $$('main section[id]');


    if (
      !links.length ||
      !sections.length
    ) {
      return;
    }


    if (
      !(
        'IntersectionObserver'
        in window
      )
    ) {
      return;
    }


    const observer =
      new IntersectionObserver(
        entries => {

          entries.forEach(
            entry => {

              if (
                entry.isIntersecting
              ) {

                links.forEach(
                  link => {

                    link.classList.toggle(
                      'active',
                      link.getAttribute(
                        'href'
                      ) ===
                        `#${entry.target.id}`
                    );

                  }
                );

              }

            }
          );

        },
        {
          rootMargin:
            '-35% 0px -55% 0px',

          threshold: 0
        }
      );


    sections.forEach(
      section =>
        observer.observe(
          section
        )
    );

  }


  // ==========================================
  // CURSOR GLOW
  // ==========================================
  function initCursorGlow() {

    const glow =
      $('#cursorGlow');


    if (!glow) return;


    // Tidak aktif di touchscreen
    if (
      window.matchMedia(
        '(pointer: coarse)'
      ).matches
    ) {
      return;
    }


    window.addEventListener(
      'pointermove',
      event => {

        glow.style.left =
          `${event.clientX}px`;


        glow.style.top =
          `${event.clientY}px`;

      },
      {
        passive: true
      }
    );

  }

})();
