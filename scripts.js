(() => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (!window.gsap || !window.ScrollTrigger || reduceMotion) return;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add("(min-width: 769px)", () => {
    const $ = (s) => document.querySelector(s);
    const all = (s) => gsap.utils.toArray(s);

    // 1. Hero: три карточки по очереди открываются, показывают видео и меняются местами
    const cards = [...document.querySelectorAll(".hero-card")];
    const slot = {
      left: { left: "39.2%", top: "2.05%", width: "17.2%", zIndex: 2 },
      center: { left: "59.1%", top: "2.75%", width: "20.1%", zIndex: 4 },
      right: { left: "80.1%", top: "2.05%", width: "17.2%", zIndex: 2 },
    };
    let heroTimer = null;

    const playCard = (card) => {
      const video = card.querySelector("video");
      if (!video) return;
      const src = video.dataset.videoSrc;
      if (src && !video.src) {
        video.src = src;
        video.load();
      }
      video.muted = true;
      video.playsInline = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    };

    const pauseCard = (card) => {
      const video = card.querySelector("video");
      if (video) {
        video.pause();
        try {
          video.currentTime = 0;
        } catch (_) {}
      }
    };

    const heroCycle = () => {
      const center = cards.find((c) => c.dataset.slot === "center");
      if (!center) return;
      const inner = center.querySelector(".hero-card-inner");
      const tl = gsap.timeline({
        onComplete: () => {
          const oldLeft = cards.find((c) => c.dataset.slot === "left");
          const oldRight = cards.find((c) => c.dataset.slot === "right");
          pauseCard(center);
          const moves = [
            [center, "left"],
            [oldLeft, "right"],
            [oldRight, "center"],
          ];
          moves.forEach(([card, nextSlot]) =>
            gsap.to(card, {
              ...slot[nextSlot],
              duration: 0.72,
              ease: "power2.inOut",
            }),
          );
          gsap.delayedCall(0.74, () => {
            moves.forEach(([card, nextSlot]) => {
              card.dataset.slot = nextSlot;
            });
            gsap.set(inner, { rotateY: 0 });
            heroTimer = window.setTimeout(heroCycle, 650);
          });
        },
      });
      tl.to(inner, { rotateY: 90, duration: 0.34, ease: "power2.in" })
        .add(() => playCard(center))
        .to(inner, { rotateY: 180, duration: 0.34, ease: "power2.out" })
        .to({}, { duration: 10 })
        .to(inner, { rotateY: 270, duration: 0.34, ease: "power2.in" })
        .add(() => pauseCard(center))
        .to(inner, { rotateY: 360, duration: 0.34, ease: "power2.out" });
    };

    ScrollTrigger.create({
      trigger: "#hero",
      start: "top 80%",
      end: "bottom top",
      onEnter: () => {
        if (!heroTimer) heroCycle();
      },
      onEnterBack: () => {
        if (!heroTimer) heroCycle();
      },
      onLeave: () => {
        window.clearTimeout(heroTimer);
        heroTimer = null;
        cards.forEach(pauseCard);
      },
      onLeaveBack: () => {
        window.clearTimeout(heroTimer);
        heroTimer = null;
        cards.forEach(pauseCard);
      },
    });

    // 2. Плавное появление текстов
    all(".feature-copy, .rarity-copy").forEach((el) => {
      if (el.closest(".feature-four")) return;
      const trigger = el.closest(".feature") || el.closest(".rarity") || el;
      gsap.fromTo(
        el,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 1.35,
          delay: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger, start: "top 84%", once: true },
        },
      );
    });

    all(".footer-brand, .footer-address, .footer-contact").forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 1.3,
          delay: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: ".footer", start: "top 90%", once: true },
        },
      );
    });

    // 3. Переезд кота Динги с 2-го экрана на 3-й и переключение анимаций
    const mascot = $(".mascot-switch");
    const featureTwoCopy = $(".feature-two-copy");
    const arrowsVideo = $(".mascot-motion-arrows");
    const defaultVideo = $(".mascot-motion-default");
    const defaultImg = $(".mascot-switch .mascot-default");
    const arrowsImg = $(".mascot-switch .mascot-arrows");

    const setCatPose = (isArrows) => {
      const hasArrowsVid = arrowsVideo && arrowsVideo.readyState >= 2;
      const hasDefaultVid = defaultVideo && defaultVideo.readyState >= 2;

      if (hasArrowsVid || hasDefaultVid) {
        if (arrowsVideo) {
          arrowsVideo.classList.toggle("is-playing", isArrows && hasArrowsVid);
          if (isArrows && arrowsVideo.paused)
            arrowsVideo.play().catch(() => {});
          if (!isArrows && !arrowsVideo.paused) arrowsVideo.pause();
        }
        if (defaultVideo) {
          defaultVideo.classList.toggle(
            "is-playing",
            !isArrows && hasDefaultVid,
          );
          if (!isArrows && defaultVideo.paused)
            defaultVideo.play().catch(() => {});
        }
      } else {
        // Переключение SVG-заглушек, если видео не загрузилось
        if (arrowsImg) arrowsImg.style.opacity = isArrows ? "1" : "0";
        if (defaultImg) defaultImg.style.opacity = isArrows ? "0" : "1";
      }
    };

    const getMascotTargetY = () => {
      const mascotRect = mascot.getBoundingClientRect();
      const textRect = featureTwoCopy.getBoundingClientRect();
      const textCenterY = textRect.top + textRect.height / 2;
      const mascotCenterY = mascotRect.top + mascotRect.height / 2;
      return textCenterY - mascotCenterY;
    };

    const mascotMove = gsap.timeline({
      scrollTrigger: {
        trigger: "#featureTwo",
        start: "top 110%",
        end: "top 15%",
        scrub: 1.8,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // Arrows активны только во время движения (от 15% до 85% пути)
          const isMoving = self.progress > 0.15 && self.progress < 0.85;
          setCatPose(isMoving);
        },
      },
    });

    mascotMove
      .to(
        mascot,
        {
          left: "-5%", // Конечная позиция левее на 3-м экране
          y: () => getMascotTargetY(),
          rotation: -5,
          ease: "none",
        },
        0,
      )
      .to(mascot, { rotation: 0, ease: "none" }, 0.85);

    // 4. Появление блока 4 и переход в 5
    gsap.fromTo(
      "[data-rise-block]",
      { y: 70, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#featureThree",
          start: "top 75%",
          once: true,
        },
      },
    );

    const transition = gsap.timeline({
      scrollTrigger: {
        trigger: "#featureThree",
        start: "top 28%",
        end: "+=170%",
        scrub: 1.6,
        invalidateOnRefresh: true,
      },
    });

    transition
      .to(
        "[data-rise-block]",
        { x: "-125%", autoAlpha: 0, duration: 0.72, ease: "power1.inOut" },
        0.1,
      )
      .to(
        ".feature-three-copy",
        {
          left: "8%",
          width: "39%",
          x: 0,
          duration: 0.72,
          ease: "power1.inOut",
        },
        0.1,
      )
      .fromTo(
        ".stack-cards",
        { x: "75%", autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: 0.68, ease: "power1.out" },
        0.14,
      )
      .fromTo(
        ".feature-four .feature-copy",
        { x: "-25%", autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: 0.62, ease: "power1.out" },
        0.36,
      );

    // 5. Раскрытие стопки карточек
    const stack = all(".stack-cards img");
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#featureFour",
          start: "top 58%",
          end: "+=115%",
          scrub: 1.2,
        },
      })
      .to(
        stack[0],
        { x: "8%", y: "4%", rotation: 9, scale: 1, ease: "none" },
        0,
      )
      .to(
        stack[1],
        { x: "3%", y: "2%", rotation: 0, scale: 1, ease: "none" },
        0,
      )
      .to(
        stack[2],
        { x: "-5%", y: "-3%", rotation: -9, scale: 1, ease: "none" },
        0,
      );

    // 6. Карточки редкости (появление и переворот по клику)
    const rarity = all(".rarity-card");
    gsap.fromTo(
      rarity,
      { x: (i) => [90, 0, -90][i], y: 35, scale: 0.82, autoAlpha: 0 },
      {
        x: 0,
        y: 0,
        scale: (i) => (i === 1 ? 1 : 0.9),
        autoAlpha: 1,
        duration: 0.85,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#raritySection",
          start: "top 92%",
          once: true,
        },
      },
    );

    gsap.to(".rarity-gold", {
      y: -12,
      scale: 1.05,
      ease: "none",
      scrollTrigger: {
        trigger: "#raritySection",
        start: "top 82%",
        end: "bottom 45%",
        scrub: 0.7,
      },
    });

    all(".rarity-card").forEach((card) => {
      const inner = card.querySelector(".rarity-card-inner");
      card.addEventListener("click", () => {
        const flipped = card.classList.toggle("is-flipped");
        gsap.to(inner, {
          rotateY: flipped ? 180 : 0,
          duration: 0.72,
          ease: "power2.inOut",
          overwrite: true,
        });
      });
    });

    // 7. Запуск видео маскотов (на экране и в футере)
    const initVideo = (video, fallback, autoShow = true) => {
      if (!video || !video.dataset.videoSrc) return;
      video.src = video.dataset.videoSrc;
      video.addEventListener("loadeddata", () => {
        if (autoShow) {
          video.classList.add("is-playing");
          if (fallback) fallback.style.opacity = "0";
        }
      });
      video.addEventListener("error", () => {
        video.classList.remove("is-playing");
        if (fallback) fallback.style.opacity = "1";
      });
      video.play().catch(() => {});
    };

    initVideo(defaultVideo, defaultImg, true);
    initVideo(arrowsVideo, null, false);
    initVideo($(".footer-mascot-video"), $(".footer-mascot"), true);

    ScrollTrigger.refresh();
  });
  // Кнопка «Перейти в Динг» в футере — плавно скроллит в самый верх
  const footerBtn = document.querySelector(".footer-button");
  if (footerBtn) {
    footerBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Кнопка «Найти» в первом экране — открывает страницу 404
  const findBtn = document.querySelector(".find-button");
  if (findBtn) {
    findBtn.addEventListener("click", () => {
      window.location.href = "404.html";
    });
  }
})();
