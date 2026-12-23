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
    const video = document.createElement("video");
    video.src = "images/base-visual-video.mp4";
    video.poster = "images/base-visual-video-poster.jpg";
    video.controls = true;
    video.playsInline = true;
    video.preload = "none";
    video.setAttribute("aria-label", "Veja por dentro da Base Visual da Musculação");
    video.style.cssText =
      "display:block;width:100%;height:auto;aspect-ratio:332/720;background:#000;border-radius:12px;object-fit:cover";

    externalPlayer.replaceWith(video);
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
