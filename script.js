
function showTab(tabId, button) {

    document.querySelectorAll("main section").forEach(section => {
        section.hidden = true;
    });

    document.querySelectorAll("nav button").forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(tabId).hidden = false;

    button.classList.add("active");
}




const powers = [

    // COMMON - 30 POWERS

    ["Super Strength", "Possess extraordinary physical strength.", "Common"],
    ["Flight", "Move freely through the air.", "Common"],
    ["Elasticity", "Stretch your body beyond normal limits.", "Common"],
    ["Enhanced Hearing", "Hear sounds from incredible distances.", "Common"],
    ["Enhanced Vision", "See objects with extraordinary clarity.", "Common"],
    ["Night Vision", "See clearly in complete darkness.", "Common"],
    ["Enhanced Smell", "Identify and track individual scents.", "Common"],
    ["Wall Crawling", "Climb and cling to solid surfaces.", "Common"],
    ["Super Jumping", "Leap incredible heights and distances.", "Common"],
    ["Enhanced Reflexes", "React at extraordinary speeds.", "Common"],
    ["Super Stamina", "Perform physical activities for extended periods.", "Common"],
    ["Enhanced Durability", "Withstand powerful physical impacts.", "Common"],
    ["Water Breathing", "Breathe indefinitely underwater.", "Common"],
    ["Perfect Balance", "Maintain balance on virtually any surface.", "Common"],
    ["Bone Armor", "Create protective armor from your bones.", "Common"],
    ["Claw Manifestation", "Extend retractable claws from your hands.", "Common"],
    ["Quill Projection", "Launch sharp quills from your body.", "Common"],
    ["Adhesive Secretion", "Produce an extremely sticky substance.", "Common"],
    ["Acid Spit", "Spit a corrosive liquid.", "Common"],
    ["Sonic Scream", "Release powerful blasts of sound.", "Common"],
    ["Camouflage", "Blend into your surroundings.", "Common"],
    ["Light Generation", "Produce light from your body.", "Common"],
    ["Enhanced Memory", "Recall information with perfect accuracy.", "Common"],
    ["Voice Mimicry", "Perfectly imitate any voice you hear.", "Common"],
    ["Heat Resistance", "Withstand extremely high temperatures.", "Common"],
    ["Cold Resistance", "Survive extremely low temperatures.", "Common"],
    ["Poison Immunity", "Remain unaffected by toxins and poisons.", "Common"],
    ["Sleep Immunity", "Function normally without sleeping.", "Common"],
    ["Echolocation", "Navigate using reflected sound waves.", "Common"],
    ["Hair Manipulation", "Control the movement and length of your hair.", "Common"],

    // UNCOMMON - 25 POWERS

    ["Invisibility", "Become completely invisible.", "Uncommon"],
    ["Pyrokinesis", "Create and manipulate fire.", "Uncommon"],
    ["Cryokinesis", "Create and manipulate ice.", "Uncommon"],
    ["Hydrokinesis", "Control and manipulate water.", "Uncommon"],
    ["Aerokinesis", "Control currents of air.", "Uncommon"],
    ["Geokinesis", "Manipulate earth and stone.", "Uncommon"],
    ["Electrokinesis", "Generate and control electricity.", "Uncommon"],
    ["Plant Manipulation", "Control the growth and movement of plants.", "Uncommon"],
    ["Animal Communication", "Understand and communicate with animals.", "Uncommon"],
    ["Size Manipulation", "Increase or decrease your physical size.", "Uncommon"],
    ["Density Manipulation", "Alter the density of your body.", "Uncommon"],
    ["Smoke Manipulation", "Create and control clouds of smoke.", "Uncommon"],
    ["Glass Manipulation", "Shape and control existing glass.", "Uncommon"],
    ["Sand Manipulation", "Control individual grains and masses of sand.", "Uncommon"],
    ["Paper Manipulation", "Control paper as if it were alive.", "Uncommon"],
    ["Bubble Generation", "Create durable bubbles of varying sizes.", "Uncommon"],
    ["Ink Manipulation", "Control and reshape liquid ink.", "Uncommon"],
    ["Friction Manipulation", "Increase or decrease friction between surfaces.", "Uncommon"],
    ["Surface Walking", "Walk across liquids without sinking.", "Uncommon"],
    ["Energy Blasts", "Project concentrated blasts of energy.", "Uncommon"],
    ["Force Fields", "Create protective barriers of energy.", "Uncommon"],
    ["Sound Manipulation", "Control the volume and direction of sound.", "Uncommon"],
    ["Scent Manipulation", "Create, alter, and erase scents.", "Uncommon"],
    ["Pain Suppression", "Temporarily suppress physical pain.", "Uncommon"],
    ["Thread Manipulation", "Generate and control powerful threads.", "Uncommon"],

    // RARE - 20 POWERS

    ["Telepathy", "Read and communicate through minds.", "Rare"],
    ["Regeneration", "Rapidly heal from physical injuries.", "Rare"],
    ["Super Speed", "Move at extraordinary speeds.", "Rare"],
    ["Shapeshifting", "Change your physical appearance.", "Rare"],
    ["Intangibility", "Pass through solid objects.", "Rare"],
    ["Telekinesis", "Move objects using your mind.", "Rare"],
    ["Shadow Manipulation", "Shape shadows into physical constructs.", "Rare"],
    ["Light Manipulation", "Bend and redirect existing light.", "Rare"],
    ["Illusion Casting", "Create convincing sensory illusions.", "Rare"],
    ["Duplication", "Create temporary copies of yourself.", "Rare"],
    ["Dream Walking", "Enter and explore the dreams of others.", "Rare"],
    ["Healing Touch", "Heal the physical injuries of others.", "Rare"],
    ["Emotion Manipulation", "Influence the emotions of nearby people.", "Rare"],
    ["Momentum Theft", "Absorb motion from moving objects.", "Rare"],
    ["Kinetic Absorption", "Absorb physical impacts and release their energy.", "Rare"],
    ["Object Animation", "Temporarily bring ordinary objects to life.", "Rare"],
    ["Living Ink", "Bring your drawings to life temporarily.", "Rare"],
    ["Photograph Walking", "Enter locations depicted in photographs.", "Rare"],
    ["Portal Creation", "Create gateways between nearby locations.", "Rare"],
    ["Precognition", "Receive brief glimpses of possible futures.", "Rare"],

    // EPIC - 15 POWERS

    ["Teleportation", "Instantly travel between locations.", "Epic"],
    ["Technopathy", "Control electronic technology.", "Epic"],
    ["Weather Manipulation", "Control atmospheric conditions.", "Epic"],
    ["Magnetism", "Manipulate magnetic fields.", "Epic"],
    ["Pocket Dimension", "Access your own miniature dimension.", "Epic"],
    ["Matter Transmutation", "Transform materials into other substances.", "Epic"],
    ["Power Nullification", "Temporarily disable the abilities of others.", "Epic"],
    ["Memory Manipulation", "Alter, erase, or restore memories.", "Epic"],
    ["Astral Projection", "Separate your consciousness from your body.", "Epic"],
    ["Soul Vision", "Perceive souls and supernatural entities.", "Epic"],
    ["Probability Manipulation", "Influence the likelihood of possible events.", "Epic"],
    ["Adaptation", "Develop temporary abilities to survive threats.", "Epic"],
    ["Spatial Manipulation", "Distort the distance between physical objects.", "Epic"],
    ["Energy Constructs", "Create complex solid objects from energy.", "Epic"],
    ["Biological Manipulation", "Alter the biological properties of living organisms.", "Epic"],

    // LEGENDARY - 7 POWERS

    ["Gravity Manipulation", "Control gravitational forces.", "Legendary"],
    ["Immortality", "Never die from natural causes.", "Legendary"],
    ["Power Mimicry", "Copy the abilities of others.", "Legendary"],
    ["Resurrection", "Restore life to the recently deceased.", "Legendary"],
    ["Dimensional Travel", "Travel between alternate dimensions.", "Legendary"],
    ["Atomic Manipulation", "Rearrange matter at the atomic level.", "Legendary"],
    ["Power Bestowal", "Grant supernatural abilities to other people.", "Legendary"],

    // MYTHIC - 3 POWERS

    ["Time Manipulation", "Alter the flow of time.", "Mythic"],
    ["Reality Manipulation", "Alter the fabric of reality.", "Mythic"],
    ["Causality Manipulation", "Rewrite the relationship between cause and effect.", "Mythic"]

];

    
let powerRolling = false;


