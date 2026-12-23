(function () {
  const galleries = [
    {
      minHeight: "360px",
      speed: 0.04,
      marginClass: "mt-6",
      itemClass:
        "shrink-0 overflow-hidden rounded-2xl border border-border bg-white shadow-sm w-64 sm:w-72 aspect-[900/1272]",
      imageClass: "h-full w-full object-cover",
      photos: [
        ["images/musc-como-usar.webp", "Como usar esta base visual", 900, 1272],
        ["images/musc-biomecanica.webp", "Fundamentos de biomecânica", 900, 1272],
        ["images/musc-supino-reto.webp", "Supino reto com barra — análise visual", 900, 1272],
        ["images/musc-supino-inclinado.webp", "Supino inclinado com halteres — análise visual", 900, 1272],
      ],
    },
    {
      minHeight: "380px",
      speed: 0.035,
      marginClass: "mt-8",
      itemClass:
        "shrink-0 overflow-hidden rounded-2xl border border-border bg-white shadow-sm w-56 sm:w-64",
      imageClass: "h-auto w-full object-contain",
      photos: [
        ["images/prof-1.webp", "Depoimento profissional 1", 900, 1599],
        ["images/prof-2.webp", "Depoimento profissional 2", 900, 1599],
        ["images/prof-3.webp", "Depoimento profissional 3", 900, 1599],
        ["images/prof-4.webp", "Depoimento profissional 4", 900, 1599],
      ],
    },
  ];

  galleries.forEach((gallery) => {
    const placeholder = document.querySelector(
      `div[style="min-height:${gallery.minHeight}"]`,
    );
    if (!placeholder || placeholder.children.length) return;

    const viewport = document.createElement("div");
    viewport.className = `-mx-5 ${gallery.marginClass} overflow-hidden px-5 pb-3 select-none`;

    const track = document.createElement("div");
    track.className = "flex items-start gap-4";
    track.style.willChange = "transform";

    [...gallery.photos, ...gallery.photos].forEach(([src, alt, width, height]) => {
      const item = document.createElement("div");
      item.className = gallery.itemClass;

      const image = document.createElement("img");
      image.src = src;
      image.alt = alt;
      image.width = width;
      image.height = height;
      image.loading = "lazy";
      image.decoding = "async";
      image.className = gallery.imageClass;

      item.appendChild(image);
      track.appendChild(item);
    });

    viewport.appendChild(track);
    placeholder.appendChild(viewport);

    let offset = 0;
    let previousTime = performance.now();
    let paused = false;

    viewport.addEventListener("mouseenter", () => {
      paused = true;
    });
    viewport.addEventListener("mouseleave", () => {
      paused = false;
      previousTime = performance.now();
    });

    window.setInterval(() => {
      const currentTime = performance.now();
      const elapsed = Math.min(currentTime - previousTime, 50);
      previousTime = currentTime;
      const loopWidth = track.scrollWidth / 2;

      if (!paused && loopWidth > 0) {
        offset = (offset + elapsed * gallery.speed) % loopWidth;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }
    }, 16);
  });

  const buyers = [
    ["Mariana S.", "São Paulo, SP"],
    ["Juliana A.", "Belo Horizonte, MG"],
    ["Camila R.", "Recife, PE"],
    ["Patrícia L.", "Porto Alegre, RS"],
    ["Fernanda L.", "Salvador, BA"],
    ["Aline C.", "Brasília, DF"],
    ["Roberta P.", "Manaus, AM"],
    ["Bianca T.", "Campinas, SP"],
    ["Larissa F.", "Natal, RN"],
    ["Vanessa O.", "Vitória, ES"],
  ];

  const purchaseNotice = document.querySelector("div[aria-live='polite'].fixed");
  if (purchaseNotice) {
    const details = purchaseNotice.querySelector(".min-w-0");
    const name = details?.children[0];
    const city = details?.children[1];
    const time = details?.lastElementChild;
    let buyerIndex = 0;

    const hideNotice = () => {
      purchaseNotice.classList.remove("translate-y-0", "opacity-100");
      purchaseNotice.classList.add(
        "pointer-events-none",
        "translate-y-3",
        "opacity-0",
      );
    };

    const showNextPurchase = () => {
      buyerIndex = (buyerIndex + 1) % buyers.length;
      const [buyerName, buyerCity] = buyers[buyerIndex];
      if (name) name.textContent = buyerName;
      if (city) city.textContent = buyerCity;
      if (time) time.textContent = `há ${(buyerIndex * 3) % 9 + 1} min`;

      purchaseNotice.classList.remove(
        "pointer-events-none",
        "translate-y-3",
        "opacity-0",
      );
      purchaseNotice.classList.add("translate-y-0", "opacity-100");

      window.setTimeout(() => {
        hideNotice();
        window.setTimeout(showNextPurchase, 4000);
      }, 5000);
    };

    hideNotice();
    window.setTimeout(showNextPurchase, 2500);
  }

  const externalPlayer = document.getElementById(
    "vid-6a5ec2f8a15976b7f0f7de8e",
  );
  if (externalPlayer) {
    const player = document.createElement("div");
    player.style.cssText =
      "position:relative;width:100%;aspect-ratio:4/5;overflow:hidden;border-radius:18px;background:#020b1d;box-shadow:0 18px 45px rgba(7,30,69,.28)";

    const video = document.createElement("video");
    video.src = "images/base-visual-video.mp4";
    video.poster = "images/base-visual-video-thumb.jpg";
    video.controls = true;
    video.playsInline = true;
    video.preload = "none";
    video.setAttribute("aria-label", "Veja por dentro da Base Visual da Musculação");
    video.style.cssText =
      "display:none;width:100%;height:100%;background:#000;object-fit:contain";

    const cover = document.createElement("button");
    cover.type = "button";
    cover.setAttribute("aria-label", "Reproduzir vídeo da Base Visual da Musculação");
    cover.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;cursor:pointer;background:#071e45;color:#fff;font-family:Inter,Arial,sans-serif;text-align:center";
    cover.innerHTML = `
      <img src="images/base-visual-video-thumb.jpg" alt="" width="960" height="1200" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" />
      <span style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(3,14,38,.76) 0%,rgba(3,14,38,.05) 35%,rgba(3,14,38,.08) 58%,rgba(3,14,38,.9) 100%)"></span>
      <span style="position:absolute;left:20px;right:20px;top:20px;display:block">
        <span style="display:inline-block;padding:7px 12px;border-radius:999px;background:#28a745;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 6px 18px rgba(0,0,0,.2)">Assista ao vídeo</span>
        <strong style="display:block;margin-top:12px;font-family:Poppins,Inter,sans-serif;font-size:clamp(20px,6vw,30px);font-weight:900;line-height:1.05;text-shadow:0 3px 12px rgba(0,0,0,.45)">VEJA A BASE VISUAL<br>POR DENTRO</strong>
      </span>
      <span style="position:absolute;left:50%;top:52%;display:grid;width:78px;height:78px;place-items:center;transform:translate(-50%,-50%);border:4px solid rgba(255,255,255,.95);border-radius:50%;background:#28a745;box-shadow:0 10px 30px rgba(0,0,0,.38)">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="white" aria-hidden="true" style="margin-left:4px"><path d="M8 5v14l11-7z"></path></svg>
      </span>
      <span style="position:absolute;left:20px;right:20px;bottom:22px;display:block;font-size:15px;font-weight:700;line-height:1.3;text-shadow:0 2px 10px rgba(0,0,0,.7)">Aperte o play e veja como funciona</span>
    `;

    cover.addEventListener("click", () => {
      cover.remove();
      video.style.display = "block";
      video.preload = "metadata";
      video.load();
      video.play().catch(() => {});
    });

    player.append(video, cover);
    externalPlayer.replaceWith(player);
  }

  const countdown = document.querySelector(".tabular-nums[aria-live='polite']");
  if (countdown) {
    let remainingSeconds = 15 * 60;
    const updateCountdown = () => {
      const minutes = Math.floor(remainingSeconds / 60);
      const seconds = remainingSeconds % 60;
      countdown.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
      if (remainingSeconds > 0) remainingSeconds -= 1;
    };
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  const initialPlanButton = document.querySelector("[data-purchase-intent='true']");
  if (initialPlanButton) {
    initialPlanButton.addEventListener("click", () => {
      window.open(
        "https://checkout.wiven.com.br/checkout/cmvn87l802ycd01pxu0cqha8e?offer=QS7N7BJ",
        "_blank",
        "noopener,noreferrer",
      );
    });
  }
})();
