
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
    ["Super Strength", "Possess extraordinary physical strength."],
    ["Teleportation", "Instantly travel between locations."],
    ["Telepathy", "Read and communicate through minds."],
    ["Regeneration", "Rapidly heal from physical injuries."],
    ["Invisibility", "Become completely invisible."],
    ["Flight", "Move freely through the air."],
    ["Pyrokinesis", "Create and manipulate fire."],
    ["Cryokinesis", "Create and manipulate ice."],
    ["Super Speed", "Move at extraordinary speeds."],
    ["Gravity Manipulation", "Control gravitational forces."],
    ["Time Manipulation", "Alter the flow of time."],
    ["Shapeshifting", "Change your physical appearance."],
    ["Elasticity", "Stretch your body beyond normal limits."],
    ["Technopathy", "Control electronic technology."],
    ["Weather Manipulation", "Control atmospheric conditions."],
    ["Intangibility", "Pass through solid objects."],
    ["Immortality", "Never die from natural causes."],
    ["Magnetism", "Manipulate magnetic fields."],
    ["Power Mimicry", "Copy the abilities of others."],
    ["Reality Manipulation", "Alter the fabric of reality."]
];

    
let powerRolling = false;

function rollPower() {
    if (powerRolling) return;

    powerRolling = true;
    let spins = 0;

    const animation = setInterval(() => {
        const power = powers[Math.floor(Math.random() * powers.length)];

        document.getElementById("power-name").textContent = power[0];
        document.getElementById("power-description").textContent = power[1];

        spins++;

        if (spins >= 20) {
            clearInterval(animation);
            powerRolling = false;
	revealResult("power-name");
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
        }
    }, 80);
}

/* HERO MATCH DATABASE */

const heroes = [
    ["Superman", "DC", [10,10,7,10,5,4]],
    ["Batman", "DC", [6,10,10,9,10,1]],
    ["Wonder Woman", "DC", [9,10,7,10,7,3]],
    ["Nightwing", "DC", [9,9,8,9,6,8]],
    ["The Flash", "DC", [9,8,9,8,4,8]],
    ["Green Lantern", "DC", [7,8,6,10,8,6]],
    ["Aquaman", "DC", [7,9,6,9,8,3]],
    ["Supergirl", "DC", [8,8,6,9,8,5]],
    ["Green Arrow", "DC", [8,9,7,8,9,7]],
    ["Black Canary", "DC", [8,8,7,9,8,5]],
    ["Shazam", "DC", [9,7,4,8,5,10]],
    ["Martian Manhunter", "DC", [10,9,10,7,4,2]],
    ["Red Hood", "DC", [4,6,7,9,10,5]],
    ["Booster Gold", "DC", [6,5,5,7,7,10]],
    ["Zatanna", "DC", [8,7,9,7,7,6]],

    ["Spider-Man", "Marvel", [10,9,9,9,6,10]],
    ["Captain America", "Marvel", [9,10,7,10,4,3]],
    ["Iron Man", "Marvel", [6,7,10,8,9,9]],
    ["Thor", "Marvel", [8,8,5,10,7,7]],
    ["Hulk", "Marvel", [6,5,9,8,9,2]],
    ["Daredevil", "Marvel", [8,10,8,9,9,3]],
    ["Wolverine", "Marvel", [6,6,5,10,10,3]],
    ["Deadpool", "Marvel", [4,3,5,9,10,10]],
    ["Black Widow", "Marvel", [6,7,9,9,9,3]],
    ["Hawkeye", "Marvel", [8,8,6,9,7,8]],
    ["Doctor Strange", "Marvel", [6,8,10,8,9,4]],
    ["Moon Knight", "Marvel", [5,8,6,10,10,2]],
    ["Black Panther", "Marvel", [8,10,10,9,7,2]],

    ["Invincible", "Image", [9,8,5,10,6,6]],
    ["Spawn", "Image", [5,6,6,9,10,1]]
];


/* HERO MATCH QUESTIONS */

