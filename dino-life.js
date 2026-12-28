// =========================================
// LIFE OF A DINO
// Hatch from an egg, eat the right food to grow,
// and stay away from hungry hunters!
// (This file uses helpers from brain-blast.html and dino-album.js.)
// =========================================

// The three parts of a dino's life after it hatches.
//   need  = how many foods to eat before you grow
//   size  = how big your dino is on the screen
//   speed = how fast your dino walks
const LIFE_STAGES = [
    { id: "baby",  title: "Baby",       need: 6, size: 78,  speed: 235, hunterSpeed: 105, hunterEvery: 6.5, hunters: 1 },
    { id: "teen",  title: "Growing up", need: 8, size: 108, speed: 255, hunterSpeed: 135, hunterEvery: 5.2, hunters: 2 },
    { id: "adult", title: "Grown-up",   need: 10, size: 144, speed: 265, hunterSpeed: 145, hunterEvery: 4.6, hunters: 2 }
];

// LUKE: you can add more foods here! Each one is [picture, name].
const PLANT_FOODS = [["🌿", "ferns"], ["🍃", "leaves"], ["🌴", "palm leaves"], ["🌲", "pine needles"]];
const MEAT_FOODS  = [["🍖", "meat"], ["🥩", "meat"], ["🦎", "a lizard"], ["🐟", "a fish"]];
const SILLY_FOODS = [["🍕", "Pizza"], ["🍩", "Donuts"], ["🍦", "Ice cream"], ["🌮", "Tacos"]];

const FOODS_ON_FIELD = 5;
const HEARTS = 3;

let life = null;      // Everything about the life being played right now

// ---------- Starting ----------
function startLife(dinoId) {
    const dino = dinoById(dinoId);
    if (!dino || !save.crew.includes(dinoId)) return;

    life = {
        dino: dino, stage: -1, eaten: 0, hearts: HEARTS, hurtEver: false,
        x: 0, y: 0, goalX: 0, goalY: 0, facing: 1,
        foods: [], hunters: [], hunterTimer: 0, safeFor: 0,
        running: false, taps: 0, last: 0, toldFlee: false
    };

    showScreen("life");
    clearField();
    $("life-card").classList.add("hidden");
    $("life-dino").classList.add("hidden");
    $("life-name").innerText = dino.name;
    $("life-stage").innerText = "🥚 Egg";
    $("life-hearts").innerText = "";
    $("grow-fill").style.width = "0%";
    $("grow-label").innerText = "Tap the egg!";

    const egg = $("life-egg");
    egg.innerHTML = eggSvg(dino, 0);
    egg.classList.remove("hidden");
    fieldMessage("Tap the egg to hatch!", 60);
}

// Tapping the egg cracks it a little more each time
function tapEgg() {
    if (!life || life.stage !== -1) return;
    life.taps++;
    const egg = $("life-egg");
    egg.innerHTML = eggSvg(life.dino, Math.min(4, life.taps));
    egg.classList.remove("wiggle");
    void egg.offsetWidth;
    egg.classList.add("wiggle");
    playNotes([[300 + life.taps * 70, 0, 0.08]]);

    if (life.taps >= 5) {
        egg.classList.add("hidden");
        fieldMessage("", 0);
        playNotes([[523, 0, 0.12], [659, 0.12, 0.12], [784, 0.24, 0.25]]);
        const food = life.dino.diet === "plants" ? "plants 🌿" : "meat 🍖";
        showLifeCard({
            art: dinoSvg(life.dino, "baby"),
            title: "🐣 You hatched! You are a baby " + life.dino.name + ".",
            text: life.dino.life[0],
            tip: "Slide your finger to walk. Eat " + food + " to grow. Stay away from hungry hunters!",
            button: "Start my life ➡️",
            then: () => beginStage(0)
        });
    }
}

