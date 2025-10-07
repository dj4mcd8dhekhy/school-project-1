
/**
 * Since it can't find the JSON-file, I put the whole JSON as a variable in JavaScript. Now it will load both when API call fails as well as offline-mode.
 * */
const backupMovies = {
    "tt4660952": {
        "title": "The Day the '60s Died",
        "year": "2015",
        "runtime": "55 min",
        "genre": "Documentary",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTY5NTk5NTQ0MF5BMl5BanBnXkFtZTgwODg0NjQ3NTE@._V1_SX300.jpg",
        "plot": "Chronicles May 1970, the month in which four students were shot dead at Kent State. The mayhem that followed has been called the most divisive moment in American history since the Civil War.",
        "imdbRating": "7.3"
    },
    "tt0421005": {
        "title": "Why I Hate the 60s: The Decade That Was Too Good to Be True",
        "year": "2004",
        "runtime": "60 min",
        "genre": "Documentary",
        "poster": "N/A",
        "plot": "N/A",
        "imdbRating": "6.3"
    },
    "tt0420269": {
        "title": "The Truth About 60s TV",
        "year": "2004",
        "runtime": "60 min",
        "genre": "Documentary",
        "poster": "N/A",
        "plot": "Mark Lawson questions the perceived wisdom that the 1960s were the zenith of British television.",
        "imdbRating": "6.7"
    },
    "tt1002564": {
        "title": "Cutting Edge Comedians of the '60s and '70s",
        "year": "2007",
        "runtime": "106 min",
        "genre": "Documentary, Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BZGNjMTQ4MzktM2E0Yy00OWEzLWI2YjEtMzk1MTJmYzA0MTg1XkEyXkFqcGdeQXVyNTM3MDMyMDQ@._V1_SX300.jpg",
        "plot": "In the late 1950s, a fresh style of standup comedy emerged tackling previously taboo subjects as sex, religion, politics, and drugs. Here are those comedians who took the big risks years ...",
        "imdbRating": "5.7"
    },
    "tt1667871": {
        "title": "The Man Who Shot the 60s",
        "year": "2010",
        "runtime": "59 min",
        "genre": "Documentary",
        "poster": "N/A",
        "plot": "N/A",
        "imdbRating": "7.1"
    },
    "tt2144097": {
        "title": "My Music: '60s Pop, Rock & Soul",
        "year": "2011",
        "runtime": "120 min",
        "genre": "Music",
        "poster": "https://m.media-amazon.com/images/M/MV5BMjA3NGU4YjEtMmQ0OS00M2QzLTg4YjAtMzBmZjYyYWJmN2M3XkEyXkFqcGdeQXVyMTU3MTQ3OTM@._V1_SX300.jpg",
        "plot": "Artists and groups from the 1960s perform.",
        "imdbRating": "8.9"
    },
    "tt1227532": {
        "title": "My Music: My Generation - The 60s",
        "year": "2008",
        "runtime": "60 min",
        "genre": "Music",
        "poster": "https://m.media-amazon.com/images/M/MV5BMGEyOGQ0MDgtYzhjYS00M2NmLTliNDItYzUyNjBmZDIzNjI2XkEyXkFqcGdeQXVyMTU3MTQ3OTM@._V1_SX300.jpg",
        "plot": "Michelle Phillips hosts this survey of the music of the 1960s using a mix of archive video and recent concert performances of some of the iconic acts of the decade.",
        "imdbRating": "7.8"
    },
    "tt1337009": {
        "title": "New York Agora: The Legacy of the 60s Counterculture",
        "year": "2008",
        "runtime": "85 min",
        "genre": "Documentary",
        "poster": "N/A",
        "plot": "The film explores the memory and the legacy of the 60s counterculture through interviews with NY political activists, artists and people on the street. The mosaic of voices heard in the documentary creates a public site for memori...",
        "imdbRating": "N/A"
    },
    "tt1509163": {
        "title": "My Music: Love Songs of the '50s and '60s",
        "year": "2008",
        "runtime": "60 min",
        "genre": "Music",
        "poster": "N/A",
        "plot": "N/A",
        "imdbRating": "N/A"
    },
    "tt1578567": {
        "title": "Ed Sullivan's Rock and Roll Classics: The 60s",
        "year": "2009",
        "runtime": "60 min",
        "genre": "Music",
        "poster": "N/A",
        "plot": "Selection of some of the greatest rock and pop music performances of the 1960s from \"The Ed Sullivan Show\".",
        "imdbRating": "N/A"
    },
    "tt0137523": {
        "title": "Fight Club",
        "year": "1999",
        "runtime": "139 min",
        "genre": "Crime, Drama, Thriller",
        "poster": "https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
        "imdbRating": "8.8"
    },
    "tt3401882": {
        "title": "Fist Fight",
        "year": "2017",
        "runtime": "91 min",
        "genre": "Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTg0NzkyMjE5NF5BMl5BanBnXkFtZTgwMDE5NTg3MDI@._V1_SX300.jpg",
        "plot": "When one school teacher unwittingly causes another teacher's dismissal, he is challenged to an after-school fight.",
        "imdbRating": "5.6"
    },
    "tt11456054": {
        "title": "Run Hide Fight",
        "year": "2020",
        "runtime": "109 min",
        "genre": "Action, Crime, Drama",
        "poster": "https://m.media-amazon.com/images/M/MV5BYzA4OTNhMzgtN2VkYS00MmUxLWEzOTItOTYzYjc2ZTkzYTI4XkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Zoe Hull, 17, uses her wits, survival skills, and compassion to fight for her life, and the lives of her classmates, against a group of live-streaming school shooters.",
        "imdbRating": "6.3"
    },
    "tt4908644": {
        "title": "Winter on Fire: Ukraine's Fight for Freedom",
        "year": "2015",
        "runtime": "102 min",
        "genre": "Documentary, History",
        "poster": "https://m.media-amazon.com/images/M/MV5BNTY4MDgwOTI3M15BMl5BanBnXkFtZTgwNjYxMjU3NjE@._V1_SX300.jpg",
        "plot": "A documentary on the unrest in Ukraine during 2013 and 2014, as student demonstrations supporting European integration grew into a violent revolution calling for the resignation of President Viktor F. Yanukovich.",
        "imdbRating": "8.3"
    },
    "tt13652286": {
        "title": "Fight or Flight",
        "year": "2024",
        "runtime": "102 min",
        "genre": "Action, Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BMmE4YTQxMjctMWFlZC00OTY5LWJiNTctZjFhNTJlMmIxMmViXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "A mercenary takes on the job of tracking down a target on a plane but must protect that target when they're surrounded by people trying to kill both of them.",
        "imdbRating": "6.4"
    },
    "tt2495118": {
        "title": "Ip Man: The Final Fight",
        "year": "2013",
        "runtime": "100 min",
        "genre": "Action, Biography, Drama",
        "poster": "https://m.media-amazon.com/images/M/MV5BNjhhNWY1ZDctN2QzMy00ZGVlLWI2NTQtMjU5NDlhMWE2MDE4XkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "In postwar Hong Kong, legendary Wing Chun grandmaster Ip Man is reluctantly called into action once more, when what begin as simple challenges from rival kung fu styles soon draw him into the dark and dangerous underworld of the T...",
        "imdbRating": "6.1"
    },
    "tt0436971": {
        "title": "Why We Fight",
        "year": "2005",
        "runtime": "98 min",
        "genre": "Documentary, History, War",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTY2NzU2MjM0MF5BMl5BanBnXkFtZTYwMDMwNDE3._V1_SX300.jpg",
        "plot": "Is American foreign policy dominated by the idea of military supremacy? Has the military become too important in American life? Jarecki's shrewd and intelligent polemic would seem to give an affirmative answer to each of these que...",
        "imdbRating": "8.0"
    },
    "tt0096842": {
        "title": "Asterix and the Big Fight",
        "year": "1989",
        "runtime": "81 min",
        "genre": "Animation, Adventure, Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BM2Q0ZDNiNWYtMTU1NS00YWViLWI5ZmQtOWQ2YTk2M2NlMmYwXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "When Getafix becomes an amnesiac lunatic after being struck by Obelix's menhir, Asterix tries to cure him, all while his fellow villagers are being conned by a phony soothsayer.",
        "imdbRating": "6.4"
    },
    "tt1349482": {
        "title": "Bring It On: Fight to the Finish",
        "year": "2009",
        "runtime": "102 min",
        "genre": "Comedy, Sport",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTg3NjMzOTExNl5BMl5BanBnXkFtZTcwNTY4ODc3Mg@@._V1_SX300.jpg",
        "plot": "Lina Cruz and her family move from the urban streets of East Los Angeles to the sunny beach town of Malibu - where at her new school, she attempts to beat competitive cheer coach Avery in the Spirit Championships.",
        "imdbRating": "5.2"
    },
    "tt3204144": {
        "title": "Love at First Fight",
        "year": "2014",
        "runtime": "98 min",
        "genre": "Adventure, Comedy, Romance",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTY1ODMxODE3Ml5BMl5BanBnXkFtZTgwNzY3MzExNTE@._V1_SX300.jpg",
        "plot": "Between his friends and the family business, Arnaud's summer looks set to be a peaceful one. Peaceful until he runs into Madeleine, as beautiful as she is brusque, a concrete block of tensed muscles and doomsday prophecies.",
        "imdbRating": "6.6"
    },
    "tt0363495": {
        "title": "CKY 4 Latest & Greatest",
        "year": "2003",
        "runtime": "54 min",
        "genre": "Action, Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTIwMDQ5NzY2Ml5BMl5BanBnXkFtZTcwNjU2OTgxMQ@@._V1_SX300.jpg",
        "plot": "Bam Margera continues to goon with his squad",
        "imdbRating": "7.3"
    },
    "tt5123942": {
        "title": "River's End: California's Latest Water War",
        "year": "2021",
        "runtime": "81 min",
        "genre": "Documentary",
        "poster": "https://m.media-amazon.com/images/M/MV5BY2JiYTgxNDUtODAzOC00MWExLWIyNGYtN2FkYjNlMTlmNmM1XkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "A documentary that reveals California's struggle over who gets fresh water, and how moneyed interests game the system. Battling over uncertain water supplies heralds an impending crisis - not just in California, but around the world.",
        "imdbRating": "8.1"
    },
    "tt1393838": {
        "title": "Zorro's Latest Adventure",
        "year": "1969",
        "runtime": "89 min",
        "genre": "Adventure, Drama, Western",
        "poster": "https://m.media-amazon.com/images/M/MV5BNjNkZTRmZDYtY2QzMy00YWRjLTkxN2UtZjcyMDYzMWI4ODc4XkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "N/A",
        "imdbRating": "5.2"
    },
    "tt10025738": {
        "title": "Avengers: Endgame and the Latest Captain Marvel Outrage!!",
        "year": "2019",
        "runtime": "6 min",
        "genre": "Short, News",
        "poster": "https://m.media-amazon.com/images/M/MV5BZjg2ZTM3OTgtY2ExMS00OGM4LTg3NDEtNjQ0MjJiZDFmMGFkXkEyXkFqcGdeQXVyMDY3OTcyOQ@@._V1_SX300.jpg",
        "plot": "Computing Forever talks about the recent \"Avengers: Infinity War\" - as well as Captain Marvel and how she can help in the upcoming \"Avengers: Endgame\".",
        "imdbRating": "5.9"
    },
    "tt2066998": {
        "title": "The Latest News",
        "year": "1904",
        "runtime": "N/A",
        "genre": "Short",
        "poster": "https://m.media-amazon.com/images/M/MV5BM2RiMGY1ZTgtODQzZC00OWYxLWI0MDctZTFlZWNhYmRiYmYxXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "A man reads a newspaper whose moving letters form 'Bill Bailey has come home'.",
        "imdbRating": "3.5"
    },
    "tt2382904": {
        "title": "The Latest Model",
        "year": "2006",
        "runtime": "2 min",
        "genre": "Animation, Short",
        "poster": "https://m.media-amazon.com/images/M/MV5BNjFkOTA2MzYtNDU1My00MWE0LTg4YjAtNmZiZWMwZjA1NzkyXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "N/A",
        "imdbRating": "6.0"
    },
    "tt1499921": {
        "title": "Comic Relief: The Greatest... and the Latest",
        "year": "2008",
        "runtime": "260 min",
        "genre": "Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTkzMzc5MTc1Nl5BMl5BanBnXkFtZTgwNDI5MzA2MDE@._V1_SX300.jpg",
        "plot": "This collection plays host to the best 20 years of Comic Relief. Join Billy, Whoopi, Robin and the rest of the greatest comedians on Earth as they throw their best stuff at a national disaster.",
        "imdbRating": "7.4"
    },
    "tt3613392": {
        "title": "My Latest 150,000 Cigarettes",
        "year": "2013",
        "runtime": "52 min",
        "genre": "Documentary",
        "poster": "N/A",
        "plot": "The struggle with the tobacco industry, with the help of infotainment and a video journal, authenticity and stylization. Armed with the facts and dressed up as a giant cigarette, the filmmaker heads out into public, to the gates o...",
        "imdbRating": "N/A"
    },
    "tt3750298": {
        "title": "Britain's Latest Warships",
        "year": "1908",
        "runtime": "N/A",
        "genre": "Documentary, Short",
        "poster": "N/A",
        "plot": "N/A",
        "imdbRating": "N/A"
    },
    "tt4162022": {
        "title": "Gertie's Latest Love Affair",
        "year": "1916",
        "runtime": "N/A",
        "genre": "Short, Comedy",
        "poster": "N/A",
        "plot": "N/A",
        "imdbRating": "N/A"
    },
    "tt0471042": {
        "title": "Tower Heist",
        "year": "2011",
        "runtime": "104 min",
        "genre": "Action, Comedy, Crime",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTY1NDQxMTcwOV5BMl5BanBnXkFtZTcwNzMzNTExNg@@._V1_SX300.jpg",
        "plot": "When a group of hard-working guys find out they've fallen victim to their wealthy employer's Ponzi scheme, they conspire to rob his high-rise residence.",
        "imdbRating": "6.2"
    },
    "tt0252503": {
        "title": "Heist",
        "year": "2001",
        "runtime": "109 min",
        "genre": "Action, Crime, Drama",
        "poster": "https://m.media-amazon.com/images/M/MV5BY2M4YWQ5NDAtNjAwZC00NmM2LWJiNWUtOWEwNmE1Mjc5OGMyXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "A career jewel thief finds himself at tense odds with his longtime partner, a crime boss who sends his nephew to keep watch.",
        "imdbRating": "6.5"
    },
    "tt3276924": {
        "title": "Heist",
        "year": "2015",
        "runtime": "93 min",
        "genre": "Action, Crime, Drama",
        "poster": "https://m.media-amazon.com/images/M/MV5BMjEzNTkyMDE3NV5BMl5BanBnXkFtZTgwMTM2MDY4NjE@._V1_SX300.jpg",
        "plot": "A father is without the means to pay for his daughter's medical treatment. As a last resort, he partners with a greedy co-worker to rob a casino. When things go awry they're forced to hijack a city bus.",
        "imdbRating": "6.1"
    },
    "tt5360952": {
        "title": "The Hurricane Heist",
        "year": "2018",
        "runtime": "103 min",
        "genre": "Action, Adventure, Crime",
        "poster": "https://m.media-amazon.com/images/M/MV5BMDg5YzMzZjYtMDI5My00MjdjLTlmZGEtM2E2ZWZlNGRjYzYyXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Thieves attempt a massive heist against the U.S. Treasury as a Category 5 hurricane approaches one of its Mint facilities.",
        "imdbRating": "5.1"
    },
    "tt2923316": {
        "title": "American Heist",
        "year": "2014",
        "runtime": "94 min",
        "genre": "Action, Crime, Drama",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTQ4Mjg2ODQ5Ml5BMl5BanBnXkFtZTgwMTM4OTA3NTE@._V1_SX300.jpg",
        "plot": "James owes his life to his older brother, Frankie after taking the rap for a crime they committed together. While Frankie served time, James worked to turn his life around, got a steady job and began courting his former girlfriend...",
        "imdbRating": "5.0"
    },
    "tt1107860": {
        "title": "The Maiden Heist",
        "year": "2009",
        "runtime": "90 min",
        "genre": "Comedy, Crime",
        "poster": "https://m.media-amazon.com/images/M/MV5BZTgzZjg4NGUtOTZmZi00OGE0LWJiZjctZjNhZjYxYWUxOWM3XkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "A comedy centered on three museum security guards who devise a plan to steal back the artworks to which they have become attached after they are transferred to another museum.",
        "imdbRating": "6.0"
    },
    "tt2308733": {
        "title": "Home Alone: The Holiday Heist",
        "year": "2012",
        "runtime": "87 min",
        "genre": "Comedy, Crime, Family",
        "poster": "https://m.media-amazon.com/images/M/MV5BYWUxNGM0MWUtMGZjNi00ODQwLWFlM2ItMzVlMWFhNDE0MGRiXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Finn Baxter sets up booby traps to catch the ghost of his new home's former occupant, then discovers that he must protect the house and his sister from three bumbling art thieves.",
        "imdbRating": "3.5"
    },
    "tt10948718": {
        "title": "The Heist of the Century",
        "year": "2020",
        "runtime": "114 min",
        "genre": "Action, Biography, Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BMWVlNzdjMjQtZGU1OS00ZjllLTg4NjctMDEzNjA3Nzk5ODFhXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "In 2006, a group of thieves performed what is considered one of the most famous and smart bank heists in the history of Argentina when they rob the Banco Río branch in Acassuso.",
        "imdbRating": "7.1"
    },
    "tt27843798": {
        "title": "Jewel Thief: The Heist Begins",
        "year": "2025",
        "runtime": "116 min",
        "genre": "Action, Adventure, Thriller",
        "poster": "https://m.media-amazon.com/images/M/MV5BOWM5ZGVkNjItZDg0MC00YjIwLTkyNjEtYjdlMGM2Mjc4ODFmXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "A master thief accepts a mission to steal the legendary African Red Sun diamond. What begins as a meticulously planned heist spirals into a dangerous game of double-crosses and shifting loyalties.",
        "imdbRating": "4.1"
    },
    "tt10319486": {
        "title": "Budapest Heist",
        "year": "2020",
        "runtime": "104 min",
        "genre": "Action, Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BNzA3NmI2ZjEtZjZlYi00YzVkLWEzYmYtNmZlYjllMzBjZWY4XkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "After their friend dies in an accident, Marcell, the rich but burnt-out architect and the rest of his loser childhood buddies decide to team up for the last time to fulfill their friend's last wish by smuggling his crappy painting...",
        "imdbRating": "3.8"
    },
    "tt1022603": {
        "title": "500 Days of Summer",
        "year": "2009",
        "runtime": "95 min",
        "genre": "Comedy, Drama, Romance",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTk5MjM4OTU1OV5BMl5BanBnXkFtZTcwODkzNDIzMw@@._V1_SX300.jpg",
        "plot": "After being dumped by the girl he believes to be his soulmate, hopeless romantic Tom Hansen reflects on their relationship to try and figure out where things went wrong and how he can win her back.",
        "imdbRating": "7.6"
    },
    "tt0119345": {
        "title": "I Know What You Did Last Summer",
        "year": "1997",
        "runtime": "101 min",
        "genre": "Horror, Mystery",
        "poster": "https://m.media-amazon.com/images/M/MV5BOGE1MmMxZDMtYzkyYS00N2EzLTgxYWItNWZiN2NmMzZiZTNmXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Four young friends bound by a tragic accident are reunited when they find themselves being stalked by a hook-wielding maniac in their small seaside town.",
        "imdbRating": "5.8"
    },
    "tt5220122": {
        "title": "Hotel Transylvania 3: Summer Vacation",
        "year": "2018",
        "runtime": "97 min",
        "genre": "Animation, Adventure, Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BYzU4MmE4MjEtOTU4NS00ZTZiLTg5NTYtNzE2ZWMyODcyYzFiXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Count Dracula and company participate in a cruise for sea-loving monsters, unaware that their boat is being commandeered by the monster-hating Van Helsing family.",
        "imdbRating": "6.3"
    },
    "tt0374546": {
        "title": "Spring, Summer, Fall, Winter... and Spring",
        "year": "2003",
        "runtime": "103 min",
        "genre": "Drama, Romance",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTI0ODMwOTIxOV5BMl5BanBnXkFtZTcwMzE2NDUyMQ@@._V1_SX300.jpg",
        "plot": "In the midst of the Korean wilderness, a Buddhist master patiently raises a boy while teaching wisdom and compassion through experience and endless exercises.",
        "imdbRating": "8.0"
    },
    "tt2179116": {
        "title": "The Kings of Summer",
        "year": "2013",
        "runtime": "95 min",
        "genre": "Adventure, Comedy, Drama",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTc3ODA1NTI0MV5BMl5BanBnXkFtZTcwOTE4OTUzOQ@@._V1_SX300.jpg",
        "plot": "Three teenage friends, in the ultimate act of independence, decide to spend their summer building a house in the woods and living off the land.",
        "imdbRating": "7.1"
    },
    "tt0130018": {
        "title": "I Still Know What You Did Last Summer",
        "year": "1998",
        "runtime": "100 min",
        "genre": "Horror, Mystery, Thriller",
        "poster": "https://m.media-amazon.com/images/M/MV5BOTA2ZDVlNGMtNDFmZi00YjIzLWJmZGQtNzQwODJkY2YwNGE4XkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "The murderous fisherman with a hook is back to once again stalk the two surviving teens, Julie and Ray, who had left him for dead, as well as cause even more murder and mayhem, this time at a posh island resort.",
        "imdbRating": "4.8"
    },
    "tt0243655": {
        "title": "Wet Hot American Summer",
        "year": "2001",
        "runtime": "97 min",
        "genre": "Comedy, Romance",
        "poster": "https://m.media-amazon.com/images/M/MV5BODUzOTRmMWUtMDZlNS00ZDhiLTg1NDYtOGVjMmM5MmQ3ZmYzXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Set on the last day of camp, in the hot summer of 1981, a group of counselors try to complete their unfinished business before the day ends.",
        "imdbRating": "6.5"
    },
    "tt5774450": {
        "title": "Summer of 84",
        "year": "2018",
        "runtime": "105 min",
        "genre": "Horror, Mystery, Thriller",
        "poster": "https://m.media-amazon.com/images/M/MV5BMzA2OGU4MDMtYjkyNy00ODNlLTlhZTgtNDBkMGFiZjFlMmE0XkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "After suspecting that their police officer neighbor is a serial killer, a group of teenage friends spend their summer spying on him and gathering evidence, but as they get closer to discovering the truth, things get dangerous.",
        "imdbRating": "6.7"
    },
    "tt0162677": {
        "title": "Summer of Sam",
        "year": "1999",
        "runtime": "142 min",
        "genre": "Crime, Drama, Romance",
        "poster": "https://m.media-amazon.com/images/M/MV5BZmI0OTZiNWYtMzhkNS00ZmVhLWIyY2MtZmNkNGE0NjM2ZmYyXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Spike Lee's take on the \"Son of Sam\" murders in New York City during the summer of 1977 centering on the residents of an Italian-American Northeast Bronx neighborhood who live in fear and distrust of one another.",
        "imdbRating": "6.7"
    },
    "tt1474276": {
        "title": "Summer Wars",
        "year": "2009",
        "runtime": "114 min",
        "genre": "Animation, Action, Adventure",
        "poster": "https://m.media-amazon.com/images/M/MV5BNGQ5YzI1NzMtM2EyMi00OTQ2LWJiN2UtYmJkZTJhMTM5NWZlXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "A student tries to fix a problem he accidentally caused in OZ, a digital world, while pretending to be the fiancé of his friend at her grandmother's 90th birthday.",
        "imdbRating": "7.4"
    },
    "tt3416670": {
        "title": "The Independent",
        "year": "2022",
        "runtime": "108 min",
        "genre": "Crime, Mystery, Thriller",
        "poster": "https://m.media-amazon.com/images/M/MV5BMWM3ZWU2YTktZDhjZi00NjliLWFjMTYtN2Q2N2E5OGRjNWYzXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "A young journalist discovers a conspiracy involving a U.S. Presidential candidate that could change the election and the fate of the country.",
        "imdbRating": "5.8"
    },
    "tt0385890": {
        "title": "My Big Fat Independent Movie",
        "year": "2005",
        "runtime": "80 min",
        "genre": "Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTg1NTYyNjUwOV5BMl5BanBnXkFtZTYwMjc0NjM3._V1_SX300.jpg",
        "plot": "\"My Big Fat Independent Movie\" is a spoof along the lines of \"Scary Movie\" and \"Not Another Teen Movie.\" It includes parodies of some of the indie film world's most renowned movies such as \"Memento,\" \"Pulp Fiction,\" \"Magnolia,\" \"M...",
        "imdbRating": "3.2"
    },
    "tt0160403": {
        "title": "The Independent",
        "year": "2000",
        "runtime": "81 min",
        "genre": "Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BZDQ2ZDlkZDgtZDQ3Yy00Mzg4LTg5ODItNjllODViMWI4NmUwXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "A notorious B-movie director tries for a comeback by seeking out the film rights to the life story of a serial killer who wants his biography film to be a musical.",
        "imdbRating": "5.9"
    },
    "tt1274725": {
        "title": "I Need That Record! The Death (or Possible Survival) of the Independent Record Store",
        "year": "2008",
        "runtime": "78 min",
        "genre": "Documentary, Music",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTQxMjY1MDA1M15BMl5BanBnXkFtZTgwMjU3MjA2MDE@._V1_SX300.jpg",
        "plot": "A documentary feature examining why over 3000 independent record stores have closed across the U.S. in the past decade. Many sources all pose threats on the very well being of our favorite record stores. Will these stores die or w...",
        "imdbRating": "6.6"
    },
    "tt0449465": {
        "title": "The 2004 IFP/West Independent Spirit Awards",
        "year": "2004",
        "runtime": "N/A",
        "genre": "Documentary",
        "poster": "https://m.media-amazon.com/images/M/MV5BYTQxNzJmZDUtM2FjOC00OTk2LWEwY2EtODZjNTRmOTE3ZWU5XkEyXkFqcGdeQXVyMDYxMTUwNg@@._V1_SX300.jpg",
        "plot": "N/A",
        "imdbRating": "4.3"
    },
    "tt4284084": {
        "title": "Clapboard Jungle: Surviving the Independent Film Business",
        "year": "2020",
        "runtime": "98 min",
        "genre": "Documentary",
        "poster": "https://m.media-amazon.com/images/M/MV5BNGUxZTU5YzAtYTZjYy00YjAzLTgyZWYtNDBlNzQ0MWU2NTFhXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Following five years in the life and career of an independent filmmaker, supported by dozens of interviews, posing one question: how does an indie filmmaker survive in the current film business?",
        "imdbRating": "6.5"
    },
    "tt0105309": {
        "title": "An Independent Life",
        "year": "1992",
        "runtime": "97 min",
        "genre": "Drama",
        "poster": "https://m.media-amazon.com/images/M/MV5BOTk5NmVlMjQtODJkOC00ZThmLWI5ZTQtYTNmMzJjMzg2YjRhXkEyXkFqcGdeQXVyNzg5OTk2OA@@._V1_SX300.jpg",
        "plot": "Little Valerka has become a real teenager. He discovers love.",
        "imdbRating": "6.5"
    },
    "tt2839540": {
        "title": "Hi-8 (Horror Independent 8)",
        "year": "2013",
        "runtime": "98 min",
        "genre": "Comedy, Horror",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTQzOTA3OTUyNl5BMl5BanBnXkFtZTgwNzg1OTM3MjE@._V1_SX300.jpg",
        "plot": "Segments from eight of the leading indie horror filmmakers including Tim Ritter, Brad Sykes, Donald Farmer, Todd Sheets, Chris Seaver, Ron Bonk, and Marcus Koch. Each director was challenged to go back to their roots, using analog...",
        "imdbRating": "4.5"
    },
    "tt3740498": {
        "title": "IWJ Independent Web Journal: 3.30 Save the Taiwanese Democracy Movement",
        "year": "2014",
        "runtime": "5 min",
        "genre": "News",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTU0MzcxNzk5NV5BMl5BanBnXkFtZTgwODQzMjg4MTE@._V1_SX300.jpg",
        "plot": "A documentary featuring Taiwanese students' great struggle against The Service Trade Agreement between China and Taiwan, 'democracy' as its theme.",
        "imdbRating": "8.4"
    },
    "tt0397380": {
        "title": "D.I.Y. or Die: How to Survive as an Independent Artist",
        "year": "2002",
        "runtime": "55 min",
        "genre": "Documentary",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTg0Njc4OTAwN15BMl5BanBnXkFtZTcwODM3NzEyMQ@@._V1_SX300.jpg",
        "plot": "This documentary features interviews with Ian MacKaye (Fugazi), J Mascis (Dinosaur jr.), John John Jesse (Demonic Erotic painter), Jim Rose (Jim Rose Sideshow), Jim Thirwell (Foetus), Lydia Lunch, Mike Watt (Minutemen), Richard Ke...",
        "imdbRating": "6.6"
    },
    "tt6521876": {
        "title": "Jay and Silent Bob Reboot",
        "year": "2019",
        "runtime": "105 min",
        "genre": "Action, Adventure, Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BY2Y1N2Y0MDAtYTMwZC00Mzc3LWJjMGYtZjliYWQxYmE4ZDdlXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Jay and Silent Bob inadvertently sign away their names and rights to the new Bluntman and Chronic movie. Now they head to Hollywood to stop the film from being made. Along the way Jay discovers that he is a father.",
        "imdbRating": "5.6"
    },
    "tt5639388": {
        "title": "Raaz Reboot",
        "year": "2016",
        "runtime": "128 min",
        "genre": "Horror, Mystery, Thriller",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTUzOTU1MzI5MV5BMl5BanBnXkFtZTgwNDAyNTU5ODE@._V1_SX300.jpg",
        "plot": "The fourth installment of a horror series that explores secrets, mysteries and human frailties.",
        "imdbRating": "4.4"
    },
    "tt3356268": {
        "title": "The Five(ish) Doctors Reboot",
        "year": "2013",
        "runtime": "30 min",
        "genre": "Comedy, Drama",
        "poster": "https://m.media-amazon.com/images/M/MV5BZGZkNTNiYWMtZWI3MC00YTRlLTgzNmQtZWQzM2IxYTY5ODQyXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "With the 50th anniversary of Doctor Who (1963) approaching, former Doctors Peter Davison, Colin Baker and Sylvester McCoy try to sneak onto the set of the anniversary special.",
        "imdbRating": "8.5"
    },
    "tt11111286": {
        "title": "Reboot Camp",
        "year": "2020",
        "runtime": "97 min",
        "genre": "Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BMDZiNWQ1ZTUtMGZiYi00MDA1LTg1NWYtNGMxM2Y2ODY0MGQ4XkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Seymour and Danny team up to document how easy it is to start a fake self-help group and con people. But the Reboot Camp takes on a life of its own, and grows into a full-blown cult.",
        "imdbRating": "4.5"
    },
    "tt0243517": {
        "title": "ReBoot: Daemon Rising",
        "year": "2001",
        "runtime": "85 min",
        "genre": "Action, Animation, Sci-Fi",
        "poster": "https://m.media-amazon.com/images/M/MV5BYzk4Zjg3NzgtNjRlZi00NTZhLTg1M2ItZGRjNWM3NzU4NWViXkEyXkFqcGdeQXVyNDAxMTY3MzY@._V1_SX300.jpg",
        "plot": "The battle between the Mainframers and Supervirus Daemon.",
        "imdbRating": "8.5"
    },
    "tt2090594": {
        "title": "Reboot",
        "year": "2012",
        "runtime": "40 min",
        "genre": "Short, Drama, Thriller",
        "poster": "https://m.media-amazon.com/images/M/MV5BMjMyNjYxMDg2N15BMl5BanBnXkFtZTcwOTM3NzgzNw@@._V1_SX300.jpg",
        "plot": "A female hacker races against time to figure out the code on an iPhone that is glued to her hand.",
        "imdbRating": "3.9"
    },
    "tt0298515": {
        "title": "ReBoot: My Two Bobs",
        "year": "2001",
        "runtime": "90 min",
        "genre": "Animation, Action, Sci-Fi",
        "poster": "https://m.media-amazon.com/images/M/MV5BMjVmY2ZiZGItNDE4Zi00YTY3LTgyZjktZTM5ZWM4ZDUxZjdkXkEyXkFqcGdeQXVyODc0NzgwMDY@._V1_SX300.jpg",
        "plot": "After a battle with the Supervirus Daemon ends, a second Bob appears and no one is sure which Bob is the copy.",
        "imdbRating": "8.4"
    },
    "tt12179904": {
        "title": "Magnum Dopus: The Making of Jay and Silent Bob Reboot",
        "year": "2020",
        "runtime": "99 min",
        "genre": "Documentary",
        "poster": "https://m.media-amazon.com/images/M/MV5BNjk1ZDdkMDktYTA2OS00YjYzLWIwMjEtZmVlMjc0MmFiYWZhXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Behind the scenes and the making of \"Jay and Silent Bob Reboot\"",
        "imdbRating": "6.7"
    },
    "tt6534622": {
        "title": "Mobile Police Patlabor Reboot",
        "year": "2016",
        "runtime": "7 min",
        "genre": "Animation, Short, Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BNmZiZGE1YTMtYmM4Ni00MDFiLWI1MWYtNjM0NWM4NjIxZjQxXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "N/A",
        "imdbRating": "7.2"
    },
    "tt8794030": {
        "title": "Pastor Greg's Reboot - Hope for Christmas",
        "year": "2018",
        "runtime": "45 min",
        "genre": "Comedy",
        "poster": "https://m.media-amazon.com/images/M/MV5BMDYyOGM0NjUtYTJkZS00N2FkLTljZDItOGRmNjAwNmE2ZjYzXkEyXkFqcGdeQXVyMTQ5ODY3NjA@._V1_SX300.jpg",
        "plot": "Trying to win over a skeptical congregation, recovered war veteran turned Pastor, gears up for his first Christmas sermon when chaos ensues.",
        "imdbRating": "4.4"
    },
    "tt6494358": {
        "title": "Clive Davis: The Soundtrack of Our Lives",
        "year": "2017",
        "runtime": "123 min",
        "genre": "Documentary",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTY1MzczMDk2Nl5BMl5BanBnXkFtZTgwMzI0Njg2MzI@._V1_SX300.jpg",
        "plot": "A look at the life and work of music producer, Clive Davis.",
        "imdbRating": "7.5"
    },
    "tt1941657": {
        "title": "Soundtrack",
        "year": "2011",
        "runtime": "132 min",
        "genre": "Comedy, Drama, Musical",
        "poster": "https://m.media-amazon.com/images/M/MV5BMDk4MWQ1MGItZWQzNS00MThjLWIwOGItNTQwOTA5Mjc1ZjVmXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Loud music, substance and alcohol abuse wreck the life and career of a talented music composer.",
        "imdbRating": "7.1"
    },
    "tt14452174": {
        "title": "Soundtrack to a Coup d'Etat",
        "year": "2024",
        "runtime": "150 min",
        "genre": "Documentary",
        "poster": "https://m.media-amazon.com/images/M/MV5BOWIzNmIxYTUtMTdiMi00Zjk2LWJlYjktMzA5ZTA3YTExY2VkXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "Jazz and decolonization are entwined in this historical rollercoaster that rewrites the Cold War episode that led musicians Abbey Lincoln and Max Roach to crash the UN Security Council in protest against the murder of Patrice Lumu...",
        "imdbRating": "8.1"
    },
    "tt1358885": {
        "title": "Soundtrack for a Revolution",
        "year": "2009",
        "runtime": "82 min",
        "genre": "Documentary, History, Music",
        "poster": "https://m.media-amazon.com/images/M/MV5BNzc0Mzc3NTMxNV5BMl5BanBnXkFtZTcwMDI0Mjg1Mw@@._V1_SX300.jpg",
        "plot": "A fresh and exhilarating take on one of the most important social movements in American history, Soundtrack for a Revolution explores the civil rights struggle through the powerful and stirring songs that inspired a generation.",
        "imdbRating": "7.5"
    },
    "tt3332372": {
        "title": "Soundtrack",
        "year": "2017",
        "runtime": "112 min",
        "genre": "Drama",
        "poster": "https://m.media-amazon.com/images/M/MV5BYzJjOTk0ZDktNDBkOC00ZmJhLWIyN2YtNDg2OTU0YTNjNTBiXkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "The Soundtrack of a life. Cris ( Selton Mello) , a young artist still trying to find his place on the tough world of arts, gets from Brazilian Government special permit to stay a month in an isolated international research station...",
        "imdbRating": "6.9"
    },
    "tt3108448": {
        "title": "Soundtrack to Sixteen",
        "year": "2020",
        "runtime": "85 min",
        "genre": "Comedy, Romance",
        "poster": "https://m.media-amazon.com/images/M/MV5BNTBkODBlMzctY2RjYS00MDdlLWEyZjQtNmNkNDZiNGYwMzM2XkEyXkFqcGc@._V1_SX300.jpg",
        "plot": "A coming of age story of a boy and girl growing up in London in the noughties, dealing with the everyday insecurities that make your world implode at sixteen.",
        "imdbRating": "5.8"
    },
    "tt3606298": {
        "title": "Industrial Soundtrack for the Urban Decay",
        "year": "2015",
        "runtime": "52 min",
        "genre": "Documentary, History, Music",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTQzNTk5ODM2OV5BMl5BanBnXkFtZTgwNTY3NjI1MzE@._V1_SX300.jpg",
        "plot": "Industrial Soundtrack For The Urban Decay traces the origins of Industrial music, taking you on a journey through the crumbling industrial cities of Europe to America's thriving avant-garde scene.",
        "imdbRating": "7.1"
    },
    "tt0470161": {
        "title": "Soundtrack to War",
        "year": "2005",
        "runtime": "94 min",
        "genre": "Documentary",
        "poster": "https://m.media-amazon.com/images/M/MV5BMjA3OTAwMzk2OV5BMl5BanBnXkFtZTcwNTEyODA0MQ@@._V1_SX300.jpg",
        "plot": "A lone Documentary filmmaker ventures into Iraq, to see firsthand how music plays a part in the Army's life inside of the biggest conflict since Vietnam.",
        "imdbRating": "7.4"
    },
    "tt12531586": {
        "title": "Jaydub Prince Of Da County-Twerk Sum soundtrack for P-Valley",
        "year": "2020",
        "runtime": "N/A",
        "genre": "N/A",
        "poster": "https://m.media-amazon.com/images/M/MV5BNjYzYWU3ZGMtYWY5Yy00MmM5LWE2MjUtMDdhNGRkYmRlZWM0XkEyXkFqcGdeQXVyMTIwNzQ5MTM0._V1_SX300.jpg",
        "plot": "N/A",
        "imdbRating": "8.4"
    },
    "tt1592890": {
        "title": "Komeda: A Soundtrack for a Life",
        "year": "2010",
        "runtime": "52 min",
        "genre": "Documentary",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTA3NTQxNTcxNDVeQTJeQWpwZ15BbWU3MDg1NTYwMTc@._V1_SX300.jpg",
        "plot": "Krzysztof Komeda was a jazz pianist and film composer. With compositions like the lullaby for Rosemary's Baby (1968) by Roman Polanski, Komeda succeeded in writing his own chapter in the history of soundtracks. This documentary fo...",
        "imdbRating": "6.4"
    }
}

export default backupMovies;