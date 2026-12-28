// =========================================
// DINO ALBUM
// Everything the game knows about each dinosaur,
// plus the code that DRAWS each dinosaur.
// (brain-blast.html and dino-life.js both use this file.)
// =========================================

// For every dino:
//   say     = how to say its name
//   means   = what its name means
//   diet    = "plants" or "meat"
//   long    = how long it was          big  = something the same size
//   heavy   = how much it weighed
//   when    = when it lived            where = where its fossils are found
//   facts   = cool facts for the album
//   life    = one fact for each part of its life: baby, growing up, grown up
//   grownUp = what happens when a hunter comes after a GROWN-UP one:
//             "top"   = nothing hunts it, hunters run away
//             "armed" = it fights back (with = what it fights with)
//             "dodge" = it still has to get away
//   art     = how to draw it (see the drawing code at the bottom)
const DINOS = [
    {
        id: "trex", name: "T. rex", fullName: "Tyrannosaurus rex", say: "tie-RAN-oh-SORE-us REX",
        means: "tyrant lizard king", diet: "meat",
        long: "40 feet", big: "as long as a school bus", heavy: "8 or 9 tons (more than an elephant)",
        when: "Late Cretaceous, 68 to 66 million years ago", where: "North America",
        facts: [
            "Its bite was one of the strongest of any land animal ever. It could crunch right through bone.",
            "Its arms were short, but they were not weak. Scientists think each arm could lift hundreds of pounds.",
            "The smelling part of its brain was huge, so it could sniff out food from far away."
        ],
        life: [
            "A baby T. rex was about as big as a skinny dog. Scientists think it may have been covered in fluffy feathers!",
            "A teenage T. rex grew super fast. It could put on almost 5 pounds every single day.",
            "A grown-up T. rex was the top hunter in its world. Nothing hunted it."
        ],
        grownUp: { kind: "top" },
        art: { type: "biped", colors: ["#6a994e", "#386641", "#bc4749"], head: [58, 34], teeth: true, tinyArms: true }
    },
    {
        id: "trike", name: "Triceratops", fullName: "Triceratops", say: "try-SAIR-uh-tops",
        means: "three-horned face", diet: "plants",
        long: "30 feet", big: "as long as two cars", heavy: "up to 12 tons (like two elephants)",
        when: "Late Cretaceous, 68 to 66 million years ago", where: "North America",
        facts: [
            "Its skull could be 8 feet long. That is one of the biggest skulls of any land animal.",
            "It had a beak like a parrot and up to 800 teeth for slicing tough plants.",
            "It lived in the same place and time as T. rex. Fossils with bite marks show that they really fought."
        ],
        life: [
            "A baby Triceratops had tiny horn nubs, only about as long as your thumb.",
            "When it was young, its horns curved backward. As it grew up, they slowly curved forward!",
            "A grown-up had horns about 3 feet long. Even T. rex had to be careful."
        ],
        grownUp: { kind: "armed", with: "horns" },
        art: { type: "quad", colors: ["#e0a458", "#9c6b2f", "#d1495b"], look: "trike" }
    },
    {
        id: "stego", name: "Stegosaurus", fullName: "Stegosaurus", say: "STEG-oh-SORE-us",
        means: "roof lizard", diet: "plants",
        long: "30 feet", big: "as long as two cars", heavy: "about 5 tons (like a big elephant)",
        when: "Late Jurassic, 155 to 145 million years ago", where: "North America and Europe",
        facts: [
            "It had 17 bony plates along its back. Scientists think they were for showing off.",
            "The four spikes on its tail have a funny name: the thagomizer. The name came from a cartoon!",
            "It was as big as a bus, but its brain was only about the size of a lime."
        ],
        life: [
            "A baby Stegosaurus stayed low to the ground, munching ferns and mosses.",
            "Its plates grew bigger and bigger as it grew up.",
            "A grown-up swung its spiky tail at hunters. One Allosaurus fossil has a hole that fits a Stegosaurus spike!"
        ],
        grownUp: { kind: "armed", with: "spiky tail" },
        art: { type: "quad", colors: ["#7cb518", "#4f7a0f", "#fb8500"], look: "stego" }
    },
    {
        id: "raptor", name: "Velociraptor", fullName: "Velociraptor", say: "veh-LOSS-ih-RAP-tor",
        means: "speedy thief", diet: "meat",
        long: "6 feet (mostly tail)", big: "about as tall as a turkey", heavy: "about 35 pounds",
        when: "Late Cretaceous, 75 to 71 million years ago", where: "Mongolia, in Asia",
        facts: [
            "It had feathers! Scientists found little bumps on its arm bone where feathers were attached.",
            "Each foot had one big curved claw that it held up off the ground.",
            "A famous fossil shows a Velociraptor and a Protoceratops stuck in the middle of a fight."
        ],
        life: [
            "Scientists think baby Velociraptors hatched covered in fluffy down, like chicks.",
            "It grew up in a hot, sandy desert with giant dunes.",
            "Even grown up, it was only as tall as a turkey. It still had to watch out for bigger hunters."
        ],
        grownUp: { kind: "dodge" },
        art: { type: "biped", colors: ["#d4a373", "#8a5a2b", "#e76f51"], head: [40, 18], teeth: true, feathers: true, slim: true }
    },
    {
        id: "brachio", name: "Brachiosaurus", fullName: "Brachiosaurus", say: "BRACK-ee-oh-SORE-us",
        means: "arm lizard", diet: "plants",
        long: "80 feet", big: "as long as two school buses", heavy: "more than 30 tons",
        when: "Late Jurassic, 154 to 150 million years ago", where: "North America",
        facts: [
            "Its front legs were longer than its back legs, so its back sloped like a slide.",
            "It could reach as high as a four-story building to eat from the treetops.",
            "It may have eaten hundreds of pounds of leaves every day."
        ],
        life: [
            "Even giant long-necks hatched from eggs smaller than a soccer ball.",
            "Young long-necks grew amazingly fast. They had to, so hunters could not catch them.",
            "A grown-up was so huge that almost no hunter would dare attack it."
        ],
        grownUp: { kind: "top" },
        art: { type: "sauropod", colors: ["#5fa8d3", "#2c6e91", "#1b4965"], headAt: [186, 26], bump: true }
    },
    {
        id: "ankylo", name: "Ankylosaurus", fullName: "Ankylosaurus", say: "an-KYE-loh-SORE-us",
        means: "fused lizard", diet: "plants",
        long: "25 feet", big: "as long as a moving truck", heavy: "5 to 8 tons (like an elephant)",
        when: "Late Cretaceous, 68 to 66 million years ago", where: "North America",
        facts: [
            "Its armor was made of bony plates that grew right in its skin, like a crocodile's.",
            "The club on its tail could swing hard enough to break bones.",
            "It was built low and wide, like a tank."
        ],
        life: [
            "Scientists think baby ankylosaurs did not have a tail club yet. It grew in later.",
            "As it grew, more and more armor covered its back.",
            "If a T. rex came close, a grown-up could swing its heavy tail club."
        ],
        grownUp: { kind: "armed", with: "tail club" },
        art: { type: "quad", colors: ["#a68a64", "#6b5637", "#582f0e"], look: "ankylo" }
    },
    {
        id: "spino", name: "Spinosaurus", fullName: "Spinosaurus", say: "SPINE-oh-SORE-us",
        means: "spine lizard", diet: "meat",
        long: "46 feet", big: "longer than T. rex", heavy: "about 7 tons",
        when: "Cretaceous, about 95 million years ago", where: "North Africa",
        facts: [
            "The sail on its back was held up by spines taller than a grown-up person.",
            "It had cone-shaped teeth like a crocodile, perfect for grabbing slippery fish.",
            "Its tail was shaped like a paddle. Scientists think it used it for swimming."
        ],
        life: [
            "A tiny Spinosaurus claw fossil shows that babies were built like little copies of the grown-ups.",
            "It grew up beside giant rivers full of fish as big as cars.",
            "A grown-up was one of the biggest meat-eating dinosaurs of all time."
        ],
        grownUp: { kind: "top" },
        art: { type: "biped", colors: ["#48a9a6", "#22676a", "#e4572e"], head: [66, 20], teeth: true, sail: true }
    },
    {
        id: "diplo", name: "Diplodocus", fullName: "Diplodocus", say: "dih-PLOD-uh-kus",
        means: "double beam", diet: "plants",
        long: "85 feet", big: "longer than two school buses", heavy: "about 15 tons",
        when: "Late Jurassic, 154 to 152 million years ago", where: "North America",
        facts: [
            "Its tail had about 80 bones in it. It may have cracked its tail like a whip.",
            "Its teeth were shaped like pegs and were only at the front. It used them like a rake to strip leaves.",
            "Its teeth wore out fast. Each one was replaced by a new tooth about once a month."
        ],
        life: [
            "A young Diplodocus had a narrower snout than a grown-up. It may have eaten different plants.",
            "Fossil footprints show that long-necks walked together in herds.",
            "A grown-up was longer than almost any other animal that ever walked on land."
        ],
        grownUp: { kind: "top" },
        art: { type: "sauropod", colors: ["#b08968", "#7f5539", "#9c6644"], headAt: [212, 60], spines: true, whip: true }
    },
    {
        id: "para", name: "Parasaurolophus", fullName: "Parasaurolophus", say: "PAIR-uh-sore-OLL-uh-fus",
        means: "near crested lizard", diet: "plants",
        long: "30 feet", big: "as long as two cars", heavy: "about 3 tons",
        when: "Late Cretaceous, 76 to 73 million years ago", where: "North America",
        facts: [
            "The crest on its head was more than 3 feet long and hollow inside.",
            "Scientists think it blew air through its crest to honk, like a trumpet.",
            "It could walk on two legs or on four."
        ],
        life: [
            "A baby fossil named Joe shows that babies only had a little bump where the crest would be.",
            "Joe grew to 6 feet long in less than one year! Babies probably had squeakier voices, too.",
            "Grown-ups lived in herds and may have called to each other with deep honks."
        ],
        grownUp: { kind: "dodge" },
        art: { type: "biped", colors: ["#f4a261", "#b86b25", "#2a9d8f"], head: [46, 22], duck: true, crest: true }
    },
    {
        id: "pachy", name: "Pachycephalosaurus", fullName: "Pachycephalosaurus", say: "PACK-ee-SEF-uh-loh-SORE-us",
        means: "thick-headed lizard", diet: "plants",
        long: "15 feet", big: "as long as a car", heavy: "about 1,000 pounds",
        when: "Late Cretaceous, 70 to 66 million years ago", where: "North America",
        facts: [
            "The bone on top of its head was about 9 inches thick!",
            "Many of its skulls have healed bumps and dents, so scientists think they really did bash heads.",
            "It had sharp teeth in front and leaf-shaped teeth in back, so it may have eaten more than just plants."
        ],
        life: [
            "Many scientists think the babies had flat, spiky heads with no dome at all.",
            "As it grew up, the dome on its head got taller and thicker.",
            "A grown-up could ram a hunter with its super-thick skull."
        ],
        grownUp: { kind: "armed", with: "thick skull" },
        art: { type: "biped", colors: ["#9d8189", "#6d4c57", "#ffb703"], head: [38, 24], dome: true }
    },
    {
        id: "allo", name: "Allosaurus", fullName: "Allosaurus", say: "AL-oh-SORE-us",
        means: "different lizard", diet: "meat",
        long: "30 feet", big: "as long as two cars", heavy: "about 2 tons",
        when: "Late Jurassic, 155 to 145 million years ago", where: "North America and Europe",
        facts: [
            "It was the top hunter of the Jurassic, millions of years before T. rex.",
            "It had a little horn above each eye.",
            "It could open its jaws super wide to take a big bite."
        ],
        life: [
            "A baby Allosaurus was small and quick. It probably chased lizards and bugs.",
            "A teenage Allosaurus fossil named Big Al had 19 broken or hurt bones. Growing up was hard!",
            "A grown-up hunted giant plant-eaters like Stegosaurus."
        ],
        grownUp: { kind: "top" },
        art: { type: "biped", colors: ["#e76f51", "#9d3b22", "#264653"], head: [50, 28], teeth: true, brow: true }
    },
    {
        id: "micro", name: "Microraptor", fullName: "Microraptor", say: "MY-crow-RAP-tor",
        means: "small thief", diet: "meat",
        long: "3 feet", big: "about the size of a crow", heavy: "about 2 pounds",
        when: "Early Cretaceous, about 120 million years ago", where: "China",
        facts: [
            "It had FOUR wings: two on its arms and two on its legs.",
            "Scientists studied its fossil feathers and learned they were shiny black, like a crow's.",
            "Fossils have been found with its last meals still inside: a bird, a fish, and a lizard."
        ],
        life: [
            "A baby Microraptor was tiny enough to sit in your hand.",
            "It learned to glide from tree to tree using all four wings.",
            "Even grown up, it was small. It had to stay away from bigger hunters."
        ],
        grownUp: { kind: "dodge" },
        art: { type: "biped", colors: ["#3d405b", "#1b1d2e", "#4cc9f0"], head: [36, 17], teeth: true, feathers: true, legWings: true, slim: true }
    },
    {
        id: "maia", name: "Maiasaura", fullName: "Maiasaura", say: "MY-uh-SORE-uh",
        means: "good mother lizard", diet: "plants",
        long: "30 feet", big: "as long as two cars", heavy: "about 4 tons",
        when: "Late Cretaceous, about 77 million years ago", where: "North America (Montana)",
        facts: [
            "Scientists found its nests with eggs and babies still inside, at a place called Egg Mountain.",
            "It lived in giant herds. One fossil site has the bones of thousands of them.",
            "It was the first dinosaur in space! An astronaut took a piece of its bone and eggshell on the Space Shuttle in 1985."
        ],
        life: [
            "A baby was only 16 inches long. Its parents brought food to the nest.",
            "It grew to almost 5 feet long in its very first year.",
            "It took about 8 years to become a grown-up. Then it had babies of its own to care for."
        ],
        grownUp: { kind: "dodge" },
        art: { type: "biped", colors: ["#a3b18a", "#588157", "#dda15e"], head: [44, 22], duck: true, browCrest: true }
    },
    {
        id: "argentino", name: "Argentinosaurus", fullName: "Argentinosaurus", say: "AR-jen-TEEN-oh-SORE-us",
        means: "Argentina lizard", diet: "plants",
        long: "110 feet", big: "almost as long as three school buses", heavy: "about 70 tons (like a dozen elephants)",
        when: "Cretaceous, about 95 million years ago", where: "Argentina, in South America",
        facts: [
            "It is one of the biggest land animals ever found.",
            "Just one of the bones in its back was more than 5 feet tall.",
            "Scientists have only found a few of its bones, so they are still learning about it."
        ],
        life: [
            "Giant long-necks like this one hatched from eggs about the size of a grapefruit.",
            "A baby weighed about as much as a cat. It had to grow thousands of times heavier!",
            "A grown-up was too enormous for any hunter to take down alone."
        ],
        grownUp: { kind: "top" },
        art: { type: "sauropod", colors: ["#8d99ae", "#4a5568", "#ef233c"], headAt: [202, 40], big: true }
    },
    {
        id: "carno", name: "Carnotaurus", fullName: "Carnotaurus", say: "KAR-no-TORE-us",
        means: "meat-eating bull", diet: "meat",
        long: "25 feet", big: "as long as a moving truck", heavy: "about 1.5 tons",
        when: "Late Cretaceous, about 70 million years ago", where: "Argentina, in South America",
        facts: [
            "It had two thick horns above its eyes, like a bull.",
            "Its arms were even tinier than a T. rex's.",
            "Fossils of its skin show it was covered in bumpy scales."
        ],
        life: [
            "A baby Carnotaurus was small and had to hide from bigger hunters.",
            "As it grew, the muscles in its tail got huge. They made it a very fast runner.",
            "A grown-up was one of the fastest big hunters of its time."
        ],
        grownUp: { kind: "top" },
        art: { type: "biped", colors: ["#c1121f", "#780000", "#fdf0d5"], head: [40, 32], teeth: true, horns: true, tinyArms: true }
    },
    {
        id: "theri", name: "Therizinosaurus", fullName: "Therizinosaurus", say: "THAIR-uh-ZEEN-oh-SORE-us",
        means: "scythe lizard", diet: "plants",
        long: "30 feet", big: "as long as two cars", heavy: "about 5 tons",
        when: "Late Cretaceous, about 70 million years ago", where: "Mongolia, in Asia",
        facts: [
            "Its claws may have been up to 3 feet long. Those are the longest claws of any animal we know of!",
            "It was related to meat-eaters like T. rex, but it ate plants.",
            "Its close cousins had feathers, so it probably did too."
        ],
        life: [
            "Fossil eggs of its cousins show that babies could probably walk right after hatching.",
            "As it grew, its neck got longer and its claws got huge.",
            "A grown-up could swipe at hunters with its giant claws."
        ],
        grownUp: { kind: "armed", with: "giant claws" },
        art: { type: "biped", colors: ["#bc6c25", "#7a4416", "#606c38"], head: [26, 15], headAt: [178, 24], neck: 14, claws: true, belly: true }
    }
];