function rollPower() {
    if (powerRolling) return;

    powerRolling = true;

   const box = document.getElementById("power-roulette");

    if (box) {
        box.classList.remove(
            "legendary-jackpot",
            "mythic-jackpot"
        );
    }

    let spins = 0;

    document.getElementById("power-rarity").textContent = "";

    const interval = setInterval(() => {
        const power = rollWeightedPower();

        document.getElementById("power-name").textContent = power[0];
        document.getElementById("power-description").textContent = power[1];

        spins++;

        if (spins >= 20) {
	discoverPower(power[0]);
            clearInterval(interval);

            powerRolling = false;
		addStat("powers")

            const rarity = rarities.find(
                r => r.name === power[2]
            );

            if (rarity) {
                displayRarity("power-rarity", rarity);
                revealResult("power-name");

                if (typeof jackpotEffect === "function") {
                    jackpotEffect(rarity);
                }
            }
        }
    }, 80);
}




const curses = [
    ["AIDS", "You have advanced HIV infection."],
    ["Glass Bones", "Your bones fracture extremely easily."],
    ["Chronic Hiccups", "Your hiccups never permanently stop."],
    ["Walmart Exile", "You are banned from every Walmart on Earth."],
    ["The Snail", "An immortal snail is constantly pursuing you."],
    ["Permanent Wet Socks", "Your socks are always inexplicably wet."],
    ["Narcolepsy", "You experience sudden, uncontrollable sleep attacks."],
    ["Unfortunate Odor", "You permanently smell like boiled eggs."],
    ["No Reflection", "You cannot see yourself in mirrors."],
    ["Tax Collector", "You owe the government ten million dollars."],
    ["Lactose Intolerance", "Your digestive system cannot tolerate lactose."],
    ["The Audience", "Invisible people laugh whenever you fail."],
    ["Reverse Aging", "You physically grow younger every year."],
    ["Unwanted Narrator", "A mysterious voice narrates everything you do."],
    ["Bird Enemy", "Every pigeon on Earth despises you."],
    ["Phantom Itch", "You have an itch that cannot be scratched."],
    ["Amnesia", "You forget your entire past every birthday."],
    ["The Doppelganger", "An identical copy of you commits crimes."],
    ["Sun Allergy", "Exposure to sunlight causes painful skin reactions."],
    ["Unfortunate Haircut", "Your hair always grows into a bowl cut."],
    ["Colorless World", "You can only see in black and white."],
    ["The Debt", "You owe an ancient demon fifty dollars."],
    ["Human Magnet", "Metal objects randomly fly toward you."],
    ["No Dreams", "You will never experience another dream."],
    ["Permanent Tinnitus", "You constantly hear ringing in your ears."],
    ["The Goose", "An aggressive goose appears wherever you sleep."],
    ["Celebrity Curse", "Everyone recognizes you, but nobody remembers why."],
    ["Broken Compass", "You permanently lose your sense of direction."],
    ["Tuesday Curse", "Every Tuesday, something valuable disappears."],
    ["The Witness", "A mysterious stranger watches you from a distance."],
    ["Unlucky Hands", "Every tenth object you touch breaks."],
    ["Diabetes", "You have type 1 diabetes and require insulin."],
    ["Unwanted Soundtrack", "Circus music plays whenever you enter a room."],
    ["The Third Wheel", "A stranger appears during every romantic date."],
    ["Forgotten Name", "Nobody can remember your name."],
    ["Bad WiFi", "Internet connections become terrible around you."],
    ["The Replacement", "Your family believes you are an impostor."],
    ["One Shoe", "Your left shoe disappears every morning."],
    ["Unfortunate Voice", "Your voice sounds like a squeaky toy."],
    ["The Countdown", "You see a countdown above your head but do not know what it means."],
    ["Permanent Brain Freeze", "You constantly experience mild brain freeze."],
    ["The Birthday", "You physically age one year every month."],
    ["No Taste", "You permanently lose your sense of taste."],
    ["The Invitation", "Ghosts consider your home a public gathering place."],
    ["Unwanted Honesty", "You are physically incapable of lying."],
    ["The Clown", "A silent clown appears outside your window every night."],
    ["The Forgotten", "People forget you whenever you leave their sight."],
    ["Unfortunate Timing", "You sneeze during every serious conversation."],
    ["The Roommate", "An immortal stranger lives in your house rent-free."],
    ["The Trade", "Every time you gain money, someone else gains twice as much."]
];


let fateRolling = false;