// ---------- Cards that pop up between the parts of a life ----------
function showLifeCard(card) {
    life.running = false;
    fieldMessage("", 0);
    $("life-card-art").innerHTML = card.art || "";
    $("life-card-title").innerText = card.title;
    $("life-card-text").innerText = card.text || "";
    $("life-card-tip").innerText = card.tip || "";
    $("life-card-extra").innerHTML = card.extra || "";
    $("life-card").classList.toggle("final", !!card.extra);    // the last card is squeezed to fit the rewards
    $("life-card").scrollTop = 0;

    const buttons = $("life-card-buttons");
    buttons.innerHTML = "";
    const add = (label, action) => {
        const btn = document.createElement("button");
        btn.className = "big-btn";
        btn.innerText = label;
        btn.onclick = action;
        buttons.appendChild(btn);
    };
    add(card.button, () => { $("life-card").classList.add("hidden"); card.then(); });
    if (card.button2) add(card.button2, card.then2);
    $("life-card").classList.remove("hidden");
}

// ---------- One part of a life ----------
function beginStage(index) {
    const stage = LIFE_STAGES[index];
    const field = $("field");
    life.stage = index;
    life.eaten = 0;
    life.hearts = HEARTS;
    life.safeFor = 1.5;
    life.hunterTimer = 2.5;
    clearField();

    // Put the dino in the middle, at the right size for its age
    life.w = field.clientWidth;
    life.h = field.clientHeight;
    life.size = Math.min(stage.size, life.w * 0.3);
    life.x = life.goalX = life.w / 2;
    life.y = life.goalY = life.h * 0.68;
    const dinoEl = $("life-dino");
    dinoEl.style.width = life.size + "px";
    $("life-dino-art").innerHTML = dinoSvg(life.dino, stage.id);
    dinoEl.classList.remove("hidden", "blink");

    for (let i = 0; i < FOODS_ON_FIELD; i++) addFood();
    drawLifeHud();

    life.running = true;
    life.last = performance.now();
    requestAnimationFrame(lifeFrame);
}

function drawLifeHud() {
    const stage = LIFE_STAGES[life.stage];
    $("life-stage").innerText = stage.title;
    $("life-hearts").innerText = "❤️".repeat(life.hearts) + "🖤".repeat(HEARTS - life.hearts);
    $("grow-fill").style.width = (100 * life.eaten / stage.need) + "%";
    $("grow-label").innerText = (life.dino.diet === "plants" ? "🌿 " : "🍖 ") + life.eaten + " of " + stage.need;
}

function clearField() {
    if (!life) return;
    life.foods.forEach(f => f.el.remove());
    life.hunters.forEach(h => { h.el.remove(); if (h.warn) h.warn.remove(); });
    life.foods = [];
    life.hunters = [];
}

let messageTimer = null;
function fieldMessage(text, seconds) {
    const box = $("field-msg");
    clearTimeout(messageTimer);
    box.innerText = text;
    box.classList.toggle("hidden", !text);
    if (text && seconds) messageTimer = setTimeout(() => box.classList.add("hidden"), seconds * 1000);
}

// ---------- Food ----------
function addFood() {
    const mine = life.dino.diet === "plants" ? PLANT_FOODS : MEAT_FOODS;
    const notMine = life.dino.diet === "plants" ? MEAT_FOODS : PLANT_FOODS;
    const goodOnes = life.foods.filter(f => f.kind === "good").length;

    // There are always at least two good foods to find
    let kind = "good";
    if (goodOnes >= 2) {
        const roll = Math.random();
        kind = roll < 0.5 ? "good" : roll < 0.82 ? "wrong" : "silly";
    }
    const food = pick(kind === "good" ? mine : kind === "wrong" ? notMine : SILLY_FOODS);

    // Find an empty spot that isn't right on top of the dino or another food
    let x = 0, y = 0;
    for (let tries = 0; tries < 30; tries++) {
        x = rand(36, Math.round(life.w - 36));
        y = rand(Math.round(life.h * 0.3), Math.round(life.h - 34));
        const nearDino = Math.hypot(x - life.x, y - life.y) < life.size * 0.6 + 50;
        const nearFood = life.foods.some(f => Math.hypot(x - f.x, y - f.y) < 64);
        if (!nearDino && !nearFood) break;
    }

    const el = document.createElement("div");
    el.className = "food";
    el.innerText = food[0];
    el.style.transform = "translate(" + (x - 24) + "px," + (y - 24) + "px)";
    $("field").appendChild(el);
    life.foods.push({ el: el, x: x, y: y, kind: kind, name: food[1] });
}