function dinoById(id) { return DINOS.find(d => d.id === id); }

// =========================================
// DRAWING THE DINOS
// Each dino is built out of simple shapes: ovals, lines, and
// pointy bits. Everything is drawn twice: first a little bigger
// in a dark color (that makes the outline), then in its real color.
// =========================================

const CREAM = "#fff8e7";

// Turns one shape into SVG. "ink" is the color, "grow" makes it fatter (for outlines).
function shapeSvgPart(s, ink, grow) {
    const tf = s.tf ? ' transform="' + s.tf + '"' : "";
    if (s.t === "e") {
        const rot = s.rot ? ' transform="rotate(' + s.rot + " " + s.cx + " " + s.cy + ')"' : "";
        const oval = '<ellipse cx="' + s.cx + '" cy="' + s.cy + '" rx="' + (s.rx + grow) + '" ry="' + (s.ry + grow) + '" fill="' + ink + '"' + rot + "/>";
        return s.tf ? "<g" + tf + ">" + oval + "</g>" : oval;
    }
    if (s.t === "l") {
        return '<path d="' + s.d + '" fill="none" stroke="' + ink + '" stroke-width="' + (s.w + grow * 2) +
               '" stroke-linecap="round" stroke-linejoin="round"' + tf + "/>";
    }
    return '<path d="' + s.d + '" fill="' + ink + '" stroke="' + ink + '" stroke-width="' + (grow * 2) +
           '" stroke-linejoin="round"' + tf + "/>";
}

