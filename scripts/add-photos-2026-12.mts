/**
 * Client photo batch of 2026-12-13 (folders in /newimages): COB CYD, COB Premium Light, Linear Spot Light.
 * - Existing series: only `images` and `cardImage` of version v0 are replaced.
 * - Series that did not exist yet are created (createIfNotExists, so re-running never overwrites Studio edits).
 *   Features come from each series' poster; specs/models are left for the client to fill in.
 *
 *   npx sanity exec scripts/add-photos-2026-12.mts --with-user-token
 */
import { createReadStream } from "node:fs"
import { basename, join } from "node:path"
import { getCliClient } from "sanity/cli"

const client = getCliClient({ apiVersion: "2025-10-01" }).withConfig({ useCdn: false })

const CYD = "newimages/COB CYD-20261213T060158Z-1-001/COB CYD"
const PREM = "newimages/COB Premium Light-20261213T060011Z-1-001/COB Premium Light"
const LIN = "newimages/Linear Spot Light-20261213T060202Z-1-001/Linear Spot Light"

const n = (dir: string, prefix: string, from: number, to: number, ext = "png") =>
  Array.from({ length: to - from + 1 }, (_, i) => `${dir}/${prefix}${from + i}.${ext}`)

type Photos = { images: string[]; card: string }

/** Existing series id → new photos for version v0 (gallery in the client's order; card = first non-poster photo) */
const REPLACE: Record<string, Photos> = {
  "series-indoor-cob-cyd-luna": { images: n(`${CYD}/Luna`, "Luna", 1, 5), card: `${CYD}/Luna/Luna2.png` },
  "series-indoor-cob-cyd-vela": { images: n(`${CYD}/Vela`, "Vela", 1, 5), card: `${CYD}/Vela/Vela3.png` },
  "series-indoor-cob-cyd-creta": { images: n(`${PREM}/Creta`, "Creta", 1, 3), card: `${PREM}/Creta/Creta2.png` },
  "series-indoor-cob-premium-light-della": { images: n(`${PREM}/Della`, "Della", 1, 7), card: `${PREM}/Della/Della2.png` },
  "series-indoor-cob-premium-light-foria": { images: n(`${PREM}/Foria`, "Foria", 1, 8), card: `${PREM}/Foria/Foria2.png` },
  "series-indoor-cob-premium-light-foria-pro": {
    images: [0, 1, 2, 3, 6, 7, 8, 9].map((i) => `${PREM}/Foria Pro/ForiaPro${i}.png`),
    card: `${PREM}/Foria Pro/ForiaPro1.png`,
  },
  "series-indoor-cob-premium-light-rio": { images: n(`${PREM}/Rio`, "Rio", 1, 8), card: `${PREM}/Rio/Rio2.png` },
  "series-indoor-cob-premium-light-snow": { images: n(`${PREM}/Snow`, "Snow", 1, 7), card: `${PREM}/Snow/Snow2.png` },
  "series-indoor-cob-premium-light-spark": {
    images: [
      `${PREM}/Spark/RIGO Spark Series 5.png`,
      ...n(`${PREM}/Spark`, "RIGO Spark Series f", 1, 3),
      `${PREM}/Spark/Spark series f4.png`,
    ],
    card: `${PREM}/Spark/RIGO Spark Series f1.png`,
  },
}

type NewSeries = Photos & {
  name: string
  slug: string
  category: string
  order: number
  subtitle: string
  description: string
  features: string[]
}