function rollFate() {
    if (fateRolling) return;

    fateRolling = true;
    let spins = 0;

    const animation = setInterval(() => {
        const power = powers[Math.floor(Math.random() * powers.length)];
        const curse = curses[Math.floor(Math.random() * curses.length)];

        document.getElementById("blessing-name").textContent = power[0];
        document.getElementById("blessing-description").textContent = power[1];

        if (spins >= 20) {
            document.getElementById("curse-name").textContent = curse[0];
            document.getElementById("curse-description").textContent = curse[1];
        } else {
            document.getElementById("curse-name").textContent = "???";
            document.getElementById("curse-description").textContent = "Determining your fate...";
        }

        spins++;
	if (spins === 20) {
    revealResult("blessing-name");
}

if (spins === 40) {
    revealResult("curse-name");
}

        if (spins >= 20 && spins < 40) {
            document.getElementById("blessing-name").textContent =
                document.getElementById("blessing-name").dataset.finalPower;

            document.getElementById("blessing-description").textContent =
                document.getElementById("blessing-description").dataset.finalDescription;
        } else if (spins < 20) {
            document.getElementById("blessing-name").dataset.finalPower = power[0];
            document.getElementById("blessing-description").dataset.finalDescription = power[1];
        }

        if (spins >= 40) {
            document.getElementById("blessing-name").textContent =
                document.getElementById("blessing-name").dataset.finalPower;

            document.getElementById("blessing-description").textContent =
                document.getElementById("blessing-description").dataset.finalDescription;

            clearInterval(animation);
            fateRolling = false;
		addStat("fate")
        }
    }, 80);
}

/* HERO MATCH DATABASE */


/* COMIC MATCH CHARACTER DATABASE */

/* Trait order:
Compassion, Justice, Intelligence, Courage,
Independence, Humor, Ambition, Aggression,
Discipline, Ego, Loyalty, Morality
*/

const heroes = [

    // DC COMICS (35)

    ["Superman", "DC", [10,10,7,10,5,4,5,2,9,2,10,10]],
    ["Batman", "DC", [6,10,10,9,10,1,9,7,10,6,8,9]],
    ["Wonder Woman", "DC", [9,10,7,10,7,3,7,5,9,4,10,9]],
    ["Nightwing", "DC", [9,9,8,9,6,8,6,4,8,3,10,9]],
    ["The Flash (Barry Allen)", "DC", [9,8,9,8,4,8,6,2,7,3,9,9]],
    ["Green Lantern (Hal Jordan)", "DC", [7,8,6,10,8,6,8,6,6,8,8,8]],
    ["Aquaman", "DC", [7,9,6,9,8,3,8,7,8,7,9,8]],
    ["Supergirl", "DC", [8,8,6,9,8,5,6,6,6,4,9,8]],
    ["Green Arrow", "DC", [8,9,7,8,9,7,7,5,7,6,8,8]],
    ["Black Canary", "DC", [8,8,7,9,8,5,6,6,9,4,9,9]],
    ["Shazam", "DC", [9,7,4,8,5,10,4,3,4,3,9,9]],
    ["Martian Manhunter", "DC", [10,9,10,7,4,2,4,1,10,1,10,10]],
    ["Red Hood", "DC", [4,6,7,9,10,5,6,10,7,6,7,4]],
    ["Booster Gold", "DC", [6,5,5,7,7,10,9,3,4,10,7,7]],
    ["Zatanna", "DC", [8,7,9,7,7,6,7,3,8,5,8,9]],
    ["John Constantine", "DC", [5,5,10,8,10,8,5,4,5,7,5,4]],
    ["Swamp Thing", "DC", [8,7,8,8,9,1,3,5,9,1,8,8]],
    ["Doctor Fate", "DC", [6,9,10,9,7,1,7,3,10,5,8,9]],
    ["Raven", "DC", [8,7,8,8,9,2,4,3,10,2,9,8]],
    ["Starfire", "DC", [10,8,5,9,6,7,4,5,6,2,10,9]],
    ["Cyborg", "DC", [8,8,10,8,6,6,7,4,8,3,9,9]],
    ["Beast Boy", "DC", [9,7,5,7,4,10,4,3,3,4,10,9]],
    ["The Joker", "DC", [0,0,9,8,10,10,8,10,3,10,0,0]],
    ["Lex Luthor", "DC", [2,3,10,7,10,3,10,7,9,10,3,1]],
    ["Deathstroke", "DC", [2,3,9,10,10,2,8,9,10,8,5,2]],
    ["Harley Quinn", "DC", [5,3,8,8,9,10,5,9,2,6,7,4]],
    ["Poison Ivy", "DC", [5,4,9,8,9,3,8,7,7,7,6,3]],
    ["Catwoman", "DC", [6,5,8,8,10,7,6,4,8,7,6,5]],
    ["Darkseid", "DC", [0,1,10,10,10,0,10,10,10,10,1,0]],
    ["Black Adam", "DC", [4,6,7,10,10,1,9,10,8,10,8,3]],
    ["Bane", "DC", [2,2,9,10,10,2,9,10,10,9,4,2]],
    ["Riddler", "DC", [2,2,10,5,9,6,9,4,7,10,2,2]],
    ["Peacemaker", "DC", [4,8,5,9,8,6,7,10,6,8,7,3]],
    ["Lobo", "DC", [1,1,5,10,10,9,4,10,3,10,2,1]],
    ["Lois Lane", "DC", [8,9,9,10,10,7,9,4,8,6,9,9]],

    // MARVEL COMICS (35)

    ["Spider-Man", "Marvel", [10,9,9,9,6,10,6,3,7,2,10,10]],
    ["Captain America", "Marvel", [9,10,7,10,4,3,6,4,10,2,10,10]],
    ["Iron Man", "Marvel", [6,7,10,8,9,9,10,5,7,10,8,7]],
    ["Thor", "Marvel", [8,8,5,10,7,7,7,8,6,8,10,8]],
    ["Hulk", "Marvel", [6,5,9,8,9,2,4,10,2,4,7,6]],
    ["Daredevil", "Marvel", [8,10,8,9,9,3,7,7,9,4,9,9]],
    ["Wolverine", "Marvel", [6,6,5,10,10,3,3,10,6,5,9,5]],
    ["Deadpool", "Marvel", [4,3,5,9,10,10,4,10,1,8,6,3]],
    ["Black Widow", "Marvel", [6,7,9,9,9,3,6,7,10,4,8,7]],
    ["Hawkeye", "Marvel", [8,8,6,9,7,8,5,5,8,5,10,8]],
    ["Doctor Strange", "Marvel", [6,8,10,8,9,4,9,3,9,8,7,8]],
    ["Moon Knight", "Marvel", [5,8,6,10,10,2,5,10,6,4,8,5]],
    ["Black Panther", "Marvel", [8,10,10,9,7,2,9,5,10,6,10,9]],
    ["Mister Fantastic", "Marvel", [7,8,10,8,8,2,10,2,9,7,9,8]],
    ["Invisible Woman", "Marvel", [10,9,8,9,7,4,6,4,9,2,10,10]],
    ["Human Torch", "Marvel", [7,7,5,9,7,10,7,6,3,9,9,8]],
    ["The Thing", "Marvel", [9,8,6,10,6,8,4,7,7,3,10,9]],
    ["Cyclops", "Marvel", [7,9,8,9,7,2,9,5,10,6,10,8]],
    ["Jean Grey", "Marvel", [10,9,9,9,6,4,6,3,8,3,10,9]],
    ["Storm", "Marvel", [9,9,8,10,8,3,7,4,10,5,10,10]],
    ["Gambit", "Marvel", [6,6,7,9,9,9,6,5,6,7,8,6]],
    ["Rogue", "Marvel", [8,8,6,9,8,6,5,6,7,4,9,8]],
    ["Nightcrawler", "Marvel", [10,9,7,9,5,8,4,2,8,1,10,10]],
    ["Magneto", "Marvel", [4,7,10,10,10,2,10,8,9,9,8,3]],
    ["Doctor Doom", "Marvel", [2,4,10,10,10,1,10,8,10,10,5,2]],
    ["Loki", "Marvel", [3,3,10,7,10,9,10,5,6,10,4,3]],
    ["Thanos", "Marvel", [1,3,10,10,10,1,10,10,10,10,2,0]],
    ["Venom", "Marvel", [6,6,6,9,9,6,4,10,4,5,8,5]],
    ["Carnage", "Marvel", [0,0,5,9,10,7,5,10,1,8,0,0]],
    ["Kingpin", "Marvel", [2,2,9,8,10,1,10,9,10,10,5,1]],
    ["Green Goblin", "Marvel", [1,1,10,8,10,6,10,10,5,10,2,0]],
    ["The Punisher", "Marvel", [3,8,7,10,10,1,6,10,10,4,6,2]],
    ["Silver Surfer", "Marvel", [10,9,9,9,9,1,3,2,10,1,8,10]],
    ["Squirrel Girl", "Marvel", [10,8,7,9,5,10,4,1,6,1,10,10]],
    ["J. Jonah Jameson", "Marvel", [5,7,7,7,9,5,8,8,6,9,6,7]],

    // IMAGE COMICS (20)

    ["Invincible", "Image", [9,8,5,10,6,6,6,5,6,3,10,9]],
    ["Spawn", "Image", [5,6,6,9,10,1,5,9,7,4,7,4]],
    ["Omni-Man", "Image", [3,3,8,10,10,2,9,10,10,9,7,3]],
    ["Atom Eve", "Image", [10,9,9,9,8,5,7,3,8,2,10,10]],
    ["Allen the Alien", "Image", [9,8,6,10,6,9,6,5,7,3,10,9]],
    ["Robot", "Image", [4,5,10,8,10,1,10,5,10,9,4,3]],
    ["Rex Splode", "Image", [5,6,5,9,8,9,6,8,3,9,7,6]],
    ["Monster Girl", "Image", [7,7,7,9,8,4,5,7,7,4,8,8]],
    ["Battle Beast", "Image", [2,3,6,10,10,1,8,10,10,8,3,3]],
    ["Thragg", "Image", [0,2,9,10,10,0,10,10,10,10,5,0]],
    ["The Immortal", "Image", [6,8,7,10,9,2,8,8,8,8,8,7]],
    ["Cecil Stedman", "Image", [5,7,10,9,10,3,9,4,10,6,8,4]],
    ["Radiant Black (Nathan)", "Image", [8,7,6,7,6,7,7,3,5,3,9,8]],
    ["Radiant Black (Marshall)", "Image", [7,7,6,9,8,8,7,5,5,6,9,8]],
    ["Savage Dragon", "Image", [7,9,6,10,8,6,5,8,7,5,8,8]],
    ["Witchblade (Sara Pezzini)", "Image", [8,9,8,9,9,3,7,6,8,4,8,8]],
    ["The Darkness (Jackie Estacado)", "Image", [3,3,7,9,10,5,8,10,6,8,6,2]],
    ["ShadowHawk", "Image", [6,9,7,9,9,2,6,9,8,4,7,5]],
    ["Rick Grimes", "Image", [8,8,7,10,8,2,7,8,8,5,10,6]],
    ["Negan", "Image", [3,3,8,9,10,10,9,10,6,10,6,2]],

    // DARK HORSE COMICS (5)

    ["Hellboy", "Dark Horse", [8,8,6,10,9,8,3,7,7,2,9,9]],
    ["Abe Sapien", "Dark Horse", [9,8,9,8,7,2,5,2,9,1,10,9]],
    ["Liz Sherman", "Dark Horse", [7,7,6,8,8,2,4,5,7,2,9,8]],
    ["The Mask", "Dark Horse", [1,1,5,9,10,10,5,10,0,10,1,0]],
    ["Black Hammer", "Dark Horse", [9,9,6,10,5,3,5,4,8,2,10,9]],

    // OTHER COMICS (5)

    ["The Tick", "New England Comics", [9,10,3,10,5,10,3,4,5,4,10,10]],
    ["Homelander", "Dynamite / WildStorm", [0,1,5,7,10,3,10,10,3,10,1,0]],
    ["Billy Butcher", "Dynamite / WildStorm", [3,5,8,10,10,8,9,10,7,8,7,2]],
    ["Leonardo", "Mirage / IDW", [9,9,7,9,6,3,7,4,10,4,10,9]],
    ["Raphael", "Mirage / IDW", [7,7,5,10,9,6,5,10,4,7,10,7]]

];