// Draws a group of shapes with one outline around the whole group
function drawGroup(shapes, color, dark) {
    return shapes.map(s => shapeSvgPart(s, dark, 2.6)).join("") +
           shapes.map(s => shapeSvgPart(s, s.color || color, 0)).join("");
}

function roundBox(x, y, w, h, r) {
    return "M " + (x + r) + " " + y + " h " + (w - 2 * r) + " q " + r + " 0 " + r + " " + r + " v " + (h - 2 * r) +
           " q 0 " + r + " " + (-r) + " " + r + " h " + (-(w - 2 * r)) + " q " + (-r) + " 0 " + (-r) + " " + (-r) +
           " v " + (-(h - 2 * r)) + " q 0 " + (-r) + " " + r + " " + (-r) + " Z";
}

// A friendly eye
function eyeSvg(x, y, size) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (4.6 * size) + '" fill="#ffffff" stroke="#222" stroke-width="1.2"/>' +
           '<circle cx="' + (x + 1.2 * size) + '" cy="' + y + '" r="' + (2.4 * size) + '" fill="#222"/>' +
           '<circle cx="' + (x + 2 * size) + '" cy="' + (y - 1.2 * size) + '" r="' + (0.9 * size) + '" fill="#ffffff"/>';
}

// stage is "baby", "teen", or "adult". Babies get big heads, big eyes, and tiny horns.
function dinoSvg(dino, stage) {
    stage = stage || "adult";
    const F = { baby: 0.3, teen: 0.65, adult: 1 }[stage];     // size of horns, plates, sails, crests
    const H = { baby: 1.32, teen: 1.14, adult: 1 }[stage];    // size of the head
    const E = { baby: 1.55, teen: 1.25, adult: 1 }[stage];    // size of the eyes
    const a = dino.art;
    const main = a.colors[0], dark = a.colors[1], accent = a.colors[2];
    const parts = a.type === "biped" ? drawBiped(a, F, H, E, main, dark, accent)
                : a.type === "sauropod" ? drawSauropod(a, F, H, E, main, dark, accent)
                : drawQuad(a, F, H, E, main, dark, accent);
    return '<svg class="dino-art" viewBox="-8 0 252 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + dino.name + '">' +
           '<ellipse cx="112" cy="150" rx="70" ry="6" fill="rgba(0,0,0,0.18)"/>' + parts + "</svg>";
}