function eatFood(food) {
    life.foods = life.foods.filter(f => f !== food);
    food.el.classList.add("eaten");
    setTimeout(() => food.el.remove(), 300);

    if (food.kind === "good") {
        life.eaten++;
        playNotes([[620 + life.eaten * 40, 0, 0.09], [820 + life.eaten * 40, 0.08, 0.14]]);
        drawLifeHud();
        if (life.eaten >= LIFE_STAGES[life.stage].need) { stageDone(); return; }
    } else if (food.kind === "wrong") {
        fieldMessage("Yuck! " + life.dino.name + " only eats " + life.dino.diet + "!", 2.2);
        playNotes([[230, 0, 0.2]]);
    } else {
        fieldMessage(food.name + " won't be invented for millions of years!", 2.4);
        playNotes([[330, 0, 0.1], [260, 0.1, 0.16]]);
    }
    addFood();
}

// ---------- Hunters ----------
// What a hunter does when it reaches you depends on how grown-up you are
function hunterMode() {
    if (life.stage < 2) return "danger";
    return life.dino.grownUp.kind === "top" ? "flee" : life.dino.grownUp.kind === "armed" ? "bonk" : "danger";
}

function addHunter() {
    const stage = LIFE_STAGES[life.stage];
    const mode = hunterMode();
    const fromLeft = Math.random() < 0.5;
    const little = mode === "flee";      // only little hunters come near a giant
    const size = little ? 84 : Math.min(170, life.w * 0.34);
    // The hunter is a T. rex (or an Allosaurus if YOU are the T. rex)
    const hunterDino = little ? dinoById("raptor") : dinoById(life.dino.id === "trex" ? "allo" : "trex");
    const y = Math.max(life.h * 0.34, Math.min(life.h - size * 0.3, life.y + rand(-80, 80)));

    const el = document.createElement("div");
    el.className = "hunter" + (little ? " little" : "");
    el.style.width = size + "px";
    el.innerHTML = '<div class="flipper">' + dinoSvg(hunterDino, "adult") + "</div>";
    el.style.visibility = "hidden";
    $("field").appendChild(el);

    // A warning sign shows where it will come from
    const warn = document.createElement("div");
    warn.className = "warning";
    warn.innerText = "⚠️";
    warn.style.top = (y - 20) + "px";
    warn.style[fromLeft ? "left" : "right"] = "6px";
    $("field").appendChild(warn);

    life.hunters.push({
        el: el, warn: warn, size: size, mode: mode, wait: 1.1,
        x: fromLeft ? -size / 2 : life.w + size / 2, y: y,
        dir: fromLeft ? 1 : -1, speed: little ? 120 : stage.hunterSpeed, gone: false, scared: false
    });
    if (!little) playNotes([[150, 0, 0.18], [130, 0.2, 0.22]]);
}

function touchHunter(hunter) {
    if (hunter.mode === "bonk") {
        // You are grown up and you fight back!
        hunter.scared = true;
        hunter.dir = hunter.x < life.x ? -1 : 1;
        hunter.speed = 420;
        hunter.el.classList.add("scared");
        fieldMessage("Your " + life.dino.grownUp.with + " sent it running!", 2.2);
        playNotes([[200, 0, 0.08], [500, 0.08, 0.1], [700, 0.18, 0.16]]);
        return;
    }
    // Ouch!
    life.hearts--;
    life.hurtEver = true;
    life.safeFor = 2.2;
    $("life-dino").classList.add("blink");
    setTimeout(() => $("life-dino").classList.remove("blink"), 2200);
    fieldMessage("Ouch! Stay away from the hungry hunter!", 2.2);
    playNotes([[260, 0, 0.15], [180, 0.15, 0.25]]);
    drawLifeHud();

    if (life.hearts <= 0) {
        const index = life.stage;
        showLifeCard({
            art: dinoSvg(life.dino, LIFE_STAGES[index].id),
            title: "Phew, that was close!",
            text: "Life was hard for dinos. Most babies never got to grow up. Rest a little and try this part again!",
            button: "Try again 💪",
            then: () => beginStage(index)
        });
    }
}