/* HERO MATCH QUESTIONS */


const questions = [
    {
        text: "You are offered your dream job, but it means leaving everyone you know behind. What do you do?",
        answers: [
            ["Take the opportunity immediately.", [4,5,7,9,10,4,10,3,7,8,3,6]],
            ["Stay close to the people I love.", [10,7,5,5,3,4,4,2,7,2,10,9]],
            ["Find a compromise that works for everyone.", [9,8,10,7,6,4,7,2,9,3,9,9]],
            ["Take the risk and see where life goes.", [5,5,5,9,9,8,7,3,3,5,5,7]]
        ]
    },
    {
        text: "Someone takes credit for your hard work. How do you respond?",
        answers: [
            ["Confront them immediately.", [4,9,5,9,9,3,8,10,4,8,5,6]],
            ["Gather evidence and expose the truth.", [5,10,10,8,9,2,8,4,10,5,6,9]],
            ["Laugh it off and move forward.", [7,4,5,6,8,10,4,1,6,2,5,8]],
            ["Work harder and prove I am better.", [4,5,8,8,10,3,10,5,10,10,4,6]]
        ]
    },
    {
        text: "Your closest friend makes a terrible decision. What matters most?",
        answers: [
            ["Standing beside them regardless.", [9,4,5,8,4,4,4,3,5,2,10,5]],
            ["Holding them accountable.", [7,10,8,9,8,2,5,5,9,4,8,10]],
            ["Helping them understand their mistake.", [10,8,9,7,5,5,5,1,9,2,10,10]],
            ["Letting them deal with the consequences.", [2,6,7,6,10,3,7,3,7,7,2,6]]
        ]
    },
    {
        text: "You suddenly become famous. What do you enjoy most?",
        answers: [
            ["The attention and recognition.", [4,4,5,7,7,8,9,3,4,10,5,6]],
            ["The opportunity to help people.", [10,9,6,8,5,4,7,1,8,2,9,10]],
            ["The influence and opportunities.", [4,5,10,8,9,3,10,4,9,8,5,5]],
            ["Nothing. I prefer my privacy.", [6,6,7,5,10,3,3,2,8,1,6,8]]
        ]
    },
    {
        text: "You are leading a team that is falling apart. What is your first move?",
        answers: [
            ["Establish clear rules and expectations.", [5,8,9,8,8,2,9,5,10,7,8,8]],
            ["Listen to everyone's concerns.", [10,8,8,6,4,4,5,1,8,1,10,10]],
            ["Make a joke to break the tension.", [8,5,5,7,5,10,4,2,3,4,9,8]],
            ["Take control and make the decisions myself.", [3,5,8,9,10,2,10,8,8,10,4,5]]
        ]
    },
    {
        text: "What would your ideal weekend look like?",
        answers: [
            ["Spending time with friends and family.", [10,6,5,4,3,8,3,1,5,2,10,9]],
            ["Working on a personal project.", [5,5,9,5,10,3,10,2,10,5,5,8]],
            ["Going somewhere new without a plan.", [5,4,5,10,9,9,5,3,1,5,5,7]],
            ["Enjoying complete peace and solitude.", [5,5,7,4,10,2,3,1,8,1,4,8]]
        ]
    },
    {
        text: "Someone challenges your opinion in public. What do you do?",
        answers: [
            ["Hear them out and consider their point.", [8,8,9,6,6,3,5,1,10,1,6,9]],
            ["Debate until I prove my point.", [4,6,10,8,9,3,9,6,8,10,5,6]],
            ["Turn it into a joke.", [6,4,6,7,8,10,4,2,3,5,5,7]],
            ["Stand my ground without apologizing.", [3,5,5,9,10,2,8,9,5,9,5,5]]
        ]
    },
    {
        text: "What is your greatest personal weakness?",
        answers: [
            ["I care too much about other people.", [10,8,5,6,3,4,4,1,5,1,10,9]],
            ["I struggle to admit when I am wrong.", [4,5,7,8,9,3,8,6,5,10,5,6]],
            ["I act before thinking.", [5,5,3,10,8,7,5,9,1,6,6,6]],
            ["I have difficulty trusting others.", [4,6,8,7,10,2,6,3,9,4,2,7]]
        ]
    },
    {
        text: "You discover a wallet full of money. What do you do?",
        answers: [
            ["Find its owner immediately.", [10,10,7,6,5,3,3,1,9,1,7,10]],
            ["Hand it over to someone responsible.", [8,9,6,4,3,3,3,1,8,1,6,10]],
            ["Consider keeping it if nobody claims it.", [4,4,6,5,8,4,7,2,5,5,4,4]],
            ["Leave it where it is.", [3,4,5,3,8,2,3,1,4,2,3,6]]
        ]
    },
    {
        text: "What matters most when choosing a career?",
        answers: [
            ["Making a difference.", [10,9,6,8,5,3,7,2,8,2,8,10]],
            ["Becoming successful and respected.", [4,5,8,7,9,3,10,4,9,10,5,6]],
            ["Having freedom and independence.", [5,5,6,8,10,7,6,2,5,5,4,7]],
            ["Providing for the people I love.", [9,7,6,7,5,3,8,2,9,2,10,9]]
        ]
    },
    {
        text: "Your plans completely fall apart. How do you react?",
        answers: [
            ["Immediately create a new plan.", [5,6,10,8,9,2,9,2,10,5,6,8]],
            ["Get frustrated and push through.", [4,5,5,9,9,2,8,10,5,7,5,6]],
            ["Laugh at how ridiculous everything is.", [6,4,5,7,8,10,4,2,3,4,6,7]],
            ["Ask someone I trust for help.", [8,6,6,5,3,4,5,1,6,1,10,9]]
        ]
    },
    {
        text: "Which compliment would mean the most to you?",
        answers: [
            ["You are someone people can depend on.", [9,8,6,7,5,3,5,2,9,1,10,10]],
            ["You are brilliant.", [4,5,10,6,8,3,9,2,8,8,4,7]],
            ["You are absolutely fearless.", [5,6,5,10,9,4,8,7,6,8,5,7]],
            ["You make life more fun.", [8,5,5,6,6,10,4,1,3,3,8,8]]
        ]
    },
    {
        text: "How do you approach rules?",
        answers: [
            ["Rules exist for a reason.", [6,10,7,5,3,2,5,1,10,2,8,9]],
            ["Question rules that seem unfair.", [8,9,9,8,9,4,6,4,7,4,7,9]],
            ["Follow them when they benefit me.", [3,3,8,6,10,4,9,3,6,8,3,3]],
            ["I prefer making my own rules.", [4,4,6,9,10,7,8,7,3,9,4,4]]
        ]
    },
    {
        text: "You lose a competition you trained months for. What happens next?",
        answers: [
            ["Train twice as hard.", [4,6,7,9,9,2,10,6,10,7,5,8]],
            ["Congratulate the winner sincerely.", [10,9,6,6,5,4,5,1,9,1,7,10]],
            ["Demand a rematch.", [3,5,5,10,9,4,10,10,5,10,4,5]],
            ["Move on and find something else to enjoy.", [6,5,5,6,9,9,3,1,4,2,6,8]]
        ]
    },
    {
        text: "What role do you naturally take in a group?",
        answers: [
            ["The leader.", [6,7,8,9,8,4,10,5,8,8,8,8]],
            ["The strategist.", [5,7,10,6,9,2,8,2,10,5,7,8]],
            ["The comedian.", [7,5,5,7,6,10,4,2,3,5,8,7]],
            ["The quiet supporter.", [10,7,6,6,4,2,3,1,8,1,10,10]]
        ]
    },
    {
        text: "Someone who wronged you asks for forgiveness. What do you do?",
        answers: [
            ["Forgive them and give them another chance.", [10,7,5,7,5,4,3,1,8,1,8,10]],
            ["Forgive them but keep my distance.", [7,7,8,6,10,2,5,2,9,3,4,9]],
            ["Make them earn my forgiveness.", [5,9,7,8,9,2,7,6,8,7,5,7]],
            ["Refuse. Some things cannot be forgiven.", [2,6,5,7,10,1,6,9,6,9,2,4]]
        ]
    },
    {
        text: "You have an important deadline tomorrow. How do you spend tonight?",
        answers: [
            ["Finish everything ahead of schedule.", [5,6,8,5,9,2,9,1,10,4,6,8]],
            ["Work through the night if necessary.", [5,6,7,8,9,2,10,3,8,6,6,7]],
            ["Procrastinate until inspiration hits.", [5,4,6,5,8,9,5,2,1,5,5,6]],
            ["Get some rest and handle it tomorrow.", [6,5,7,5,7,4,5,1,6,2,6,8]]
        ]
    },
    {
        text: "What would you do with unlimited wealth?",
        answers: [
            ["Help people who need it.", [10,10,7,7,5,3,6,1,8,1,9,10]],
            ["Build something that changes the world.", [6,7,10,9,9,3,10,3,10,8,6,8]],
            ["Live comfortably without answering to anyone.", [4,4,6,6,10,6,5,1,4,7,4,6]],
            ["Make sure my loved ones never struggle.", [10,7,6,7,6,4,7,2,8,2,10,9]]
        ]
    },
    {
        text: "How do you handle anger?",
        answers: [
            ["Keep it under control.", [6,7,8,6,8,2,6,2,10,3,6,9]],
            ["Express it immediately.", [4,5,4,8,9,3,6,10,2,7,5,5]],
            ["Use humor to deal with it.", [7,5,6,6,7,10,4,2,5,3,7,8]],
            ["Distance myself until I feel better.", [6,6,7,5,10,2,4,1,9,2,5,8]]
        ]
    },
    {
        text: "A stranger is being treated unfairly. What do you do?",
        answers: [
            ["Step in immediately.", [10,10,5,10,8,2,5,7,6,3,7,10]],
            ["Find a safe and effective way to help.", [9,10,10,7,7,2,5,2,10,1,7,10]],
            ["Comfort them afterward.", [10,7,6,5,4,4,3,1,7,1,8,9]],
            ["Avoid getting involved.", [2,3,5,2,9,2,4,1,5,3,3,5]]
        ]
    },
    {
        text: "What kind of legacy would you want to leave?",
        answers: [
            ["Someone who made the world better.", [10,10,7,9,5,3,8,2,9,2,9,10]],
            ["Someone whose achievements were unmatched.", [4,5,10,9,10,2,10,4,10,10,4,6]],
            ["Someone who lived without regrets.", [6,5,5,9,10,9,6,3,4,5,5,7]],
            ["Someone who never abandoned their loved ones.", [10,7,5,8,4,3,4,2,8,1,10,9]]
        ]
    },
    {
        text: "You discover a secret that could damage someone's reputation. What do you do?",
        answers: [
            ["Keep it private.", [8,6,7,5,7,2,4,1,9,2,10,9]],
            ["Reveal it if people deserve the truth.", [6,10,8,9,9,2,6,4,8,4,5,9]],
            ["Keep it as leverage.", [2,2,9,6,10,3,10,5,8,9,2,1]],
            ["Speak privately with the person involved.", [10,8,8,7,6,3,4,1,9,1,9,10]]
        ]
    },
    {
        text: "What scares you the most?",
        answers: [
            ["Losing the people I love.", [10,7,5,6,3,3,4,2,6,1,10,9]],
            ["Being powerless or insignificant.", [3,4,7,6,10,2,10,6,7,10,3,5]],
            ["Losing my freedom.", [5,5,6,7,10,5,7,5,5,6,4,7]],
            ["Becoming someone I cannot respect.", [8,10,8,7,7,2,6,2,10,2,7,10]]
        ]
    },
    {
        text: "How do you make difficult decisions?",
        answers: [
            ["Follow my heart.", [10,7,4,8,6,4,5,4,4,2,9,9]],
            ["Analyze every possible outcome.", [5,7,10,6,9,2,8,1,10,5,6,8]],
            ["Trust my instincts.", [5,5,5,10,10,5,7,7,4,7,5,6]],
            ["Consider how everyone will be affected.", [10,9,8,6,4,3,5,1,9,1,10,10]]
        ]
    },
    {
        text: "At the end of the day, what do you value most?",
        answers: [
            ["Love and meaningful relationships.", [10,7,5,6,3,5,4,1,6,1,10,10]],
            ["Power over my own destiny.", [4,4,8,9,10,3,10,6,8,9,4,5]],
            ["Truth and justice.", [8,10,9,10,8,2,7,4,10,3,8,10]],
            ["Freedom and enjoying life.", [6,5,5,8,10,10,5,2,3,4,6,7]]
        ]
    }
];