// ---------- Dinos that walk on two legs ----------
function drawBiped(a, F, H, E, main, dark, accent) {
    const hx = a.headAt ? a.headAt[0] : 158, hy = a.headAt ? a.headAt[1] : 46;
    const len = a.head[0], deep = a.head[1];
    const x0 = hx - 8, y0 = hy - deep * 0.6;
    const headTf = "translate(" + hx + " " + hy + ") scale(" + H + ") translate(" + (-hx) + " " + (-hy) + ")";
    const thin = a.slim ? 0.8 : 1;
    let out = "";

    // Far-side leg and arm (a darker color, because they are in shadow)
    const far = [
        { t: "e", cx: 122, cy: 100, rx: 13 * thin, ry: 21, rot: 14 },
        { t: "l", d: "M 126 116 L 121 141 L 137 145", w: 8 * thin }
    ];
    out += drawGroup(far, dark, "#222");

    // Things that stand up behind the body
    if (a.sail) {
        const top = 60 - 74 * F;
        out += drawGroup([{ t: "p", d: "M 80 66 C 90 " + top + " 138 " + (top - 6) + " 150 56 Z" }], accent, dark);
        for (let i = 0; i < 5; i++) {
            const x = 92 + i * 12;
            out += '<path d="M ' + x + " 64 L " + (x + 2) + " " + (64 - (58 - Math.abs(i - 2) * 9) * F) + '" stroke="' + dark + '" stroke-width="1.6" opacity="0.6"/>';
        }
    }
    if (a.feathers) out += drawGroup([{ t: "e", cx: 18, cy: 54, rx: 14, ry: 8, rot: -8 }], accent, dark);

    // Tail, body, neck, head, and the near-side leg all share one outline
    const body = [
        { t: "p", d: "M 86 62 Q 46 56 8 55 Q 46 82 88 100 Z" },
        { t: "e", cx: 112, cy: 80, rx: 40 * (a.slim ? 0.9 : 1), ry: (a.belly ? 30 : 25) * thin, rot: -18 },
        { t: "l", d: "M 138 70 Q " + ((138 + hx) / 2 + 4) + " " + ((70 + hy) / 2 + 2) + " " + hx + " " + hy, w: (a.neck || 20) * thin },
        { t: "p", d: roundBox(x0, y0, len, deep, deep * 0.42), tf: headTf },
        { t: "e", cx: 104, cy: 102, rx: 15 * thin, ry: 23, rot: 14 },
        { t: "l", d: "M 108 118 L 102 142 L 119 146", w: 9 * thin }
    ];
    if (a.crest) {
        body.push({ t: "l", d: "M " + (hx + 8) + " " + (y0 + 2) + " Q " + (hx - 6 - 14 * F) + " " + (y0 - 6 - 8 * F) + " " + (hx - 10 - 40 * F) + " " + (y0 - 2 - 22 * F), w: 9, tf: headTf });
    }
    if (a.dome) body.push({ t: "e", cx: x0 + len * 0.36, cy: y0 + 3, rx: 14, ry: 5 + 9 * F, tf: headTf });
    if (a.duck) body.push({ t: "e", cx: x0 + len - 2, cy: y0 + deep * 0.62, rx: 11, ry: 6.5, tf: headTf });
    out += drawGroup(body, main, dark);

    // Spots on the back
    [[96, 70, 7, 4], [116, 62, 6, 3.5], [70, 68, 6, 3]].forEach(s => {
        out += '<ellipse cx="' + s[0] + '" cy="' + s[1] + '" rx="' + s[2] + '" ry="' + s[3] + '" fill="' + dark + '" opacity="0.35"/>';
    });

    // Arms
    if (a.feathers) {
        out += drawGroup([{ t: "p", d: "M 134 82 L 168 94 L 156 108 L 140 104 L 128 98 Z" }], accent, dark);
        out += '<path d="M 140 88 L 158 100 M 136 94 L 150 104" stroke="' + dark + '" stroke-width="1.4" opacity="0.6" fill="none"/>';
    } else if (a.claws) {
        out += drawGroup([{ t: "l", d: "M 140 86 L 160 102", w: 7 }], main, dark);
        const c = 10 + 22 * F;
        [[c * 0.85, c * 0.5], [c * 0.55, c * 0.85], [c * 0.2, c]].forEach(p => {
            out += '<path d="M 160 102 L ' + (160 + p[0]) + " " + (102 + p[1]) + '" stroke="' + dark + '" stroke-width="5.5" stroke-linecap="round"/>' +
                   '<path d="M 160 102 L ' + (160 + p[0]) + " " + (102 + p[1]) + '" stroke="' + CREAM + '" stroke-width="3" stroke-linecap="round"/>';
        });
    } else {
        const reach = a.tinyArms ? 8 : 15;
        out += drawGroup([{ t: "l", d: "M 140 88 L " + (140 + reach) + " " + (88 + reach), w: a.tinyArms ? 4.5 : 6 }], main, dark);
    }
    if (a.legWings) out += drawGroup([{ t: "p", d: "M 98 112 L 80 132 L 96 138 L 108 124 Z" }], accent, dark);

    // Face (it grows and shrinks with the head)
    let face = "";
    const mouthY = y0 + deep * 0.72;
    if (a.teeth) {
        face += '<path d="M ' + (x0 + len * 0.34) + " " + mouthY + " L " + (x0 + len - 3) + " " + (mouthY - 1) + '" stroke="' + dark + '" stroke-width="2" stroke-linecap="round"/>';
        for (let x = x0 + len * 0.4; x < x0 + len - 6; x += 6) {
            face += '<path d="M ' + x + " " + mouthY + " l 2.2 5 l 2.2 -5 Z" + '" fill="#ffffff" stroke="' + dark + '" stroke-width="0.8"/>';
        }
    } else {
        face += '<path d="M ' + (x0 + len * 0.45) + " " + mouthY + " Q " + (x0 + len * 0.7) + " " + (mouthY + 4) + " " + (x0 + len - 4) + " " + (mouthY - 2) + '" stroke="' + dark + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    }
    face += '<circle cx="' + (x0 + len - 6) + '" cy="' + (y0 + deep * 0.3) + '" r="1.4" fill="' + dark + '"/>';
    const ex = x0 + len * 0.3, ey = y0 + deep * 0.38;
    if (a.horns) {
        face += '<path d="M ' + (ex - 5) + " " + (y0 + 3) + " L " + (ex + 1) + " " + (y0 - 4 - 12 * F) + " L " + (ex + 8) + " " + (y0 + 3) + ' Z" fill="' + accent + '" stroke="' + dark + '" stroke-width="2" stroke-linejoin="round"/>';
    }
    if (a.brow || a.browCrest) {
        face += '<path d="M ' + (ex - 4) + " " + (y0 + 2) + " L " + (ex + 2) + " " + (y0 - 2 - 5 * F) + " L " + (ex + 8) + " " + (y0 + 2) + ' Z" fill="' + accent + '" stroke="' + dark + '" stroke-width="1.6" stroke-linejoin="round"/>';
    }
    if (a.dome) {
        face += '<circle cx="' + (x0 + 2) + '" cy="' + (y0 + 4) + '" r="2.2" fill="' + accent + '"/><circle cx="' + (x0 - 2) + '" cy="' + (y0 + 10) + '" r="2.2" fill="' + accent + '"/>';
    }
    face += eyeSvg(ex, ey, E);
    out += '<g transform="' + headTf + '">' + face + "</g>";
    return out;
}

