import { createRoot } from "react-dom/client"
import FuzzyCritterFooter, { type Critter } from "@/components/ui/fuzzy-critter-footer"

// Sitenin sıcak paleti: pembe, kehribar, mercan, adaçayı, krem
const critters: Critter[] = [
  { shape: "cloud", colors: ["#e9a23b", "#ffd9a8"], eyes: "dashes", size: 1.08 },
  { shape: "flower", colors: ["#e8559a", "#ffbdd9"], eyes: "short", size: 0.9 },
  { shape: "cube", colors: ["#8a3a68", "#d99ac0"], eyes: "pills", size: 1.18 },
  { shape: "triangle", colors: ["#e0533d", "#ffb09c"], eyes: "short", size: 1.05 },
  { shape: "bean", colors: ["#6f9a6a", "#cfe6c4"], eyes: "big", size: 0.96 },
  { shape: "puff", colors: ["#d9c3a5", "#fff4e4"], eyes: "pills", size: 0.95 },
]

// index.html'deki asıl footer'ın altındaki süs şeridi
const mount = document.getElementById("critterMount")
if (mount) {
  createRoot(mount).render(
    <FuzzyCritterFooter
      bare
      className="footer-fuzzy"
      wordmark={"Saf\u00a0Hobi"}
      critters={critters}
      srText="Footer'ın altında altı tüylü yaratık duruyor. Sürükleyebilir ya da zıplatmak için tıklayabilirsiniz."
    />,
  )
}