/* HERO MATCH ENGINE */

let currentQuestion = 0;
let playerTraits = Array(12).fill(0);

function startQuiz() {
    currentQuestion = 0;
    playerTraits = Array(12).fill(0);

    document.getElementById("quiz-start").hidden = true;
    document.getElementById("quiz-results").hidden = true;
    document.getElementById("quiz-area").hidden = false;

    displayQuestion();
}

function displayQuestion() {
    const question = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    document.getElementById("question-text").textContent =
        question.text;

    document.getElementById("quiz-progress").style.width =
        ((currentQuestion + 1) / questions.length * 100) + "%";

    const options = document.getElementById("answer-options");

    options.innerHTML = "";

    question.answers.forEach(answer => {
        const button = document.createElement("button");

        button.className = "answer-button";
        button.textContent = answer[0];

        button.onclick = function() {
            selectAnswer(answer[1]);
        };

        options.appendChild(button);
    });
}

function selectAnswer(traits) {
    for (let i = 0; i < 6; i++) {
        playerTraits[i] += traits[i];
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        calculateResults();
    }
}

function calculateResults() {
	addStat("quizzes")
    const averages = playerTraits.map(
        trait => trait / questions.length
    );

    const matches = heroes.map(hero => {
        let difference = 0;

        for (let i = 0; i < hero[2].length; i++) {
            difference += Math.abs(averages[i] - hero[2][i]);
        }

        const percentage = 100 - (difference / (hero[2].length * 10) * 100);

        return {
            name: hero[0],
            publisher: hero[1],
            match: percentage
        };
    });

    matches.sort((a, b) => b.match - a.match);

    document.getElementById("quiz-area").hidden = true;
    document.getElementById("quiz-results").hidden = false;

    const results = document.getElementById("hero-results");

    results.innerHTML = "";

  
   matches.slice(0, 3).forEach((hero, index) => {
    const percentage = Math.round(hero.match);
    const image = getCharacterImage(hero.name);

    results.innerHTML += `
        <div class="hero-result ${index === 0 ? "best-match" : ""}">

            <h4>${index === 0 ? "YOUR BEST MATCH" : "#" + (index + 1)}</h4>

            <img
                class="character-portrait"
                src="${image}.jpg"
                data-base="${image}"
                data-attempt="0"
                alt="${hero.name}"
                onerror="loadNextImage(this)"
            >

            <div class="portrait-placeholder" hidden>
                PORTRAIT COMING SOON
            </div>

            <h3>${hero.name}</h3>
            <p>${hero.publisher} Comics</p>

            <div class="match-percent">
                ${percentage}% Match
            </div>

            <div class="compatibility-bar">
                <div class="compatibility-fill"
                    style="width: ${percentage}%">
                </div>
            </div>

        </div>
    `;
});

}