// ---------- Long-necks ----------
function drawSauropod(a, F, H, E, main, dark, accent) {
    const hx = a.headAt[0], hy = a.headAt[1];
    const headTf = "translate(" + hx + " " + hy + ") scale(" + H + ") translate(" + (-hx) + " " + (-hy) + ")";
    const fat = a.big ? 1.1 : 1;
    let out = "";

    out += drawGroup([
        { t: "l", d: "M 84 104 L 84 144", w: 15 },
        { t: "l", d: "M 134 102 L 134 144", w: 15 }
    ], dark, "#222");

    const tail = a.whip ? "M 64 80 Q 28 86 2 108 Q 30 108 66 116 Z" : "M 64 80 Q 30 90 8 124 Q 36 114 66 116 Z";
    const body = [
        { t: "p", d: tail },
        { t: "e", cx: 100, cy: 98, rx: 46 * fat, ry: 27 * fat, rot: a.bump ? -8 : 0 },
        { t: "l", d: "M 134 88 Q " + (hx - 22) + " " + (hy + 44) + " " + hx + " " + hy, w: a.whip ? 15 : 18 },
        { t: "e", cx: hx + 7, cy: hy - 1, rx: 14, ry: 9, rot: -12, tf: headTf },
        { t: "l", d: "M 70 108 L 70 145", w: 16 },
        { t: "l", d: "M 120 106 L 120 145", w: 16 }
    ];
    if (a.bump) body.push({ t: "e", cx: hx + 3, cy: hy - 9, rx: 7, ry: 3 + 4 * F, tf: headTf });
    out += drawGroup(body, main, dark);

    // Little spines down the back
    if (a.spines) {
        for (let x = 62; x <= 128; x += 11) {
            const y = 98 - 27 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 100) / 46, 2)));
            out += '<path d="M ' + (x - 4) + " " + (y + 1) + " L " + x + " " + (y - 3 - 7 * F) + " L " + (x + 4) + " " + (y + 1) + ' Z" fill="' + accent + '" stroke="' + dark + '" stroke-width="1.4" stroke-linejoin="round"/>';
        }
    }
    [[88, 86, 8, 4.5], [108, 80, 7, 4], [70, 92, 6, 3.5]].forEach(s => {
        out += '<ellipse cx="' + s[0] + '" cy="' + s[1] + '" rx="' + s[2] + '" ry="' + s[3] + '" fill="' + accent + '" opacity="0.4"/>';
    });

    // Toenails
    [70, 120].forEach(x => {
        out += '<path d="M ' + (x - 5) + " 150 h 3 M " + x + " 150 h 3 M " + (x + 5) + ' 150 h 3" stroke="' + CREAM + '" stroke-width="3" stroke-linecap="round"/>';
    });

    let face = '<path d="M ' + (hx + 8) + " " + (hy + 3) + " Q " + (hx + 14) + " " + (hy + 6) + " " + (hx + 19) + " " + (hy + 1) + '" stroke="' + dark + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    face += eyeSvg(hx + 6, hy - 3, E * 0.85);
    out += '<g transform="' + headTf + '">' + face + "</g>";
    return out;
}