// ---------- Growing ----------
function stageDone() {
    life.running = false;
    clearField();
    const dino = life.dino;
    playNotes([[523, 0, 0.12], [659, 0.12, 0.12], [784, 0.24, 0.12], [1047, 0.36, 0.3]]);

    if (life.stage === 0) {
        showLifeCard({
            art: dinoSvg(dino, "teen"),
            title: "🌱 You grew! Now you are growing up.",
            text: dino.life[1],
            tip: "The hunters are getting faster. Keep eating!",
            button: "Keep growing ➡️",
            then: () => beginStage(1)
        });
    } else if (life.stage === 1) {
        const kind = dino.grownUp.kind;
        const tip = kind === "top" ? "You are so big that nothing hunts you now. Watch the little hunters run away!"
                  : kind === "armed" ? "Now you can fight back with your " + dino.grownUp.with + "! Bump into a hunter to scare it off."
                  : "You are still small enough to be hunted, but now you are fast. Keep dodging!";
        showLifeCard({
            art: dinoSvg(dino, "adult"),
            title: "💪 You are all grown up!",
            text: dino.life[2],
            tip: tip,
            button: "Live my grown-up life ➡️",
            then: () => beginStage(2)
        });
    } else {
        finishLife();
    }
}

function finishLife() {
    const dino = life.dino;
    save.lives[dino.id] = (save.lives[dino.id] || 0) + 1;
    if (!life.hurtEver) save.cleanLives++;
    const hatched = hatchDino();
    const trophies = winTrophies();
    storeSave();

    // The rewards for finishing a life
    let extra = '<div class="reward-line">👑 ' + dino.name + " gets a crown in your album!</div>";
    if (hatched) extra += '<div class="reward-line"><span class="reward-art">' + dinoSvg(hatched) + "</span>🥚 A new dino hatched: " + hatched.name + "!</div>";
    extra += trophyLines(trophies);

    showLifeCard({
        art: dinoSvg(dino, "adult"),
        title: "🎉 You lived the whole life of " + aOrAn(dino.name) + " " + dino.name + "!",
        text: life.hurtEver ? "From a tiny egg to a grown-up. Great job!" : "From a tiny egg to a grown-up, and no hunter ever caught you. Amazing!",
        extra: extra,
        button: "🥚 Live another life",
        then: () => showAlbum("life"),
        button2: "🏠 Home",
        then2: () => showHome()
    });
    celebrate();
}

function quitLife() {
    if (!confirm("Stop this dino life and go back?")) return;
    if (life) { life.running = false; clearField(); }
    life = null;
    showAlbum("life");
}

