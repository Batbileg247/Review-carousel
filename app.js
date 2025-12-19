const img = document.getElementById("person-img");
const author = document.getElementById("author");
const job = document.getElementById("job");
const info = document.getElementById("info");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const randomBtn = document.querySelector(".random-btn");
const container = document.getElementById('container')

const reviews = [
    {
        id: 1,
        name: "Kenji Sato",
        job: "Cybersecurity Specialist",
        img: "./dudes/asianDude.png",
        text: "A vigilant protector of digital frontiers, safeguarding the city's critical data against relentless cyber threats every night.",
        
    },
    {
        id: 2,
        name: "Mei Cheng",
        job: "Investigative Journalist",
        img: "./dudes/asianWomen.png",
        text: "Chasing the truth through the neon-lit streets, she exposes the city's darkest secrets with fearless determination.",
    },
    {
        id: 3,
        name: "Marcus Reed",
        job: "Private Investigator",
        img: "./dudes/blackDude.png",
        text: "He patrols the shadows, solving cases the police won't touch with unwavering resolve and grit.",
    },
    {
        id: 4,
        name: "Maya Carter",
        job: "Lead Investigative Journalist",
        img: "./dudes/blackWomen.png",
        text: "Maya is known for her relentless pursuit of truth in a city that often prefers to keep its secrets buried. With a sharp eye for detail and a non-sense attitude, she has built a reputation for taking down high-profile figures who believe they are above the law."
    },
    {
        id: 5,
        name: "Elias Vance",
        job: "Crisis Management",
        img: "./dudes/whiteDude.png",
        text: "Elias is the man powerful people call when they’ve made a mistake they can’t fix legally. A former tactical lead with a background in intelligence, he now runs Vance Global, a firm that operates in the gray areas of corporate security.",
    },
    {
        id: 6,
        name: "Silas Vane",
        job: "Underground Information Broker",
        img: "./dudes/whiteWomen.png",
        text: "Silas is a man who knows everyone’s price. Operating out of the shadows of the city's skyline, he deals in the one currency more valuable than gold: secrets. He doesn't work for the government, and he certainly doesn't work for the police. He works for the highest bidder.",
    },
    {
        id: 7,
        name: "Oogway",
        job: "Kung-Fu Master",
        img: "./dudes/oogway.png",
        text: "Before the Jade Palace sat atop the mountains, Oogway was a weary traveler seeking a way to end the chaos of the world. He realized that force only met force, creating an endless cycle of storms. He retreated to a high, desolate peak where nothing grew.",
    }
];

let currentItem = 0;

nextBtn.addEventListener("click", function () {
    currentItem++;
    if (currentItem > reviews.length - 1) {
        currentItem = 0;
    }
    createProfileElement();
});

prevBtn.addEventListener("click", function () {
    currentItem--;
    if (currentItem < 0) {
        currentItem = reviews.length - 1;
    }
    createProfileElement();
});

randomBtn.addEventListener("click", function () {
    currentItem = Math.floor(Math.random() * reviews.length);
    createProfileElement();
});


const createProfileElement = () => {

    const profile = reviews[currentItem]

    const profileHTML = `
    <div class="img-container">
      <img src="${profile.img}" id="person-img" alt="" />
    </div>
    <h4 id="author">${profile.name}</h4>
    <p id="job">${profile.job}</p>
    <p id="info">${profile.text}</p>
    `
    container.innerHTML = profileHTML
}

createProfileElement()