/** Series that are new in Sanity (Rolex, Grace, Seltos, Nexa are in the framework PDF; Vela Pro and Cubbo are new) */
const CREATE: NewSeries[] = [
  {
    name: "Vela Pro",
    slug: "vela-pro",
    category: "category-indoor-cob-cyd",
    order: 15,
    subtitle: "COB Cylinder Light",
    description:
      "Vela Pro is a surface-mounted COB cylinder light with a metal body and focused, directional light. Available in black and copper finishes for modern interiors, retail and hospitality spaces.",
    features: ["Surface-mounted design", "Cylindrical metal body", "Focused directional light", "Black & copper finishes"],
    images: n(`${CYD}/Vela Pro`, "Velapro", 1, 7),
    card: `${CYD}/Vela Pro/Velapro2.png`,
  },
  {
    name: "Rolex",
    slug: "rolex",
    category: "category-indoor-cob-premium-light",
    order: 55,
    subtitle: "COB Spot Light",
    description:
      "Rolex is a recessed COB spot light with a textured optical lens and finned metal housing. Offered in three metallic finishes for refined lighting in homes and premium interiors.",
    features: ["Three metallic finishes", "Textured optical lens", "Recessed ceiling design", "Finned metal housing"],
    images: n(`${PREM}/Rolex`, "Rolex", 1, 6),
    card: `${PREM}/Rolex/Rolex2.png`,
  },
  {
    name: "Grace",
    slug: "grace",
    category: "category-indoor-cob-premium-light",
    order: 70,
    subtitle: "COB Spot Light",
    description:
      "Grace is a deep-recessed COB spot light in round, square and twin options. Black and white finishes and spring-clip mounting make it an easy fit for living spaces, hotels and showrooms.",
    features: ["Deep recessed design", "Round, square & twin options", "Black & white finishes", "Spring-clip mounting"],
    images: n(`${PREM}/Grace`, "Grace", 1, 12),
    card: `${PREM}/Grace/Grace2.png`,
  },
  {
    name: "Seltos",
    slug: "seltos",
    category: "category-indoor-cob-premium-light",
    order: 80,
    subtitle: "COB Spot Light",
    description:
      "Seltos is a COB spot light with a round bezel that sits flush with the ceiling. Available in three sizes and in black or white for kitchens, living rooms and commercial spaces.",
    features: ["Three size options", "Flush ceiling fit", "Round bezel profile", "Black & white finishes"],
    images: n(`${PREM}/Seltos`, "Seltos", 1, 7),
    card: `${PREM}/Seltos/Seltos2.png`,
  },
  {
    name: "Cubbo",
    slug: "cubbo",
    category: "category-indoor-cob-premium-light",
    order: 100,
    subtitle: "COB Spot Light",
    description:
      "Cubbo is a square recessed COB spot light in single and twin designs, with a deep-set optical lens and finned housing. Available in black and white finishes.",
    features: ["Single & twin designs", "Black & white finishes", "Deep-set optical lens", "Finned housing design"],
    images: [`${PREM}/Cubbo/Cubbo Series_ Warm Olive LED Poster.png`, ...n(`${PREM}/Cubbo`, "Cubbo", 1, 8)],
    card: `${PREM}/Cubbo/Cubbo1.png`,
  },
  {
    name: "Nexa",
    slug: "nexa",
    category: "category-indoor-linear-spot-light",
    order: 5,
    subtitle: "Linear Spot Light",
    description:
      "Nexa is a recessed linear spot light with deep-set optics in 5-light and 10-light formats. Its white trim gives a clean, architectural line for living rooms, offices and retail.",
    features: ["Recessed linear design", "Multi-light format (5 & 10 light options)", "Deep-set optics", "White trim finish"],
    images: n(`${LIN}/Nexa`, "Nexa", 1, 4),
    card: `${LIN}/Nexa/Nexa2.png`,
  },
]

// ---- upload every photo once (Sanity de-duplicates identical files), 6 at a time
const all = [...Object.values(REPLACE), ...CREATE]
const paths = [...new Set(all.flatMap((v) => [...v.images, v.card]))]
const assetIds = new Map<string, string>()
const queue = [...paths]
let done = 0
async function worker() {
  for (let p = queue.shift(); p; p = queue.shift()) {
    for (let attempt = 1; ; attempt++) {
      try {
        const asset = await client.assets.upload("image", createReadStream(join(process.cwd(), p)), { filename: basename(p) })
        assetIds.set(p, asset._id)
        break
      } catch (error) {
        if (attempt >= 3) throw error
        await new Promise((r) => setTimeout(r, 1500 * attempt))
      }
    }
    if (++done % 10 === 0 || done === paths.length) console.log(`  photos uploaded: ${done}/${paths.length}`)
  }
}
console.log(`Uploading ${paths.length} photos…`)
await Promise.all(Array.from({ length: 6 }, worker))

const img = (p: string, key?: string) => ({
  ...(key ? { _key: key } : {}),
  _type: "image",
  asset: { _type: "reference", _ref: assetIds.get(p)! },
})

// ---- one transaction: replace photos on existing series, create the new ones
const tx = client.transaction()
for (const [id, v] of Object.entries(REPLACE)) {
  tx.patch(id, (patch) =>
    patch.set({
      'versions[_key=="v0"].images': v.images.map((p, i) => img(p, `img${i}`)),
      'versions[_key=="v0"].cardImage': img(v.card),
    }),
  )
}
for (const s of CREATE) {
  tx.createIfNotExists({
    _id: `series-indoor-${s.category.replace("category-indoor-", "")}-${s.slug}`,
    _type: "series",
    name: s.name,
    category: { _type: "reference", _ref: s.category },
    slug: { _type: "slug", current: s.slug },
    order: s.order,
    hidden: false,
    versions: [
      {
        _key: "v0",
        _type: "productVersion",
        subtitle: s.subtitle,
        description: s.description,
        features: s.features,
        cardImage: img(s.card),
        images: s.images.map((p, i) => img(p, `img${i}`)),
      },
    ],
  })
}
await tx.commit()
console.log(`Updated ${Object.keys(REPLACE).length} series, created ${CREATE.length} (skipped any that already existed).`)

const ids = [...Object.keys(REPLACE), ...CREATE.map((s) => `series-indoor-${s.category.replace("category-indoor-", "")}-${s.slug}`)]
const drafts: string[] = await client.fetch(`*[_id in $ids]._id`, { ids: ids.map((id) => `drafts.${id}`) })
if (drafts.length) console.log(`Note: these series have unpublished drafts in the Studio (left untouched): ${drafts.join(", ")}`)