const questions = [
    {
        text: "What motivates you the most?",
        answers: [
            ["Protecting the people I love.", [10,8,5,8,3,4]],
            ["Making the world a fairer place.", [8,10,6,9,5,3]],
            ["Becoming the best version of myself.", [5,6,9,8,10,5]],
            ["Enjoying life on my own terms.", [5,4,5,6,10,10]]
        ]
    },
    {
        text: "How do you handle stressful situations?",
        answers: [
            ["Stay calm and develop a plan.", [5,7,10,7,8,2]],
            ["Face the problem head-on.", [6,7,4,10,8,3]],
            ["Make jokes to lighten the mood.", [7,5,6,7,5,10]],
            ["Ask someone I trust for help.", [9,6,7,5,2,5]]
        ]
    },
    {
        text: "Someone betrays your trust. What do you do?",
        answers: [
            ["Forgive them eventually.", [10,6,5,6,3,4]],
            ["Give them a chance to explain.", [8,8,9,6,5,3]],
            ["Cut them out of my life.", [3,6,6,7,10,2]],
            ["Make sure they regret it.", [2,5,5,9,9,4]]
        ]
    },
    {
        text: "What is your ideal weekend?",
        answers: [
            ["Spending time with loved ones.", [10,5,4,4,2,7]],
            ["Working on a personal project.", [5,6,10,5,9,3]],
            ["Going somewhere adventurous.", [5,5,5,10,8,7]],
            ["Staying home and doing nothing.", [5,4,5,3,8,5]]
        ]
    },
    {
        text: "How do you feel about rules?",
        answers: [
            ["Rules exist for a reason.", [7,10,6,6,3,2]],
            ["Follow them unless they are unjust.", [9,9,8,8,7,4]],
            ["Rules are more like suggestions.", [5,4,6,8,10,8]],
            ["I make my own rules.", [3,3,6,9,10,5]]
        ]
    },
    {
        text: "What is your greatest strength?",
        answers: [
            ["My kindness.", [10,8,5,6,3,5]],
            ["My intelligence.", [5,6,10,5,8,4]],
            ["My determination.", [6,8,6,10,9,3]],
            ["My sense of humor.", [7,5,6,6,5,10]]
        ]
    },
    {
        text: "How would your friends describe you?",
        answers: [
            ["Reliable and caring.", [10,9,6,7,3,4]],
            ["Quiet and mysterious.", [5,6,8,7,10,1]],
            ["Confident and fearless.", [5,6,6,10,9,5]],
            ["Funny and unpredictable.", [6,4,5,7,8,10]]
        ]
    },
    {
        text: "You witness someone being bullied. What do you do?",
        answers: [
            ["Immediately stand up for them.", [10,10,5,10,6,3]],
            ["Find a safe way to intervene.", [9,9,10,7,5,2]],
            ["Confront the bully aggressively.", [5,7,4,10,9,2]],
            ["Distract the bully with humor.", [8,7,8,7,5,10]]
        ]
    },
    {
        text: "What do you fear the most?",
        answers: [
            ["Losing someone I love.", [10,6,5,6,3,4]],
            ["Failing my responsibilities.", [8,10,7,8,4,2]],
            ["Losing my freedom.", [4,5,6,8,10,5]],
            ["Being forgotten.", [5,4,5,6,7,8]]
        ]
    },
    {
        text: "Would you rather work alone or with a team?",
        answers: [
            ["Always with a team.", [9,8,6,6,1,6]],
            ["Lead my own team.", [7,9,9,9,6,4]],
            ["Usually alone.", [4,6,8,8,10,2]],
            ["Whatever sounds more fun.", [6,4,5,7,7,10]]
        ]
    },
    {
        text: "How do you respond to failure?",
        answers: [
            ["Learn from it and try again.", [7,8,10,8,6,4]],
            ["Push myself even harder.", [5,8,6,10,9,2]],
            ["Laugh it off and move forward.", [6,5,5,7,7,10]],
            ["Blame myself for a long time.", [8,9,7,5,6,1]]
        ]
    },
    {
        text: "What matters most when making a difficult decision?",
        answers: [
            ["How it affects other people.", [10,8,6,6,3,3]],
            ["Whether it is morally right.", [8,10,7,8,5,2]],
            ["What makes the most logical sense.", [5,6,10,6,8,2]],
            ["Trusting my instincts.", [5,5,4,10,10,5]]
        ]
    },
    {
        text: "What would you do with unlimited power?",
        answers: [
            ["Help as many people as possible.", [10,10,6,9,4,4]],
            ["Eliminate injustice.", [7,10,7,10,8,1]],
            ["Discover the secrets of existence.", [5,5,10,7,10,3]],
            ["Live however I want.", [3,3,5,7,10,9]]
        ]
    },
    {
        text: "How easily do you trust others?",
        answers: [
            ["Very easily.", [10,6,4,5,2,7]],
            ["Trust must be earned.", [7,8,8,7,7,3]],
            ["I rarely trust anyone.", [3,6,9,7,10,1]],
            ["I trust people until they prove me wrong.", [8,6,5,7,5,8]]
        ]
    },
    {
        text: "What kind of legacy would you want to leave?",
        answers: [
            ["Someone who made people feel loved.", [10,8,5,6,3,5]],
            ["Someone who stood for what was right.", [8,10,7,10,5,2]],
            ["Someone who changed the world.", [6,8,10,9,9,4]],
            ["Someone who lived without regrets.", [5,4,5,9,10,10]]
        ]
    }
];


/* HERO MATCH ENGINE */

let currentQuestion = 0;
let playerTraits = [0,0,0,0,0,0];

function startQuiz() {
    currentQuestion = 0;
    playerTraits = [0,0,0,0,0,0];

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
    const averages = playerTraits.map(
        trait => trait / questions.length
    );

    const matches = heroes.map(hero => {
        let difference = 0;

        for (let i = 0; i < 6; i++) {
            difference += Math.abs(averages[i] - hero[2][i]);
        }

        const percentage = 100 - (difference / 60 * 100);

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
        results.innerHTML += `
            <div class="hero-result">
                <h4>${index === 0 ? "YOUR BEST MATCH" : "#" + (index + 1)}</h4>
                <h3>${hero.name}</h3>
                <p>${hero.publisher} Comics</p>
                <div class="match-percent">
                    ${Math.round(hero.match)}% Match
                </div>
            </div>
        `;
    });
}


function revealResult(id) {
    const box = document.getElementById(id)
        .closest(".result-box");

    box.classList.remove("reveal");
    void box.offsetWidth;
    box.classList.add("reveal");
}
