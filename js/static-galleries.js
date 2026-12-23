(function () {
  const needsStaticMode =
    window.location.protocol === "file:" || window.location.pathname !== "/";
  if (!needsStaticMode) return;

  const galleries = [
    {
      minHeight: "360px",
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
    viewport.className = `-mx-5 ${gallery.marginClass} overflow-x-auto px-5 pb-3`;

    const track = document.createElement("div");
    track.className = "flex items-start gap-4";

    gallery.photos.forEach(([src, alt, width, height]) => {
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
  });
})();
