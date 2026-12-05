// Movie data (owner: Aamna). Array of movie objects, see README for the shape.

const MOVIES = [
    {
        "id": 1,
        "title": "Inception",
        "year": 2010,
        "genres": [
            "Action",
            "Sci-Fi",
            "Thriller"
        ],
        "rating": 8.8,
        "poster": "images/posters/inception.jpg",
        "description": "A thief who steals secrets from people's dreams is given one last job: planting an idea instead."
    },
    {
        "id": 2,
        "title": "Interstellar",
        "year": 2014,
        "genres": [
            "Adventure",
            "Drama",
            "Sci-Fi"
        ],
        "rating": 8.7,
        "poster": "images/posters/interstellar.jpg",
        "description": "With Earth dying, a team of astronauts travels through a wormhole to find humanity a new home."
    },
    {
        "id": 3,
        "title": "The Matrix",
        "year": 1999,
        "genres": [
            "Action",
            "Sci-Fi"
        ],
        "rating": 8.7,
        "poster": "images/posters/the-matrix.jpg",
        "description": "A hacker discovers that the world he lives in is a computer simulation and joins the fight to free humanity."
    },
    {
        "id": 4,
        "title": "The Dark Knight",
        "year": 2008,
        "genres": [
            "Action",
            "Crime",
            "Drama"
        ],
        "rating": 9.0,
        "poster": "images/posters/the-dark-knight.jpg",
        "description": "Batman faces the Joker, a criminal who wants to plunge Gotham City into chaos."
    },
    {
        "id": 5,
        "title": "Avengers: Endgame",
        "year": 2019,
        "genres": [
            "Action",
            "Adventure",
            "Sci-Fi"
        ],
        "rating": 8.4,
        "poster": "images/posters/avengers-endgame.jpg",
        "description": "The surviving Avengers come together for one final attempt to undo Thanos's destruction."
    },
    {
        "id": 6,
        "title": "Gladiator",
        "year": 2000,
        "genres": [
            "Action",
            "Drama",
            "History"
        ],
        "rating": 8.5,
        "poster": "images/posters/gladiator.jpg",
        "description": "A betrayed Roman general is forced to become a gladiator and fights his way back to seek justice."
    },
    {
        "id": 7,
        "title": "The Legend of Maula Jatt",
        "year": 2022,
        "genres": [
            "Action",
            "Drama"
        ],
        "rating": 7.6,
        "poster": "images/posters/the-legend-of-maula-jatt.jpg",
        "description": "A fierce fighter rises against the brutal Natt clan in this Pakistani retelling of a Punjabi classic."
    },
    {
        "id": 8,
        "title": "Toy Story",
        "year": 1995,
        "genres": [
            "Animation",
            "Comedy",
            "Family"
        ],
        "rating": 8.3,
        "poster": "images/posters/toy-story.jpg",
        "description": "A cowboy doll feels threatened when a flashy new space-ranger toy becomes his owner's favourite."
    },
    {
        "id": 9,
        "title": "Coco",
        "year": 2017,
        "genres": [
            "Animation",
            "Family",
            "Music"
        ],
        "rating": 8.4,
        "poster": "images/posters/coco.jpg",
        "description": "A boy who dreams of being a musician ends up in the Land of the Dead and uncovers his family's history."
    },
    {
        "id": 10,
        "title": "Spirited Away",
        "year": 2001,
        "genres": [
            "Animation",
            "Family",
            "Fantasy"
        ],
        "rating": 8.6,
        "poster": "images/posters/spirited-away.jpg",
        "description": "A young girl trapped in a world of spirits must work in a bathhouse to save her parents."
    },
    {
        "id": 11,
        "title": "Inside Out",
        "year": 2015,
        "genres": [
            "Animation",
            "Comedy",
            "Family"
        ],
        "rating": 8.1,
        "poster": "images/posters/inside-out.jpg",
        "description": "The emotions inside a young girl's mind try to guide her through a difficult move to a new city."
    },
    {
        "id": 12,
        "title": "The Lion King",
        "year": 1994,
        "genres": [
            "Animation",
            "Adventure",
            "Drama"
        ],
        "rating": 8.5,
        "poster": "images/posters/the-lion-king.jpg",
        "description": "A lion cub flees his kingdom after his father's death and must return to claim his place as king."
    },
    {
        "id": 13,
        "title": "The Shawshank Redemption",
        "year": 1994,
        "genres": [
            "Drama"
        ],
        "rating": 9.3,
        "poster": "images/posters/the-shawshank-redemption.jpg",
        "description": "A banker sentenced to life in prison finds hope and friendship over two decades behind bars."
    },
    {
        "id": 14,
        "title": "The Godfather",
        "year": 1972,
        "genres": [
            "Crime",
            "Drama"
        ],
        "rating": 9.2,
        "poster": "images/posters/the-godfather.jpg",
        "description": "The ageing head of a crime family hands control of his empire to his reluctant youngest son."
    },
    {
        "id": 15,
        "title": "Forrest Gump",
        "year": 1994,
        "genres": [
            "Drama",
            "Romance"
        ],
        "rating": 8.8,
        "poster": "images/posters/forrest-gump.jpg",
        "description": "A kind-hearted man with a simple outlook finds himself at the centre of major moments in American history."
    },
    {
        "id": 16,
        "title": "Titanic",
        "year": 1997,
        "genres": [
            "Drama",
            "Romance"
        ],
        "rating": 7.9,
        "poster": "images/posters/titanic.jpg",
        "description": "Two young people from different social classes fall in love aboard the doomed ship Titanic."
    },
    {
        "id": 17,
        "title": "3 Idiots",
        "year": 2009,
        "genres": [
            "Comedy",
            "Drama"
        ],
        "rating": 8.4,
        "poster": "images/posters/3-idiots.jpg",
        "description": "Two friends search for their brilliant college classmate who taught them to follow their passion."
    },
    {
        "id": 18,
        "title": "The Pursuit of Happyness",
        "year": 2006,
        "genres": [
            "Biography",
            "Drama"
        ],
        "rating": 8.0,
        "poster": "images/posters/the-pursuit-of-happyness.jpg",
        "description": "A struggling single father takes an unpaid internship while raising his son and facing homelessness."
    },
    {
        "id": 19,
        "title": "Dangal",
        "year": 2016,
        "genres": [
            "Biography",
            "Drama",
            "Sport"
        ],
        "rating": 8.3,
        "poster": "images/posters/dangal.jpg",
        "description": "A former wrestler trains his two daughters to become world-class wrestlers against all odds."
    },
    {
        "id": 20,
        "title": "Free Solo",
        "year": 2018,
        "genres": [
            "Adventure",
            "Documentary",
            "Sport"
        ],
        "rating": 8.1,
        "poster": "images/posters/free-solo.jpg",
        "description": "Climber Alex Honnold attempts to scale the 900-metre El Capitan wall without any ropes."
    },
    {
        "id": 21,
        "title": "The Social Dilemma",
        "year": 2020,
        "genres": [
            "Documentary",
            "Drama"
        ],
        "rating": 7.6,
        "poster": "images/posters/the-social-dilemma.jpg",
        "description": "Tech insiders explain how social media is designed to capture attention and shape behaviour."
    },
    {
        "id": 22,
        "title": "Harry Potter and the Philosopher's Stone",
        "year": 2001,
        "genres": [
            "Adventure",
            "Family",
            "Fantasy"
        ],
        "rating": 7.6,
        "poster": "images/posters/harry-potter-and-the-philosopher-s-stone.jpg",
        "description": "An orphaned boy learns he is a wizard and begins his first year at Hogwarts School of Witchcraft and Wizardry."
    },
    {
        "id": 23,
        "title": "The Lord of the Rings: The Fellowship of the Ring",
        "year": 2001,
        "genres": [
            "Adventure",
            "Drama",
            "Fantasy"
        ],
        "rating": 8.9,
        "poster": "images/posters/the-lord-of-the-rings-the-fellowship-of-the-ring.jpg",
        "description": "A young hobbit sets out with eight companions to destroy a powerful ring and stop the Dark Lord Sauron."
    },
    {
        "id": 24,
        "title": "Parasite",
        "year": 2019,
        "genres": [
            "Comedy",
            "Drama",
            "Thriller"
        ],
        "rating": 8.5,
        "poster": "images/posters/parasite.jpg",
        "description": "A poor family schemes its way into working for a wealthy household, with unexpected consequences."
    },
    {
        "id": 25,
        "title": "Knives Out",
        "year": 2019,
        "genres": [
            "Comedy",
            "Crime",
            "Mystery"
        ],
        "rating": 7.9,
        "poster": "images/posters/knives-out.jpg",
        "description": "A detective investigates the death of a wealthy crime novelist, and every family member is a suspect."
    },
    {
        "id": 26,
        "title": "The Prestige",
        "year": 2006,
        "genres": [
            "Drama",
            "Mystery",
            "Sci-Fi"
        ],
        "rating": 8.5,
        "poster": "images/posters/the-prestige.jpg",
        "description": "Two rival magicians in Victorian London go to dangerous lengths to create the ultimate illusion."
    },
    {
        "id": 27,
        "title": "Shutter Island",
        "year": 2010,
        "genres": [
            "Mystery",
            "Thriller"
        ],
        "rating": 8.2,
        "poster": "images/posters/shutter-island.jpg",
        "description": "A US marshal investigates the disappearance of a patient from a hospital for the criminally insane."
    },
    {
        "id": 28,
        "title": "Get Out",
        "year": 2017,
        "genres": [
            "Horror",
            "Mystery",
            "Thriller"
        ],
        "rating": 7.8,
        "poster": "images/posters/get-out.jpg",
        "description": "A young man visits his girlfriend's family and uncovers a disturbing secret behind their friendliness."
    },
    {
        "id": 29,
        "title": "A Quiet Place",
        "year": 2018,
        "genres": [
            "Drama",
            "Horror",
            "Sci-Fi"
        ],
        "rating": 7.5,
        "poster": "images/posters/a-quiet-place.jpg",
        "description": "A family must live in total silence to survive creatures that hunt by sound."
    },
    {
        "id": 30,
        "title": "The Shining",
        "year": 1980,
        "genres": [
            "Drama",
            "Horror"
        ],
        "rating": 8.4,
        "poster": "images/posters/the-shining.jpg",
        "description": "A writer becomes the winter caretaker of an isolated hotel, where a sinister presence drives him to madness."
    },
    {
        "id": 31,
        "title": "The Conjuring",
        "year": 2013,
        "genres": [
            "Horror",
            "Mystery",
            "Thriller"
        ],
        "rating": 7.5,
        "poster": "images/posters/the-conjuring.jpg",
        "description": "Paranormal investigators help a family terrorised by a dark presence in their farmhouse."
    },
    {
        "id": 32,
        "title": "It",
        "year": 2017,
        "genres": [
            "Fantasy",
            "Horror"
        ],
        "rating": 7.3,
        "poster": "images/posters/it.jpg",
        "description": "A group of bullied kids band together to face a shape-shifting monster that appears as a clown."
    },
    {
        "id": 33,
        "title": "Annabelle: Creation",
        "year": 2017,
        "genres": [
            "Horror",
            "Mystery",
            "Thriller"
        ],
        "rating": 6.5,
        "poster": "images/posters/annabelle-creation.jpg",
        "description": "Orphan girls staying with a dollmaker's family become the target of his possessed creation, Annabelle."
    },
    {
        "id": 34,
        "title": "La La Land",
        "year": 2016,
        "genres": [
            "Music",
            "Musical",
            "Romance"
        ],
        "rating": 8.0,
        "poster": "images/posters/la-la-land.jpg",
        "description": "A jazz pianist and an aspiring actress fall in love while chasing their dreams in Los Angeles."
    },
    {
        "id": 35,
        "title": "The Greatest Showman",
        "year": 2017,
        "genres": [
            "Biography",
            "Drama",
            "Musical"
        ],
        "rating": 7.5,
        "poster": "images/posters/the-greatest-showman.jpg",
        "description": "P. T. Barnum rises from nothing to create a spectacular show that becomes a worldwide sensation."
    },
    {
        "id": 36,
        "title": "Bohemian Rhapsody",
        "year": 2018,
        "genres": [
            "Biography",
            "Drama",
            "Music"
        ],
        "rating": 7.9,
        "poster": "images/posters/bohemian-rhapsody.jpg",
        "description": "The story of Queen and its lead singer Freddie Mercury, up to their legendary Live Aid performance."
    },
    {
        "id": 37,
        "title": "Whiplash",
        "year": 2014,
        "genres": [
            "Drama",
            "Music"
        ],
        "rating": 8.5,
        "poster": "images/posters/whiplash.jpg",
        "description": "A young drummer at a top music school is pushed to his limits by a ruthless instructor."
    },
    {
        "id": 38,
        "title": "Saving Private Ryan",
        "year": 1998,
        "genres": [
            "Drama",
            "War"
        ],
        "rating": 8.6,
        "poster": "images/posters/saving-private-ryan.jpg",
        "description": "After the D-Day landings, a group of soldiers goes behind enemy lines to bring one paratrooper home."
    },
    {
        "id": 39,
        "title": "Dunkirk",
        "year": 2017,
        "genres": [
            "Action",
            "History",
            "War"
        ],
        "rating": 7.8,
        "poster": "images/posters/dunkirk.jpg",
        "description": "Allied soldiers trapped on a French beach await rescue by land, sea and air during World War II."
    },
    {
        "id": 40,
        "title": "Oppenheimer",
        "year": 2023,
        "genres": [
            "Biography",
            "Drama",
            "History"
        ],
        "rating": 8.3,
        "poster": "images/posters/oppenheimer.jpg",
        "description": "The story of physicist J. Robert Oppenheimer and his role in developing the atomic bomb."
    },
    {
        "id": 41,
        "title": "Django Unchained",
        "year": 2012,
        "genres": [
            "Drama",
            "Western"
        ],
        "rating": 8.5,
        "poster": "images/posters/django-unchained.jpg",
        "description": "A freed slave teams up with a bounty hunter to rescue his wife from a cruel plantation owner."
    },
    {
        "id": 42,
        "title": "Descendants",
        "year": 2015,
        "genres": [
            "Adventure",
            "Fantasy",
            "Musical"
        ],
        "rating": 6.3,
        "poster": "images/posters/descendants.jpg",
        "description": "The teenage children of famous Disney villains are sent to a school for heroes, where they must choose between good and evil."
    },
    {
        "id": 43,
        "title": "The Maltese Falcon",
        "year": 1941,
        "genres": [
            "Crime",
            "Film-Noir",
            "Mystery"
        ],
        "rating": 8.0,
        "poster": "images/posters/the-maltese-falcon.jpg",
        "description": "A private detective is drawn into a dangerous hunt for a priceless jewelled statuette."
    },
    {
        "id": 44,
        "title": "Double Indemnity",
        "year": 1944,
        "genres": [
            "Crime",
            "Film-Noir",
            "Thriller"
        ],
        "rating": 8.3,
        "poster": "images/posters/double-indemnity.jpg",
        "description": "An insurance salesman is tempted into a murder plot by a woman who wants her husband dead."
    },
    {
        "id": 45,
        "title": "When Harry Met Sally...",
        "year": 1989,
        "genres": [
            "Comedy",
            "Drama",
            "Romance"
        ],
        "rating": 7.7,
        "poster": "images/posters/when-harry-met-sally.jpg",
        "description": "Two friends spend years wondering whether men and women can ever just be friends."
    },
    {
        "id": 46,
        "title": "10 Things I Hate About You",
        "year": 1999,
        "genres": [
            "Comedy",
            "Drama",
            "Romance"
        ],
        "rating": 7.4,
        "poster": "images/posters/10-things-i-hate-about-you.jpg",
        "description": "A new student pays a rebel to date a sharp-tongued girl so he can date her younger sister."
    },
    {
        "id": 47,
        "title": "Notting Hill",
        "year": 1999,
        "genres": [
            "Comedy",
            "Drama",
            "Romance"
        ],
        "rating": 7.2,
        "poster": "images/posters/notting-hill.jpg",
        "description": "The owner of a small London bookshop falls in love with the world's most famous film star."
    },
    {
        "id": 48,
        "title": "About Time",
        "year": 2013,
        "genres": [
            "Comedy",
            "Fantasy",
            "Romance"
        ],
        "rating": 7.8,
        "poster": "images/posters/about-time.jpg",
        "description": "A young man who can travel back in time uses his gift to win love and make the most of life."
    },
    {
        "id": 49,
        "title": "Jab We Met",
        "year": 2007,
        "genres": [
            "Comedy",
            "Drama",
            "Romance"
        ],
        "rating": 7.9,
        "poster": "images/posters/jab-we-met.jpg",
        "description": "A heartbroken businessman's life changes when he meets a lively girl on an overnight train."
    },
    {
        "id": 50,
        "title": "Dilwale Dulhania Le Jayenge",
        "year": 1995,
        "genres": [
            "Comedy",
            "Drama",
            "Romance"
        ],
        "rating": 8.0,
        "poster": "images/posters/dilwale-dulhania-le-jayenge.jpg",
        "description": "Two young people fall in love on a trip across Europe, but her father has already arranged her marriage."
    }
];