function revealResult(id) {
    const element = document.getElementById(id);

    if (!element) return;

    const box = element.closest(".result-box");

    if (!box) return;

    box.classList.remove("reveal");
    void box.offsetWidth;
    box.classList.add("reveal");
}
const rarities = [
    { name: "Common", chance: 40, color: "#9ca3af" },
    { name: "Uncommon", chance: 30, color: "#22c55e" },
    { name: "Rare", chance: 17, color: "#3b82f6" },
    { name: "Epic", chance: 9, color: "#a855f7" },
    { name: "Legendary", chance: 3, color: "#f59e0b" },
    { name: "Mythic", chance: 1, color: "#ef4444" }
];

function rollRarity() {
    let random = Math.random() * 100;

    for (let rarity of rarities) {
        random -= rarity.chance;

        if (random < 0) {
            return rarity;
        }
    }

    return rarities[0];
}
function displayRarity(id, rarity) {
    const label = document.getElementById(id);

    label.textContent = rarity.name;
    label.className = "rarity-label rarity-" +
        rarity.name.toLowerCase();
}
function rollWeightedPower() {
    const rarity = rollRarity();

    const availablePowers = powers.filter(
        power => power[2] === rarity.name
    );

    const pool = availablePowers.length > 0
        ? availablePowers
        : powers;

    return pool[Math.floor(Math.random() * pool.length)];
}