// ---------- Dinos that walk on four legs: Triceratops, Stegosaurus, Ankylosaurus ----------
function drawQuad(a, F, H, E, main, dark, accent) {
    const look = a.look;
    const by = look === "ankylo" ? 102 : look === "stego" ? 92 : 96;      // how high the body sits
    const ry = look === "ankylo" ? 21 : look === "stego" ? 31 : 27;       // how round the body is
    const rx = look === "ankylo" ? 54 : 50;
    let out = "";

    out += drawGroup([
        { t: "l", d: "M 86 108 L 86 144", w: 14 },
        { t: "l", d: "M 146 108 L 146 144", w: 14 }
    ], dark, "#222");

    // Stegosaurus plates stand up behind the body
    if (look === "stego") {
        for (let row = 0; row < 2; row++) {
            for (let i = 0; i < 6; i++) {
                const t = i / 5;
                const x = 72 + t * 68 + (row === 0 ? 7 : 0);
                const top = by - ry * Math.sqrt(Math.max(0, 1 - Math.pow((x - 112) / rx, 2)));
                const h = (10 + 22 * Math.sin(Math.PI * t)) * F;
                out += '<path d="M ' + (x - 11) + " " + (top + 4) + " L " + (x - 5) + " " + (top - h * 0.6) + " L " + x + " " + (top - h) + " L " + (x + 5) + " " + (top - h * 0.6) + " L " + (x + 11) + " " + (top + 4) + " L " + x + " " + (top + 12) +
                       ' Z" fill="' + (row === 0 ? "#d97706" : accent) + '" stroke="' + dark + '" stroke-width="2" stroke-linejoin="round"/>';
            }
        }
        [[30, 96, 22, 80], [20, 104, 8, 90]].forEach(s => {
            const tipX = s[0] + (s[2] - s[0]) * (0.4 + 0.6 * F), tipY = s[1] + (s[3] - s[1]) * (0.4 + 0.6 * F);
            out += '<path d="M ' + s[0] + " " + s[1] + " L " + tipX + " " + tipY + '" stroke="' + dark + '" stroke-width="7" stroke-linecap="round"/>' +
                   '<path d="M ' + s[0] + " " + s[1] + " L " + tipX + " " + tipY + '" stroke="' + CREAM + '" stroke-width="3.5" stroke-linecap="round"/>';
        });
    }

    const tailD = look === "ankylo" ? "M 66 92 Q 40 96 14 100 Q 42 108 68 112 Z" : "M 70 " + (by - 20) + " Q 40 " + (by - 10) + " 12 112 Q 44 108 72 " + (by + 14) + " Z";
    const body = [{ t: "p", d: tailD }, { t: "e", cx: 112, cy: by, rx: rx, ry: ry }];

    let hx, hy;    // the middle of the head
    if (look === "stego") {
        hx = 182; hy = 116;
        body.push({ t: "l", d: "M 152 100 Q 166 108 " + hx + " " + hy, w: 15 });
    } else if (look === "ankylo") {
        hx = 176; hy = 106;
        body.push({ t: "l", d: "M 156 104 L " + hx + " " + hy, w: 18 });
    } else {
        hx = 176; hy = 98;
    }
    const headTf = "translate(" + hx + " " + hy + ") scale(" + H + ") translate(" + (-hx) + " " + (-hy) + ")";

    if (look === "stego") body.push({ t: "e", cx: hx + 4, cy: hy, rx: 14, ry: 9, tf: headTf });
    if (look === "ankylo") {
        body.push({ t: "e", cx: hx + 4, cy: hy, rx: 17, ry: 12, tf: headTf });
        if (F > 0.5) body.push({ t: "e", cx: 14, cy: 100, rx: 4 + 9 * F, ry: 3 + 7 * F });       // the tail club
    }
    body.push({ t: "l", d: "M 74 110 L 74 145", w: 15 });
    body.push({ t: "l", d: "M 134 110 L 134 145", w: 15 });
    out += drawGroup(body, main, dark);

    if (look === "ankylo") {
        // Rows of armor bumps and a few side spikes
        for (let x = 68; x <= 156; x += 11) {
            const top = by - ry * Math.sqrt(Math.max(0, 1 - Math.pow((x - 112) / rx, 2)));
            out += '<circle cx="' + x + '" cy="' + (top + 4) + '" r="' + (2.5 + 2.5 * F) + '" fill="' + accent + '" stroke="' + dark + '" stroke-width="1.2"/>';
            if (x > 74 && x < 150) out += '<circle cx="' + (x + 5) + '" cy="' + (top + 15) + '" r="' + (2 + 2 * F) + '" fill="' + accent + '" opacity="0.8"/>';
        }
        out += '<path d="M ' + (hx - 9) + " " + (hy - 9) + " l -7 " + (-4 - 4 * F) + ' l 9 0 Z" fill="' + CREAM + '" stroke="' + dark + '" stroke-width="1.4" stroke-linejoin="round" transform="' + headTf + '"/>';
    } else {
        [[96, by - 12, 8, 4.5], [118, by - 16, 7, 4], [78, by - 4, 6, 3.5]].forEach(s => {
            out += '<ellipse cx="' + s[0] + '" cy="' + s[1] + '" rx="' + s[2] + '" ry="' + s[3] + '" fill="' + dark + '" opacity="0.3"/>';
        });
    }

    let face = "";
    if (look === "trike") {
        // The frill goes behind the head, then the head, then the horns on top
        const frillR = 14 + 19 * F;
        let head = drawGroup([{ t: "e", cx: hx - 17, cy: hy - 19, rx: frillR * 0.72, ry: frillR, rot: 26 }], accent, dark);
        head += drawGroup([
            { t: "e", cx: hx + 2, cy: hy, rx: 25, ry: 18 },
            { t: "p", d: "M " + (hx + 20) + " " + (hy - 4) + " L " + (hx + 36) + " " + (hy + 9) + " L " + (hx + 18) + " " + (hy + 13) + " Z" }
        ], main, dark);
        const horn = (x, y, lenX, lenY, w, ink) =>
            '<path d="M ' + (x - w) + " " + (y + 2) + " L " + (x + lenX * F) + " " + (y - lenY * F) + " L " + (x + w) + " " + (y + 3) + ' Z" fill="' + ink + '" stroke="' + dark + '" stroke-width="2" stroke-linejoin="round"/>';
        head += horn(hx + 10, hy - 14, 30, 24, 5, "#e2d5b8");
        head += horn(hx - 2, hy - 13, 34, 30, 5.5, CREAM);
        head += horn(hx + 24, hy - 6, 5, 16, 4, CREAM);
        face += '<path d="M ' + (hx + 12) + " " + (hy + 9) + " Q " + (hx + 22) + " " + (hy + 12) + " " + (hx + 30) + " " + (hy + 9) + '" stroke="' + dark + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
        face += eyeSvg(hx + 6, hy - 2, E);
        out += '<g transform="' + headTf + '">' + head + face + "</g>";
    } else {
        face += '<path d="M ' + (hx + 6) + " " + (hy + 4) + " Q " + (hx + 12) + " " + (hy + 7) + " " + (hx + 17) + " " + (hy + 3) + '" stroke="' + dark + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
        face += eyeSvg(hx + 4, hy - 3, E * 0.85);
        out += '<g transform="' + headTf + '">' + face + "</g>";
    }

    [74, 134].forEach(x => {
        out += '<path d="M ' + (x - 5) + " 150 h 3 M " + x + " 150 h 3 M " + (x + 5) + ' 150 h 3" stroke="' + CREAM + '" stroke-width="3" stroke-linecap="round"/>';
    });
    return out;
}

// An egg for the Life of a Dino game. cracks goes from 0 (whole) to 4 (about to hatch).
function eggSvg(dino, cracks) {
    const accent = dino.art.colors[0];
    const lines = ["M 70 46 l 10 12 l -8 10", "M 96 30 l -6 14 l 10 8 l -6 12", "M 54 82 l 12 6 l 6 -10 l 12 8", "M 104 76 l -10 10 l 8 12"];
    let out = '<svg class="dino-art" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="egg">' +
              '<ellipse cx="80" cy="140" rx="62" ry="14" fill="#8d6e4a"/><ellipse cx="80" cy="136" rx="50" ry="9" fill="#6f5436"/>' +
              '<ellipse cx="80" cy="80" rx="42" ry="56" fill="#fdf6e3" stroke="#b9a37a" stroke-width="3"/>';
    [[62, 56, 7], [98, 68, 6], [70, 104, 8], [96, 108, 5], [84, 38, 5]].forEach(s => {
        out += '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + s[2] + '" fill="' + accent + '" opacity="0.55"/>';
    });
    for (let i = 0; i < cracks && i < lines.length; i++) {
        out += '<path d="' + lines[i] + '" fill="none" stroke="#5c4a2e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    return out + "</svg>";
}