// ---------- The game loop (runs many times every second) ----------
function lifeFrame(now) {
    if (!life || !life.running) return;
    const dt = Math.min(50, now - life.last) / 1000;
    life.last = now;
    const stage = LIFE_STAGES[life.stage];

    // Walk toward the finger
    const dx = life.goalX - life.x, dy = life.goalY - life.y;
    const far = Math.hypot(dx, dy);
    if (far > 3) {
        const step = Math.min(far, stage.speed * dt);
        life.x += dx / far * step;
        life.y += dy / far * step;
        if (Math.abs(dx) > 4) life.facing = dx > 0 ? 1 : -1;
    }
    const half = life.size / 2, tall = life.size * 0.635;
    life.x = Math.max(half * 0.7, Math.min(life.w - half * 0.7, life.x));
    life.y = Math.max(life.h * 0.3, Math.min(life.h - tall * 0.3, life.y));
    $("life-dino").style.transform = "translate(" + (life.x - half) + "px," + (life.y - tall / 2) + "px)";
    $("life-dino-art").style.transform = "scaleX(" + life.facing + ")";

    // Eat anything the dino walks into
    const mouth = life.size * 0.3 + 20;
    life.foods.slice().forEach(food => {
        if (life.running && Math.hypot(food.x - life.x, food.y - life.y) < mouth) eatFood(food);
    });
    if (!life.running) return;

    // Hunters
    life.safeFor -= dt;
    life.hunterTimer -= dt;
    if (life.hunterTimer <= 0 && life.hunters.length < stage.hunters) {
        addHunter();
        life.hunterTimer = stage.hunterEvery;
    }
    life.hunters.forEach(hunter => {
        if (hunter.wait > 0) {                       // still showing the warning sign
            hunter.wait -= dt;
            if (hunter.wait <= 0) { hunter.warn.remove(); hunter.warn = null; hunter.el.style.visibility = "visible"; }
            return;
        }
        const gap = Math.hypot(hunter.x - life.x, hunter.y - life.y);

        // Little hunters run away from a giant grown-up
        if (hunter.mode === "flee" && !hunter.scared && gap < 190) {
            hunter.scared = true;
            hunter.dir = hunter.x < life.x ? -1 : 1;
            hunter.speed = 330;
            if (!life.toldFlee) { life.toldFlee = true; fieldMessage("Now the hunters run away from YOU!", 2.4); }
            playNotes([[700, 0, 0.07], [900, 0.07, 0.1]]);
        }

        hunter.x += hunter.dir * hunter.speed * dt;
        if (!hunter.scared && hunter.mode !== "flee") {
            // It turns a little toward you as it runs
            const turn = Math.sign(life.y - hunter.y) * Math.min(Math.abs(life.y - hunter.y), stage.hunterSpeed * 0.42 * dt);
            hunter.y = Math.max(life.h * 0.3, hunter.y + turn);
        }
        hunter.el.style.transform = "translate(" + (hunter.x - hunter.size / 2) + "px," + (hunter.y - hunter.size * 0.32) + "px)";
        hunter.el.firstChild.style.transform = "scaleX(" + hunter.dir + ")";

        if (!hunter.scared && hunter.mode !== "flee" && life.safeFor <= 0 && gap < life.size * 0.3 + hunter.size * 0.22) {
            touchHunter(hunter);
        }
        if (hunter.x < -hunter.size || hunter.x > life.w + hunter.size) { hunter.gone = true; hunter.el.remove(); }
    });
    life.hunters = life.hunters.filter(hunter => !hunter.gone);

    if (life && life.running) requestAnimationFrame(lifeFrame);
}

// ---------- Fingers, mouse, and keyboard ----------
function setUpLife() {
    const field = $("field");
    const aim = event => {
        if (!life || !life.running) return;
        const box = field.getBoundingClientRect();
        life.goalX = event.clientX - box.left;
        life.goalY = event.clientY - box.top;
    };
    field.addEventListener("pointerdown", aim);
    field.addEventListener("pointermove", aim);
    // Sliding a finger on the field must never scroll the page
    // (but a card with lots of rewards on it is allowed to scroll)
    field.addEventListener("touchmove", event => {
        if (!event.target.closest("#life-card")) event.preventDefault();
    }, { passive: false });

    document.addEventListener("keydown", event => {
        if (!life || !life.running) return;
        const step = 70;
        if (event.key === "ArrowLeft") life.goalX = life.x - step;
        if (event.key === "ArrowRight") life.goalX = life.x + step;
        if (event.key === "ArrowUp") life.goalY = life.y - step;
        if (event.key === "ArrowDown") life.goalY = life.y + step;
        if (event.key.indexOf("Arrow") === 0) event.preventDefault();
    });

    window.addEventListener("resize", () => {
        if (!life) return;
        life.w = field.clientWidth;
        life.h = field.clientHeight;
    });
}

setUpLife();