function jackpotEffect(rarity) {
    const box = document.getElementById("power-roulette");

    if (!box) return;

    box.classList.remove(
        "legendary-jackpot",
        "mythic-jackpot"
    );

    void box.offsetWidth;

    const name = rarity.name.toLowerCase();

    if (name === "legendary") {
        box.classList.add("legendary-jackpot");
    } else if (name === "mythic") {
        box.classList.add("mythic-jackpot");
	addStat("mythics")
    }
}


curses.push(
    ["Goose Vendetta", "Every time you use your power, an angry goose appears."],
    ["Unskippable Advertisement", "You must deliver a thirty-second advertisement before using your power."],
    ["Wet Socks", "Your socks are permanently damp."],
    ["Manual Blinking", "You must consciously remember to blink."],
    ["Villainous Narrator", "An invisible narrator constantly insults your decisions."],
    ["Microwave Head", "Your head makes a microwave noise whenever you concentrate."],
    ["Dramatic Entrance", "Every door you enter produces an unnecessarily loud explosion of confetti."],
    ["Reverse Weekend", "Your powers only work on Mondays."],
    ["Unfortunate Autograph", "Every person you rescue demands an autograph before leaving."],
    ["Chicken Mode", "You transform into a chicken for five seconds after using your power."],
    ["Mandatory Backflip", "You must perform a backflip before activating your ability."],
    ["Public Thoughts", "Your thoughts appear above your head in speech bubbles."],
    ["Clown Shoes", "Every pair of shoes you wear transforms into clown shoes."],
    ["Suspicious Pigeons", "Three pigeons constantly follow and observe you."],
    ["Bad Connection", "You occasionally freeze in place like a lagging video game character."],
    ["Wrong Sound Effects", "Everything you do produces inappropriate cartoon sound effects."],
    ["Grandma's Permission", "You must receive permission from a random grandmother before using your power."],
    ["Permanent Spoilers", "You instinctively know the ending of every movie you watch."],
    ["Banana Fingers", "Your fingers temporarily become bananas whenever you get nervous."],
    ["Unwanted Merchandise", "Every use of your power creates a cheap action figure of yourself."],
    ["Invisible Chair", "Whenever you attempt to sit down, your chair disappears for one second."],
    ["Extreme Honesty", "You cannot lie while your powers are active."],
    ["Awkward Applause", "Invisible people applaud whenever you embarrass yourself."],
    ["Random Telemarketer", "Your phone rings every time you enter combat."],
    ["Sentient Costume", "Your clothing constantly criticizes your fashion choices."],
    ["Reverse Gravity Hair", "Your hair permanently points toward the sky."],
    ["The Wrong Name", "Nobody can pronounce your superhero name correctly."],
    ["Permanent Loading Screen", "Your vision displays a loading symbol before your power activates."],
    ["Pocket Spaghetti", "Every pocket you have contains warm spaghetti."],
    ["Evil Twin Tuesday", "An obnoxious duplicate of yourself appears every Tuesday."],
    ["Uncontrollable Jazz", "Jazz music plays whenever you attempt to be intimidating."],
    ["Dramatic Fainting", "You faint for three seconds whenever someone compliments you."],
    ["Furniture Nemesis", "Random pieces of furniture actively dislike you."],
    ["Mandatory Rhyme", "You must speak in rhyme while using your power."],
    ["The Squeak", "Every step you take sounds like a rubber duck."],
    ["Unexpected Birthday", "Strangers randomly assume it is your birthday."],
    ["Emotional Weather", "A tiny raincloud appears above you whenever you feel sad."],
    ["Infinite Receipt", "Every purchase produces a receipt ten feet long."],
    ["Delayed Reaction", "Your laughter occurs exactly ten seconds after hearing a joke."],
    ["Unfortunate Catchphrase", "You shout 'MOMMY, WATCH THIS!' whenever you activate your power."],
    ["Living Shadow", "Your shadow performs embarrassing dances behind you."],
    ["Accidental Celebrity", "Random strangers mistake you for a famous person you look nothing like."],
    ["Mandatory Tutorial", "An invisible voice explains your ability every time you use it."],
    ["Power Tax", "A random dollar disappears from your wallet whenever you activate your power."],
    ["Unwanted Sidekick", "An enthusiastic talking squirrel follows you everywhere."],
    ["The Floor Is Lego", "A Lego brick appears beneath your bare foot once every day."],
    ["Dramatic Subtitles", "Everything you say appears in enormous floating subtitles."],
    ["Wrong Direction", "You permanently confuse left and right."],
    ["The Council of Ducks", "Five judgmental ducks appear whenever you make an important decision."],
    ["Final Boss Music", "Intense boss music plays whenever you enter a public restroom."]
);

