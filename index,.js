// ======================================================
// ELEMENT GETTER
// ======================================================
const cardWrapper = document.getElementById('cardWrapper');

const createBtn = document.getElementById('createBtn');
const boostBtn = document.getElementById('boostBtn');
const infoBtn  = document.getElementById('infoBtn');

let currentCreature = null;


// ======================================================
// EMPTY MESSAGE
// ======================================================
const checkEmptyMassage = () => {
    const msg = document.querySelector('.empty-massage');

    if (cardWrapper.children.length === 0) {
        if (!msg) {
            const p = document.createElement('p');
            p.className = `empty-massage text-xl text-purple-300 my-30 text-center`;
            p.textContent = `Click Generate to create a magical creature! ✨`;
            cardWrapper.appendChild(p);
        }
    } else {
        msg?.remove();
    }
};


// ======================================================
// BUTTON DISABLED CHECKER
// ======================================================
const checkButtons = () => {
    const disable = cardWrapper.children.length === 0;

    boostBtn.disabled = disable;
    infoBtn.disabled  = disable;

    boostBtn.classList.toggle("opacity-50", disable);
    infoBtn.classList.toggle("opacity-50", disable);
};


// ======================================================
// CARD RESET
// ======================================================
const checkCard = () => {
    cardWrapper.innerHTML = "";
};


// ======================================================
// RANDOM GENERATOR FUNCTIONS
// ======================================================
const generateName = () => {
    const pool = ['Luminara','Sparkwhisper','Emberclaw','Frostblade','Shadowmyst'];
    return pool[Math.floor(Math.random() * pool.length)];
};

const generateRarity = () => {
    const pool = ['Common','Common','Common','Common','Rare','Rare','Rare','Epic','Epic','Legendary'];
    return pool[Math.floor(Math.random() * pool.length)];
};

const generatePower = () => Math.ceil(Math.random() * 45);

const generateWingsColor = () => {
    const pool = ['Pink','Pink','Pink','Pink','Purple','Purple','Purple','Silver','Silver','Gold'];
    return pool[Math.floor(Math.random() * pool.length)];
};

const generateElement = () => {
    const pool = ['Fire','Fire','Fire','Fire','Ice','Ice','Ice','Light','Light','Darkness'];
    return pool[Math.floor(Math.random() * pool.length)];
};

const generateSize = () => {
    const pool = ['Tiny','Tiny','Tiny','Tiny','Small','Small','Small','Medium','Medium','Big'];
    return pool[Math.floor(Math.random() * pool.length)];
};

const generateGlowLevel = () => {
    const pool = ['1','1','1','1','2','2','2','3','3','4'];
    return pool[Math.floor(Math.random() * pool.length)];
};


// ======================================================
// PARENT CLASS
// ======================================================
class creature {
    constructor (name, type, power, rarity, emoji) {
        this.name   = name;
        this.type   = type;
        this.power  = power;
        this.rarity = rarity;
        this.emoji  = emoji;
    }

    boostPower() {
        this.power += 5;
    }

    getInfo () {
        return Swal.fire({
            icon : `info`,
            title : `${this.name}`,
            html : `
                <p class="text-sky-300 font-medium">Type: <span class="font-bold">${this.type}</span></p>
                <p class="text-sky-300">
                    Magical Creature <span class="text-purple-500">${this.name}</span> 
                    memiliki kekuatan <span class="font-semibold">${this.power}</span> 
                    dan kelangkaan <span>${this.rarity}</span>
                </p>
            `,
            showClass: {
                popup: `
                    animate__animated
                    animate__fadeInDown
                    animate__faster
                `
            }
        });
    }
}


// ======================================================
// CHILD CLASS: FAIRY
// ======================================================
class fairy extends creature {
    constructor(name, type, power, rarity, emoji, wingsColor) {
        super(name, type, power, rarity, emoji);
        this.wingsColor = wingsColor;
    }

    boostPower () {
        super.boostPower();
        this.power += 5;  // 10 + (5 + 5)
    }
}


// ======================================================
// CHILD CLASS: DRAGON
// ======================================================
class dragon extends creature {
    constructor(name, type, power, rarity, emoji, element) {
        super(name, type, power, rarity, emoji);
        this.element = element;
    }

