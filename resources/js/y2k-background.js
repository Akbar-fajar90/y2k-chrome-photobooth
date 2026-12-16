// Y2K Monochrome 3D Interactive Background — v2
// Add an element with id="y2k-interactive-bg" to your page.
// The scene is generated automatically; no extra HTML or libraries are required.
(function () {
  const init = () => {
    const root = document.getElementById("y2k-interactive-bg");
    if (!root || root.dataset.y2kReady === "true") return;
    root.dataset.y2kReady = "true";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const css = `
      #y2k-interactive-bg {
        --y2k-ink: #050505;
        --y2k-silver: #d9d9d9;
        --y2k-white: #fff;
        position: relative;
        isolation: isolate;
        overflow: hidden;
        perspective: 1200px;
        transform-style: preserve-3d;
        background:
          radial-gradient(ellipse at 50% 42%, rgba(120,120,120,.24), transparent 52%),
          radial-gradient(ellipse at 50% 100%, rgba(255,255,255,.09), transparent 55%),
          #070707;
      }

      /* ---------- Scene wrapper: reacts to pointer with real 3D tilt ---------- */
      #y2k-interactive-bg .y2k-scene {
        position: absolute; inset: 0; z-index: 0; overflow: visible;
        pointer-events: none; transform-style: preserve-3d;
        transition: transform .6s cubic-bezier(.2,.8,.2,1);
        will-change: transform;
      }

      #y2k-interactive-bg .y2k-object {
        position: absolute; transform-style: preserve-3d;
        will-change: transform;
      }

      /* ---------------------------- 3D GLOBE ---------------------------- */
      #y2k-interactive-bg .y2k-globe-wrap {
        width: clamp(130px, 21vw, 290px); aspect-ratio: 1;
        left: 14%; top: 15%;
        transform-style: preserve-3d;
        animation: y2k-float 8s ease-in-out infinite;
      }
      #y2k-interactive-bg .y2k-globe {
        position: absolute; inset: 0; border-radius: 50%;
        background:
          radial-gradient(circle at 29% 23%, #fff 0 2%, #d8d8d8 5%, #777 16%, transparent 34%),
          radial-gradient(circle at 38% 34%, #f4f4f4, #777 34%, #242424 66%, #050505 78%);
        box-shadow: inset -24px -25px 38px #000, inset 12px 10px 24px rgba(255,255,255,.8),
          0 25px 70px rgba(0,0,0,.8), 0 0 45px rgba(255,255,255,.14);
      }
      #y2k-interactive-bg .y2k-globe::before {
        content: ""; position: absolute; inset: 8%; border-radius: 50%;
        border: 1px solid rgba(255,255,255,.36);
        background: repeating-linear-gradient(0deg, transparent 0 12%, rgba(255,255,255,.12) 12.3% 12.7%, transparent 13%);
        transform: rotate(-24deg) scaleX(.72);
        box-shadow: inset 0 0 24px rgba(255,255,255,.18);
      }
      #y2k-interactive-bg .y2k-globe::after {
        content: ""; position: absolute; inset: 0; border-radius: 50%;
        background: linear-gradient(115deg, transparent 25%, rgba(255,255,255,.32) 42%, transparent 55%);
        mix-blend-mode: screen;
        animation: y2k-glint 6s ease-in-out infinite;
      }
      /* rotating "latitude" ring wrapped around the globe for extra depth */
      #y2k-interactive-bg .y2k-globe-ring {
        position: absolute; inset: -6%; border-radius: 50%;
        border: 1px solid rgba(255,255,255,.22);
        transform: rotateX(78deg) rotateZ(0deg);
        animation: y2k-orbit-spin 7s linear infinite;
      }
      #y2k-interactive-bg .y2k-globe-ring.ring-b {
        inset: -2%;
        border-color: rgba(255,255,255,.14);
        transform: rotateX(78deg) rotateY(40deg);
        animation-duration: 11s;
        animation-direction: reverse;
      }

      /* ---------------------------- ORBIT RINGS ---------------------------- */
      #y2k-interactive-bg .y2k-orbit {
        width: clamp(230px, 33vw, 440px); height: clamp(85px, 12vw, 150px);
        left: calc(14% - 9%); top: calc(15% + 9%);
        border: 2px solid rgba(245,245,245,.8); border-radius: 50%;
        transform: rotateX(68deg) rotateZ(-24deg);
        box-shadow: 0 0 8px rgba(255,255,255,.7), inset 0 0 8px rgba(255,255,255,.35);
        animation: y2k-orbit-spin 18s linear infinite;
      }
      #y2k-interactive-bg .y2k-orbit::after {
        content: ""; position: absolute; width: 10px; height: 10px; border-radius: 50%;
        top: 4%; left: 18%; background: white; box-shadow: 0 0 16px 5px rgba(255,255,255,.75);
      }
      #y2k-interactive-bg .y2k-orbit.orbit-two {
        width: clamp(190px, 27vw, 360px); height: clamp(65px, 9vw, 115px);
        left: calc(14% - 2%); top: calc(15% + 14%);
        border-color: rgba(170,170,170,.6); transform: rotateX(70deg) rotateZ(36deg);
        animation-duration: 24s; animation-direction: reverse;
      }
      #y2k-interactive-bg .y2k-orbit.orbit-three {
        width: clamp(270px, 38vw, 510px); height: clamp(100px, 14vw, 175px);
        left: calc(14% - 15%); top: calc(15% + 4%);
        border: 1px dashed rgba(255,255,255,.4); transform: rotateX(66deg) rotateZ(-62deg);
        box-shadow: none; animation-duration: 32s;
      }
      #y2k-interactive-bg .y2k-orbit.orbit-three::after { display: none; }

      /* ---------------------------- LIQUID CHROME ---------------------------- */
      #y2k-interactive-bg .y2k-chrome {
        width: clamp(100px, 16vw, 210px); aspect-ratio: 1.12;
        right: 13%; top: 18%; border-radius: 42% 58% 63% 37% / 43% 38% 62% 57%;
        background:
          radial-gradient(ellipse at 28% 22%, #fff 0 3%, #aaa 8%, transparent 27%),
          radial-gradient(ellipse at 68% 75%, #050505 0 9%, #555 25%, transparent 50%),
          linear-gradient(135deg, #f8f8f8 0%, #777 17%, #fdfdfd 28%, #3a3a3a 48%, #d8d8d8 61%, #111 82%, #eee 100%);
        box-shadow: inset -16px -18px 24px rgba(0,0,0,.72), inset 8px 8px 18px rgba(255,255,255,.9),
          0 22px 48px rgba(0,0,0,.65), 0 0 35px rgba(255,255,255,.16);
        filter: contrast(1.12);
        animation: y2k-morph 9s ease-in-out infinite alternate, y2k-float 7s ease-in-out infinite;
      }
      #y2k-interactive-bg .y2k-chrome::after {
        content: ""; position: absolute; inset: 8%; border-radius: inherit;
        border: 1px solid rgba(255,255,255,.55);
        background: linear-gradient(120deg, transparent 30%, rgba(255,255,255,.6) 47%, transparent 61%);
        animation: y2k-sweep 4.5s ease-in-out infinite;
      }
      /* small liquid "droplet" satellite that drifts around the main blob */
      #y2k-interactive-bg .y2k-chrome-drop {
        position: absolute; width: 22%; aspect-ratio: 1;
        right: -6%; bottom: 4%; border-radius: 48% 52% 58% 42% / 55% 45% 55% 45%;
        background: linear-gradient(140deg, #fff 0%, #888 40%, #1a1a1a 85%);
        box-shadow: inset -4px -4px 8px rgba(0,0,0,.6), inset 3px 3px 6px rgba(255,255,255,.8);
        animation: y2k-orbit-drop 9s ease-in-out infinite;
      }

      /* ---------------------------- MONOCHROME STARS ---------------------------- */
      #y2k-interactive-bg .y2k-star {
        width: clamp(24px, 4vw, 54px); aspect-ratio: 1;
        background: linear-gradient(135deg, #fff 0%, #aaa 35%, #fff 48%, #555 72%, #eee 100%);
        clip-path: polygon(50% 0%, 61% 37%, 100% 50%, 61% 62%, 50% 100%, 39% 62%, 0% 50%, 39% 37%);
        filter: drop-shadow(0 0 12px rgba(255,255,255,.55));
        animation: y2k-twinkle 3.2s ease-in-out infinite;
      }
      #y2k-interactive-bg .y2k-star-1 { left: 56%; top: 17%; }
      #y2k-interactive-bg .y2k-star-2 { right: 19%; bottom: 20%; width: clamp(17px, 2.5vw, 34px); animation-delay: -1.3s; }
      #y2k-interactive-bg .y2k-star-3 { left: 23%; bottom: 19%; width: 19px; animation-delay: -.7s; }
      #y2k-interactive-bg .y2k-star-4 { left: 46%; top: 62%; width: 13px; animation-delay: -2.1s; }
      #y2k-interactive-bg .y2k-star-5 { right: 38%; top: 10%; width: 10px; animation-delay: -1.8s; }

      /* occasional shooting star streak */
      #y2k-interactive-bg .y2k-shooter {
        position: absolute; top: 8%; left: -10%; width: 2px; height: 2px;
        border-radius: 50%; background: #fff;
        box-shadow: 0 0 6px 1px rgba(255,255,255,.9);
        animation: y2k-shoot 7s linear infinite;
        animation-delay: 3s;
      }
      #y2k-interactive-bg .y2k-shooter::before {
        content: ""; position: absolute; right: 2px; top: 0;
        width: 90px; height: 1px; transform-origin: right center;
        background: linear-gradient(to left, rgba(255,255,255,.95), transparent);
      }

      /* ---------------------------- CHECKERBOARD FLOOR ---------------------------- */
      #y2k-interactive-bg .y2k-checker {
        position: absolute; width: 130%; height: 58%; left: -15%; bottom: -31%;
        background: conic-gradient(#bdbdbd 25%, #171717 0 50%, #bdbdbd 0 75%, #171717 0);
        background-size: 54px 54px;
        transform: rotateX(68deg) rotateZ(-7deg);
        transform-origin: center top;
        opacity: .6;
        filter: drop-shadow(0 -10px 24px rgba(255,255,255,.14));
        mask-image: linear-gradient(to bottom, transparent 0%, #000 20%, #000 75%, transparent 100%);
        animation: y2k-grid-drift 18s linear infinite;
      }
      /* thin glowing scanlines over the checker floor for a CRT/Y2K feel */
      #y2k-interactive-bg .y2k-checker::after {
        content: ""; position: absolute; inset: 0;
        background: repeating-linear-gradient(to top, rgba(255,255,255,.08) 0 1px, transparent 1px 10px);
        mix-blend-mode: screen;
      }
      #y2k-interactive-bg .y2k-grid-plane { position: absolute; inset: auto 0 -31%; height: 58%; }

      /* ---------------------------- CUSTOM CURSOR ---------------------------- */
      #y2k-interactive-bg .y2k-cursor {
        position: fixed; left: 0; top: 0; z-index: 99999; pointer-events: none;
        width: 18px; height: 18px; border: 1px solid rgba(255,255,255,.95);
        border-radius: 50%; mix-blend-mode: difference;
        transform: translate3d(-100px,-100px,0); transition: width .18s, height .18s, background .18s, border-color .18s;
      }
      #y2k-interactive-bg .y2k-cursor::after {
        content: ""; position: absolute; inset: 5px; border-radius: 50%; background: #fff;
        box-shadow: 0 0 12px 3px rgba(255,255,255,.8);
      }
      #y2k-interactive-bg .y2k-cursor.is-active {
        width: 42px; height: 42px; background: rgba(255,255,255,.12);
      }
      #y2k-interactive-bg .y2k-cursor-trail {
        position: fixed; left: 0; top: 0; z-index: 99998; pointer-events: none;
        width: 7px; height: 7px; border-radius: 50%;
        background: rgba(255,255,255,.55);
        mix-blend-mode: screen;
        transform: translate3d(-100px,-100px,0);
      }
      #y2k-interactive-bg .y2k-ripple {
        position: fixed; z-index: 99997; pointer-events: none;
        width: 10px; height: 10px; border-radius: 50%;
        border: 1px solid rgba(255,255,255,.85);
        transform: translate3d(-100px,-100px,0) scale(1);
        animation: y2k-ripple-anim .7s ease-out forwards;
      }

      /* ---------------------------- KEYFRAMES ---------------------------- */
      @keyframes y2k-float { 0%,100% { translate: 0 0; } 50% { translate: 0 -18px; } }
      @keyframes y2k-orbit-spin { from { rotate: 0deg; } to { rotate: 360deg; } }
      @keyframes y2k-twinkle { 0%,100% { opacity: .55; scale: .82; } 50% { opacity: 1; scale: 1.16; } }
      @keyframes y2k-morph {
        0%   { border-radius: 42% 58% 63% 37% / 43% 38% 62% 57%; }
        50%  { border-radius: 55% 45% 40% 60% / 60% 55% 45% 40%; }
        100% { border-radius: 61% 39% 42% 58% / 55% 62% 38% 45%; }
      }
      @keyframes y2k-sweep { 0% { opacity: .2; } 50% { opacity: .9; } 100% { opacity: .2; } }
      @keyframes y2k-glint {
        0%,100% { transform: translateX(-10%) rotate(0deg); opacity: .5; }
        50% { transform: translateX(10%) rotate(8deg); opacity: 1; }
      }
      @keyframes y2k-orbit-drop {
        0%,100% { translate: 0 0; rotate: 0deg; }
        50% { translate: 14% -10%; rotate: 18deg; }
      }
      @keyframes y2k-grid-drift { from { background-position: 0 0; } to { background-position: 108px 108px; } }
      @keyframes y2k-shoot {
        0% { transform: translate3d(0,0,0); opacity: 0; }
        4% { opacity: 1; }
        16% { transform: translate3d(130vw, 60px, 0); opacity: 0; }
        100% { transform: translate3d(130vw, 60px, 0); opacity: 0; }
      }
      @keyframes y2k-ripple-anim {
        from { opacity: .9; scale: 1; }
        to   { opacity: 0; scale: 6; }
      }

      @media (max-width: 700px) {
        #y2k-interactive-bg .y2k-globe-wrap { left: 5%; top: 12%; }
        #y2k-interactive-bg .y2k-orbit { left: -7%; }
        #y2k-interactive-bg .y2k-chrome { right: 5%; top: 24%; }
        #y2k-interactive-bg .y2k-checker { background-size: 38px 38px; }
      }
      @media (prefers-reduced-motion: reduce) {
        #y2k-interactive-bg .y2k-object, #y2k-interactive-bg .y2k-checker,
        #y2k-interactive-bg .y2k-globe-ring, #y2k-interactive-bg .y2k-shooter { animation: none !important; }
        #y2k-interactive-bg .y2k-cursor, #y2k-interactive-bg .y2k-cursor-trail { display: none !important; }
      }
    `;

    const style = document.createElement("style");
    style.dataset.y2kStyles = "true";
    style.textContent = css;
    document.head.appendChild(style);

    const scene = document.createElement("div");
    scene.className = "y2k-scene";
    scene.setAttribute("aria-hidden", "true");
    scene.innerHTML = `
      <div class="y2k-object y2k-globe-wrap">
        <div class="y2k-globe"></div>
        <div class="y2k-globe-ring"></div>
        <div class="y2k-globe-ring ring-b"></div>
      </div>
      <div class="y2k-object y2k-orbit orbit-three"></div>
      <div class="y2k-object y2k-orbit"></div>
      <div class="y2k-object y2k-orbit orbit-two"></div>
      <div class="y2k-object y2k-chrome">
        <div class="y2k-chrome-drop"></div>
      </div>
      <div class="y2k-object y2k-star y2k-star-1"></div>
      <div class="y2k-object y2k-star y2k-star-2"></div>
      <div class="y2k-object y2k-star y2k-star-3"></div>
      <div class="y2k-object y2k-star y2k-star-4"></div>
      <div class="y2k-object y2k-star y2k-star-5"></div>
      <div class="y2k-shooter"></div>
      <div class="y2k-checker"></div>
    `;
    root.prepend(scene);

    const grid = root.querySelector(".y2k-grid-plane") || scene.querySelector(".y2k-checker");
    const stars = [...root.querySelectorAll(".y2k-star")];
    const chrome = root.querySelector(".y2k-chrome");
    const globeWrap = root.querySelector(".y2k-globe-wrap");

    const cursor = document.createElement("div");
    cursor.className = "y2k-cursor";
    cursor.setAttribute("aria-hidden", "true");

    const trail = document.createElement("div");
    trail.className = "y2k-cursor-trail";
    trail.setAttribute("aria-hidden", "true");

    if (finePointer && !reduceMotion) {
      root.appendChild(cursor);
      root.appendChild(trail);
    }

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let targetX = pointerX;
    let targetY = pointerY;
    let trailX = pointerX;
    let trailY = pointerY;
    let frame = 0;

    const onPointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (cursor.isConnected) {
        cursor.style.transform = `translate3d(${targetX - 9}px, ${targetY - 9}px, 0)`;
      }
      const hovered = event.target && event.target.closest && event.target.closest("a, button, [role='button'], input");
      cursor.classList.toggle("is-active", !!hovered);
    };

    const onClick = (event) => {
      if (reduceMotion) return;
      const ripple = document.createElement("div");
      ripple.className = "y2k-ripple";
      ripple.style.transform = `translate3d(${event.clientX - 5}px, ${event.clientY - 5}px, 0)`;
      document.body.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    };

    if (!reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("click", onClick, { passive: true });

      const animate = () => {
        pointerX += (targetX - pointerX) * 0.055;
        pointerY += (targetY - pointerY) * 0.055;
        trailX += (targetX - trailX) * 0.14;
        trailY += (targetY - trailY) * 0.14;
        if (trail.isConnected) {
          trail.style.transform = `translate3d(${trailX - 3.5}px, ${trailY - 3.5}px, 0)`;
        }

        const x = pointerX / Math.max(window.innerWidth, 1) - 0.5;
        const y = pointerY / Math.max(window.innerHeight, 1) - 0.5;

        // whole-scene parallax tilt, for genuine 3D depth
        scene.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;

        if (grid) {
          grid.style.transform = `rotateX(${68 - y * 10}deg) rotateZ(${-7 + x * 8}deg) translate3d(${x * -18}px, ${y * -12}px, 0)`;
        }
        stars.forEach((star, index) => {
          const factor = (index + 1) * 22;
          star.style.translate = `${-x * factor}px ${-y * factor}px`;
          star.style.rotate = `${x * (index % 2 ? -35 : 35) + y * 18}deg`;
        });
        if (globeWrap) globeWrap.style.translate = `${x * -24}px ${y * -20}px`;
        if (chrome) chrome.style.translate = `${x * 28}px ${y * 22}px`;

        frame = window.requestAnimationFrame(animate);
      };
      frame = window.requestAnimationFrame(animate);
    }

    window.addEventListener("pagehide", () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("click", onClick);
    }, { once: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();