function getCharacterImage(name) {
    return "images/" + name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

function loadNextImage(img) {
    const formats = ["jpg", "jpeg", "png", "webp", "avif"];
    const next = Number(img.dataset.attempt) + 1;

    if (next < formats.length) {
        img.dataset.attempt = next;
        img.src = img.dataset.base + "." + formats[next];
    } else {
        img.hidden = true;
        img.nextElementSibling.hidden = false;
    }
}
function openProfile() {
updateRank();
    document.querySelector("dialog").showModal();
}

function closeProfile() {
    document.querySelector("dialog").close();
}

function saveUsername() {
    const input = document.getElementById("username-input");
    const username = input.value.trim();

    if (username === "") {
        return;
    }

    localStorage.setItem("heroUsername", username);

    document.getElementById("profile-name").textContent = username;
}

function loadUsername() {
    const username = localStorage.getItem("heroUsername") || "Player";

    document.getElementById("profile-name").textContent = username;
}

document.addEventListener("DOMContentLoaded", loadUsername);

const playerStats = JSON.parse(
    localStorage.getItem("heroStats") || "{}"
);

function updateStats() {
    document.getElementById("stat-powers").textContent =
        playerStats.powers || 0;

    document.getElementById("stat-fate").textContent =
        playerStats.fate || 0;

    document.getElementById("stat-quizzes").textContent =
        playerStats.quizzes || 0;

    document.getElementById("stat-mythics").textContent =
        playerStats.mythics || 0;
}

function addStat(stat) {
    playerStats[stat] = (playerStats[stat] || 0) + 1;

    localStorage.setItem(
        "heroStats",
        JSON.stringify(playerStats)
    );

    updateStats();
}

document.addEventListener("DOMContentLoaded", updateStats);

function openAchievements() {
    renderAchievements();
    document.getElementById("profile-window").close();
    document.getElementById("achievements-window").showModal();
}

function closeAchievements() {
    document.getElementById("achievements-window").close();
    document.getElementById("profile-window").showModal();
}
const achievements = [
    ["⚡", "Origin Story", "Spin your first power", "powers", 1],
    ["🎲", "Risk Taker", "Complete your first Fate Spin", "fate", 1],
    ["🦸", "Secret Identity", "Complete Comic Match", "quizzes", 1],
    ["🔥", "Power Hungry", "Complete 25 Power Spins", "powers", 25],
    ["💀", "Fate's Favorite", "Complete 25 Fate Spins", "fate", 25],
    ["👑", "One in a Hundred", "Roll a Mythic power", "mythics", 1],
    ["🧬", "The Awakening", "Complete 10 Power Spins", "powers", 10],
    ["💪", "Beyond Human", "Complete 50 Power Spins", "powers", 50],
    ["🌎", "World Breaker", "Complete 100 Power Spins", "powers", 100],
    ["🌌", "Cosmic Entity", "Complete 250 Power Spins", "powers", 250],
    ["♾️", "Unlimited Power", "Complete 500 Power Spins", "powers", 500],
    ["🍀", "Feeling Lucky", "Complete 10 Fate Spins", "fate", 10],
    ["😈", "Cursed Soul", "Complete 50 Fate Spins", "fate", 50],
    ["🎰", "Gambling With Destiny", "Complete 100 Fate Spins", "fate", 100],
    ["☠️", "Death Defier", "Complete 250 Fate Spins", "fate", 250],
    ["🎭", "Identity Crisis", "Complete 5 Comic Matches", "quizzes", 5],
    ["📚", "Comic Enthusiast", "Complete 10 Comic Matches", "quizzes", 10],
    ["🧠", "Multiversal Mind", "Complete 25 Comic Matches", "quizzes", 25],
    ["💎", "Lightning Strikes Twice", "Roll 2 Mythic powers", "mythics", 2],
    ["🔱", "God Among Men", "Roll 5 Mythic powers", "mythics", 5],
    ["🐐", "Certified Cool Guy", "Be unnecessarily cool.", "creator", 1]
];
function renderAchievements() {
    const list = document.getElementById("achievement-list");
    let unlocked = 0;

    list.innerHTML = "";

    achievements.forEach(a => {
      const earned = a[3] === "creator"
    ? document.getElementById("profile-name").textContent.trim() === "Erkkyy"
    : (playerStats[a[3]] || 0) >= a[4];

        if (earned) unlocked++;

        list.innerHTML += `
            <div class="achievement-card ${earned ? "unlocked" : "locked"}">
                <h3>${a[0]} ${a[1]}</h3>
                <p>${a[2]}</p>
                <small>${earned ? "UNLOCKED" : "LOCKED"}</small>
            </div>
        `;
    });

    document.getElementById("achievement-progress").textContent =
        unlocked + " / " + achievements.length + " Unlocked";
}

function openCollection() {
renderCollection();
    document.getElementById("profile-window").close();
    document.getElementById("collection-window").showModal();
}

function closeCollection() {
    document.getElementById("collection-window").close();
    document.getElementById("profile-window").showModal();
}

function updateRank() {
    const name = document.getElementById("profile-name");
    const rank = document.getElementById("profile-rank");

    if (name.textContent.trim() === "Erkkyy") {
        rank.textContent = "🐐 GOAT";
        rank.style.color = "#fbbf24";
        rank.style.fontWeight = "bold";
    } else {
        rank.textContent = "Rookie";
        rank.style.color = "";
        rank.style.fontWeight = "";
    }
}

let discoveredPowers = JSON.parse(
    localStorage.getItem("heroCollection") || "[]"
);

function discoverPower(name) {
    if (!discoveredPowers.includes(name)) {
        discoveredPowers.push(name);

        localStorage.setItem(
            "heroCollection",
            JSON.stringify(discoveredPowers)
        );
    }
}

function renderCollection() {
    const list = document.getElementById("collection-list");

    list.innerHTML = "";

    powers.forEach((power) => {
        const unlocked = discoveredPowers.includes(power[0]);

        const card = document.createElement("div");

        card.className = unlocked
            ? "collection-card unlocked"
            : "collection-card locked";

        card.innerHTML = unlocked
            ? `<h3>${power[0]}</h3>
               <p>${power[2]}</p>
               <small>${power[1]}</small>`
            : `<h3>🔒 ???</h3>
               <p>Undiscovered</p>`;
if (unlocked) {
    const rarity = rarities.find(
        r => r.name === power[2]
    );

    if (rarity) {
        card.style.borderColor = rarity.color;
        card.style.boxShadow =
            `0 0 12px ${rarity.color}44`;
        card.querySelector("p").style.color =
            rarity.color;
    }
}
        list.appendChild(card);
    });

    document.getElementById("collection-progress").textContent =
        `${discoveredPowers.length} / ${powers.length} Discovered`;

    document.getElementById("collection-fill").style.width =
        `${discoveredPowers.length / powers.length * 100}%`;
}