    boostPower () {
        super.boostPower();
        this.power += 15;  // 20 + (5 + 15)
    }
}


// ======================================================
// CHILD CLASS: SLIME
// ======================================================
class slime extends creature {
    constructor(name, type, power, rarity, emoji, size) {
        super(name, type, power, rarity, emoji);
        this.size = size;
    }

    async getInfo() {
        // First popup (parent)
        await super.getInfo();

        // Second popup (slime special) after first closes
        return Swal.fire({
            iconHtml : `😘`,
            title : `Muach`,
            text : `Kiss From Slime`,
            timer: 800,
            showConfirmButton: false,
            customClass : {
                icon: `text-4xl mx-auto`,
                title: `bg-clip-text text-transparent bg-gradient-to-r from-sky-300 to-purple-300`,
                text: `text-purple-700`,
            }
        });
    }
}


// ======================================================
// CHILD CLASS: SPIRIT
// ======================================================
class spirit extends creature {
    constructor(name, type, power, rarity, emoji, glowLevel) {
        super(name, type, power, rarity, emoji);
        this.glowLevel = glowLevel;
    }
}


// ======================================================
// CARD GENERATOR
// ======================================================
const generateCard = (cre) => {
    const div = document.createElement('div');
    div.className = `card p-5`;

    div.innerHTML = `
        <header class="w-full py-5 flex flex-col justify-center items-center">
            <p class="text-9xl animate-bounce">${cre.emoji}</p>
            <div class="flex flex-col items-center">
                <h1 class="font-semibold text-4xl">${cre.name}</h1>
                <p id="rarityTxt" class="font-medium">${cre.rarity} ${cre.type}</p>
            </div>
        </header>

        <div>
            <p id="powerTxt" class="font-semibold text-purple-700 mb-1">⚡ Power : ${cre.power}</p>
            <p id="atributeTxt" class="text-purple-700"></p>
        </div>
    `;

    cardWrapper.appendChild(div);
    currentCreature = cre;

    const powerTxt = div.querySelector("#powerTxt");
    const rarityTxt = div.querySelector("#rarityTxt");
    const atributeTxt = div.querySelector("#atributeTxt");

    if (cre instanceof fairy) {
        atributeTxt.textContent = `🪶 Wings Color : ${cre.wingsColor}`;
    } else if (cre instanceof dragon) {
        atributeTxt.textContent = `🔥 Element : ${cre.element}`;
    } else if (cre instanceof slime) {
        atributeTxt.textContent = `💧 Size : ${cre.size}`;
    } else if (cre instanceof spirit) {
        atributeTxt.textContent = `✨ Glow Level : ${cre.glowLevel}`;
    }

    if (cre.rarity === 'Common') rarityTxt.classList.add('text-slate-500');
    if (cre.rarity === 'Rare') rarityTxt.classList.add('text-blue-500');
    if (cre.rarity === 'Epic') rarityTxt.classList.add('text-purple-700');
    if (cre.rarity === 'Legendary') rarityTxt.classList.add('text-yellow-500');
};


// ======================================================
// OBJECT FACTORY
// ======================================================
const generateClass = () => {
    const pool = [
        new fairy(generateName(),"Fairy",generatePower(),generateRarity(),"🧚", generateWingsColor()),
        new dragon(generateName(),"Dragon",generatePower(),generateRarity(),"🐉", generateElement()),
        new slime(generateName(),"Slime",generatePower(),generateRarity(),"🫧", generateSize()),
        new spirit(generateName(),"Spirit",generatePower(),generateRarity(),"✨", generateGlowLevel())
    ];

    return pool[Math.floor(Math.random() * pool.length)];
};


// ======================================================
// EVENT LISTENER
// ======================================================
createBtn.addEventListener("click", e => {
    e.preventDefault();

    checkCard();
    generateCard(generateClass());

    checkEmptyMassage();
    checkButtons();
});

boostBtn.addEventListener("click", e => {
    e.preventDefault();

    if (currentCreature) {
        currentCreature.boostPower();
        document.querySelector("#powerTxt").textContent = `⚡ Power : ${currentCreature.power}`;
    }
});

infoBtn.addEventListener("click", e => {
    e.preventDefault();

    currentCreature?.getInfo();
});

// INITIAL STATE
checkButtons();
checkEmptyMassage();