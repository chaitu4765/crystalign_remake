import type { ProductVariant } from "@/components/ui/sneaker-product-hero";

export const accessoriesUrl = "/aligner-accessories/";

export const accessoryKits = [
  {
    id: "compact",
    name: "Compact aligner case",
    shortName: "Compact case",
    backdrop: "Compact",
    tint: "#8bbbd5",
    description: "A small hinged case keeps your tools together. Each piece has its own place in the grey insert.",
    contents: ["Hinged storage case", "Two seating aids", "Aligner removal tool"],
    photo: {
      src: "/images/accessory-compact-case.png",
      alt: "Open black case with two white seating aids and a red removal hook.",
      width: 880,
      height: 632,
      // Clip the original photograph to the case, in the screenshot's pixel coordinates.
      outline: "M446 0 C550 0 636 76 636 177 C636 242 598 293 521 329 C575 355 615 407 615 469 C615 553 535 623 431 624 C326 623 242 543 243 454 C243 394 277 345 340 317 C288 291 250 237 250 178 C249 80 336 0 446 0Z",
    },
    views: [
      { label: "Full case", box: [236, -4, 407, 634] },
      { label: "Seating aids", box: [261, 397, 201, 196] },
      { label: "Removal tool", box: [359, 346, 215, 226] },
    ],
  },
  {
    id: "mirror",
    name: "Slim mirror case kit",
    shortName: "Mirror kit",
    backdrop: "Mirror",
    tint: "#9bcabd",
    description: "A mirror fits inside the lid of this slim case. Slip the case into the drawstring pouch to carry it with you.",
    contents: ["Case with a built-in mirror", "Two seating aids and a removal tool", "Drawstring carry pouch"],
    photo: {
      src: "/images/accessory-mirror-kit.png",
      alt: "Cream drawstring pouch beside an open mirror case holding two white seating aids and a red removal tool.",
      width: 915,
      height: 646,
      outline: "M645 127 C725 127 791 190 791 264 C791 316 760 364 707 386 C751 408 778 447 778 491 C778 562 716 620 638 620 C559 620 495 561 495 486 C495 439 521 401 568 379 C524 358 497 316 497 266 C497 190 561 127 645 127Z M115 535 Q123 478 148 403 C139 365 132 319 148 276 C156 240 182 205 223 195 Q253 173 301 178 Q334 165 363 173 C400 172 430 204 442 249 Q461 307 439 378 Q454 445 460 532 L379 538 Q376 577 347 580 L299 580 Q296 559 305 541 L276 541 Q267 577 243 578 L186 578 Q181 559 194 541Z",
    },
    views: [
      { label: "Full kit", box: [103, 116, 700, 512] },
      { label: "Lid mirror", box: [487, 119, 315, 280] },
      { label: "Carry pouch", box: [106, 158, 362, 429] },
    ],
  },
] as const satisfies readonly ProductVariant[];
