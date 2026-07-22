const svg = document.getElementById("heartArt");

const ns = "http://www.w3.org/2000/svg";

const make = (tag, attrs = {}) => {
  const el = document.createElementNS(ns, tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  return el;
};

const heartPath =
  "M400 705 " +
  "C245 595 115 462 115 318 " +
  "C115 205 200 125 312 125 " +
  "C364 125 404 147 400 190 " +
  "C396 147 436 125 488 125 " +
  "C600 125 685 205 685 318 " +
  "C685 462 555 595 400 705 Z";

svg.appendChild(make("defs"));
const defs = svg.querySelector("defs");

defs.appendChild(
  make("filter", {
    id: "softGlow",
    x: "-40%",
    y: "-40%",
    width: "180%",
    height: "180%",
  }),
);
const filter = defs.querySelector("#softGlow");
filter.appendChild(
  make("feGaussianBlur", { stdDeviation: "6", result: "blur" }),
);
filter.appendChild(
  make("feColorMatrix", {
    in: "blur",
    type: "matrix",
    values: "1 0 0 0 0.12 0 1 0 0 0.04 0 0 1 0 0.08 0 0 0 18 -6",
    result: "glow",
  }),
);
filter.appendChild(make("feMerge"));
const merge = filter.querySelector("feMerge");
merge.appendChild(make("feMergeNode", { in: "glow" }));
merge.appendChild(make("feMergeNode", { in: "SourceGraphic" }));

defs.appendChild(make("path", { id: "heartOutline", d: heartPath }));
defs.appendChild(make("path", { id: "heartBand", d: heartPath }));

svg.appendChild(
  make("ellipse", {
    class: "ring",
    cx: "400",
    cy: "410",
    rx: "250",
    ry: "255",
  }),
);

const outline = make("use", {
  href: "#heartOutline",
  fill: "none",
  stroke: "rgba(255, 190, 225, 0.16)",
  "stroke-width": "2",
});
svg.appendChild(outline);

const layers = [
  {
    text: "VIJAY KUMAR   LOVE YOU   SNADHIYS   ",
    cls: "glow-text",
    offset: "0%",
  },
  {
    text: "LOVE YOU   VIJAY KUMAR   SNADHIYS   ",
    cls: "glow-text",
    offset: "18%",
  },
  {
    text: "SNADHIYS   VIJAY KUMAR   LOVE YOU   ",
    cls: "accent-text",
    offset: "36%",
  },
];

for (const layer of layers) {
  const text = make("text", {
    class: layer.cls,
    filter: "url(#softGlow)",
  });
  const textPath = make("textPath", {
    href: "#heartBand",
    startOffset: layer.offset,
    textLength: "95%",
  });
  textPath.textContent = layer.text.repeat(4);
  text.appendChild(textPath);
  svg.appendChild(text);
}

const center = make("circle", {
  cx: "400",
  cy: "390",
  r: "108",
  fill: "rgba(5, 1, 6, 0.72)",
});
svg.appendChild(center);

const caption = make("text", {
  x: "400",
  y: "400",
  "text-anchor": "middle",
  class: "accent-text",
  filter: "url(#softGlow)",
});
caption.textContent = "LOVE YOU";
svg.appendChild(caption);
