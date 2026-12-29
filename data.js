const RM_LOGO = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJQBjgWV3I3nVWb5CFeah9n6WRniQcu9OKw5SZdoyH9w&s=10";

const PLAYERS = [
    {
        id: "ronaldo",
        name: "Cristiano Ronaldo",
        number: "#7",
        position: "Forward",
        era: "2009–2018",
        category: ["2014", "legend"],
        badge: "All-Time Top Scorer (451 Goals)",
        isLegend: true,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzb0taQvI9ZSmhw-meXP3Aj6IM2re2-6NWFUpCj6IVRI6i6XnDgrWY3H0&s=10",
        stats: { appearances: 438, goals: 451, trophies: 16 },
        bio: "Real Madrid's all-time leading scorer and centerpiece of the 4x UCL-winning era."
    },
    {
        id: "bellingham",
        name: "Jude Bellingham",
        number: "#5",
        position: "Midfielder",
        era: "2023–Present",
        category: ["first-team"],
        badge: "",
        isLegend: false,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Jude%0ABellingham",
        stats: { appearances: "-", goals: "-", trophies: "-" },
        bio: "Dynamic box-to-box midfielder wearing the iconic #5 shirt."
    },
    {
        id: "vinicius",
        name: "Vinicius Jr",
        number: "#7",
        position: "Forward",
        era: "2018–Present",
        category: ["first-team"],
        badge: "",
        isLegend: false,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Vinicius+Jr",
        stats: { appearances: "-", goals: "-", trophies: "-" },
        bio: "Explosive winger and decisive big-match performer in Champions League finals."
    },
    {
        id: "mbappe",
        name: "Kylian Mbappé",
        number: "#9",
        position: "Forward",
        era: "2024–Present",
        category: ["first-team"],
        badge: "",
        isLegend: false,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Kylian%0AMbapp%C3%A9",
        stats: { appearances: "-", goals: "-", trophies: "-" },
        bio: "World-class forward bringing elite pace and finishing to the Bernabéu."
    },
    {
        id: "modric",
        name: "Luka Modrić",
        number: "#10",
        position: "Midfielder",
        era: "2012–Present",
        category: ["first-team", "2014"],
        badge: "2018 Ballon d'Or",
        isLegend: true,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Luka%0AModri%C4%87",
        stats: { appearances: "-", goals: "-", trophies: "-" },
        bio: "Midfield maestro and key architect of La Décima and the historic three-peat."
    },
    {
        id: "ramos",
        name: "Sergio Ramos",
        number: "#4",
        position: "Defender",
        era: "2005–2021",
        category: ["2014", "legend"],
        badge: "Vice-Captain • 90+3' Hero",
        isLegend: true,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Sergio%0ARamos",
        stats: { appearances: 671, goals: 101, trophies: 22 },
        bio: "Legendary captain whose 93rd-minute equalizer in Lisbon sparked La Décima."
    },
    {
        id: "marcelo",
        name: "Marcelo",
        number: "#12",
        position: "Defender",
        era: "2007–2022",
        category: ["2014", "legend"],
        badge: "25 Trophies Club Record",
        isLegend: true,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Marcelo",
        stats: { appearances: 546, goals: 38, trophies: 25 },
        bio: "Attacking left-back known for flair, leadership, and scoring in the 2014 UCL final."
    },
    {
        id: "kroos",
        name: "Toni Kroos",
        number: "#8",
        position: "Midfielder",
        era: "2014–2024",
        category: ["2014", "retired", "legend"],
        badge: "Retired Legend",
        isLegend: true,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Toni+Kroos",
        stats: { appearances: 465, goals: 28, trophies: 23 },
        bio: "Precision passer who controlled games effortlessly for a decade in Madrid."
    },
    {
        id: "bale",
        name: "Gareth Bale",
        number: "#11",
        position: "Forward",
        era: "2013–2022",
        category: ["2014", "retired", "legend"],
        badge: "Retired • Final Match-Winner",
        isLegend: true,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Gareth+Bale",
        stats: { appearances: 258, goals: 106, trophies: 19 },
        bio: "Scored iconic Champions League final winners in 2014 and 2018."
    },
    {
        id: "casemiro",
        name: "Casemiro",
        number: "#16",
        position: "Midfielder",
        era: "2013–2022",
        category: ["2014", "legend"],
        badge: "5x UCL Winner",
        isLegend: true,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Casemiro",
        stats: { appearances: 336, goals: 31, trophies: 18 },
        bio: "Defensive anchor completing the legendary KCM midfield trio."
    },
    {
        id: "pepe",
        name: "Pepe",
        number: "#3",
        position: "Defender",
        era: "2007–2017",
        category: ["2014", "retired", "legend"],
        badge: "Retired • Defensive Rock",
        isLegend: true,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Pepe",
        stats: { appearances: 334, goals: 15, trophies: 15 },
        bio: "Relentless center-back who anchored Madrid's back line for ten seasons."
    },
    {
        id: "benzema",
        name: "Karim Benzema",
        number: "#9",
        position: "Forward",
        era: "2009–2023",
        category: ["2014", "legend"],
        badge: "354 Club Goals",
        isLegend: true,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Karim%0ABenzema",
        stats: { appearances: 648, goals: 354, trophies: 25 },
        bio: "2022 Ballon d'Or winner and second all-time leading scorer in club history."
    },
    {
        id: "zidane",
        name: "Zinedine Zidane",
        number: "#5",
        position: "Midfielder",
        era: "2001–2006",
        category: ["retired", "legend"],
        badge: "Retired Legend",
        isLegend: true,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Zinedine%0AZidane",
        stats: { appearances: 227, goals: 49, trophies: 6 },
        bio: "Iconic playmaker and later manager who led Madrid to three consecutive UCL titles."
    },
    {
        id: "casillas",
        name: "Iker Casillas",
        number: "#1",
        position: "Goalkeeper",
        era: "1999–2015",
        category: ["2014", "retired", "legend"],
        badge: "Retired • Club Captain",
        isLegend: true,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Iker%0ACasillas",
        stats: { appearances: 725, goals: 0, trophies: 19 },
        bio: "San Iker — captained Real Madrid to La Décima in 2014."
    }
];

const TROPHIES = [
    {
        name: "15x UEFA Champions League",
        subtitle: "The Kings of Europe",
        badge: "Record Holders",
        isLegend: true,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7wOXjPVZMxUe65pGfAuen5PwsOLlvdS55drG9bgZZ0Q&s"
    },
    {
        name: "36x La Liga Titles",
        subtitle: "Domestic Dominance",
        badge: "Record Holders",
        isLegend: true,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=La+Liga%0ATrophy"
    },
    {
        name: "8x FIFA Club World Cup",
        subtitle: "Global Champions",
        badge: "World Record",
        isLegend: false,
        image: "https://placehold.co/300x300/0c1c2e/d4af37?text=Club+World%0ACup"
    }
];

const ANTHEMS = [
    {
        title: "Hala Madrid y Nada Más",
        artist: "Official Club Anthem",
        duration: "2:43",
        src: "songs/hala-madrid.mp3"
    },
    {
        title: "Himno del Real Madrid (Clásico)",
        artist: "José de Aguilar",
        duration: "2:55",
        src: "songs/himno-clasico.mp3"
    }
];