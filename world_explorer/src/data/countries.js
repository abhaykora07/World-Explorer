export const COUNTRIES = [
  {
    id: "india",
    name: "India",
    continent: "Asia",
    tagline: "Spiritual chaos, colors, and contrasts.",
    description:
      "India is a vast country of ancient temples, buzzing cities, snow-clad mountains, and golden beaches. Every region feels like its own world with unique languages, food, and culture.",
    places: [
      {
        id: "agra",
        name: "Agra & Taj Mahal",
        type: "Heritage",
        rating: 4.9,
        famousFor: "The Taj Mahal, a marble mausoleum and symbol of love.",
        description:
          "Agra is home to the Taj Mahal, one of the New Seven Wonders of the World. Sunrise views over the reflecting pool, intricate marble inlay work, and the nearby Agra Fort make it one of India’s most iconic destinations.",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/1024px-Taj_Mahal_%28Edited%29.jpeg", // Taj Mahal front view
      },
      {
        id: "mumbai",
        name: "Mumbai (Marine Drive)",
        type: "Cities",
        rating: 4.5,
        famousFor: "Marine Drive, Bollywood, street food, and sea-facing skyline.",
        description:
          "Mumbai is India’s financial and entertainment capital. A night walk along Marine Drive’s curved seafront, with traffic lights and waves crashing beside you, is the city’s signature experience.",
        image:
          "https://thumbs.dreamstime.com/b/view-mumbai-marine-drive-india-view-mumbai-marine-drive-maharashtra-india-111036992.jpg", // Marine Drive / sea-facing road
      },
      {
        id: "goa",
        name: "Goa Beaches",
        type: "Beaches",
        rating: 4.7,
        famousFor: "Golden beaches, shacks, water sports, and nightlife.",
        description:
          "Goa is India’s beach playground. Chill at beach shacks in North Goa, explore quieter coves in South Goa, try water sports, and watch the sun sink into the Arabian Sea.",
        image:
          "https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg", // sandy tropical beach
      },
      {
        id: "manali",
        name: "Manali (Himalayan Snow)",
        type: "Mountains",
        rating: 4.6,
        famousFor: "Snowy peaks, rivers, and adventure sports.",
        description:
          "Manali is a Himalayan hill station surrounded by pine forests, snowy mountains, and rivers. In winter it turns into a white wonderland, perfect for snow play, cable cars, and cozy cafés.",
        image:
          "https://www.tripstorz.com/_astro/houses-surrounded-by-green-trees-in-manali-during-daytime.DAktkgeM_90jep.jpg", // snowy mountains
      },
      {
        id: "jaipur",
        name: "Jaipur (Pink City)",
        type: "Heritage",
        rating: 4.4,
        famousFor: "Forts, palaces, and royal Rajasthani architecture.",
        description:
          "Jaipur, the Pink City, is known for Amer Fort, Hawa Mahal, and traditional bazaars. Its carved sandstone facades and royal history make it one of India’s most photogenic cities.",
        image:
          "https://media.istockphoto.com/id/1398087835/photo/pink-palace-hawa-mahal-jaipur-india-beautiful-sunset-view.jpg?s=612x612&w=0&k=20&c=S8X6bk4Mdp0xu624dFZCHfobotdwdIp7K1FEQJV6hkI=",
      },
    ],
  },
  {
    id: "japan",
    name: "Japan",
    continent: "Asia",
    tagline: "Where tradition meets futuristic cities.",
    description:
      "Japan blends ancient temples, neon-lit districts, bullet trains, and peaceful nature. Each season offers a different mood, from cherry blossoms to snow-covered villages.",
    places: [
      {
        id: "tokyo",
        name: "Tokyo",
        type: "Cities",
        rating: 4.8,
        famousFor: "Skyscrapers, anime culture, and food.",
        description:
          "Tokyo is a massive metropolis packed with high-tech districts, ramen shops, shrines, and nightlife. Visit Shibuya crossing, Akihabara, and Asakusa in one trip.",
        image:
          "https://images.pexels.com/photos/373290/pexels-photo-373290.jpeg",
      },
      {
        id: "kyoto",
        name: "Kyoto",
        type: "Heritage",
        rating: 4.9,
        famousFor: "Temples, shrines, and tea houses.",
        description:
          "Kyoto preserves the spirit of old Japan with quiet streets, wooden houses, and hundreds of temples. Fushimi Inari’s red gates and Arashiyama bamboo grove are iconic.",
        image:
          "https://media.istockphoto.com/id/1390815938/photo/tokyo-city-in-japan.jpg?s=612x612&w=0&k=20&c=VHiC3TlbXkb-Yf6WUYjh825Y0nGMCTkNUa9j8X8rVfY=",
      },
      {
        id: "fuji",
        name: "Mount Fuji",
        type: "Mountains",
        rating: 4.7,
        famousFor: "Iconic volcano and sunrise views.",
        description:
          "Mount Fuji is Japan’s tallest peak and a sacred symbol. Stay around the Fuji Five Lakes area for epic reflections of the mountain in crystal-clear water.",
        image:
          "https://www.wamazing.com/media/wp-content/uploads/sites/7/2023/06/fujisantrivia_pixta_77370238_L.jpg.webp",
      },
    ],
  },
  {
    id: "france",
    name: "France",
    continent: "Europe",
    tagline: "Romance, art, and café-lined streets.",
    description:
      "France is known for its charming cities, lavender fields, wine regions, and iconic landmarks. It’s a dream for art lovers, foodies, and road-trip fans.",
    places: [
      {
        id: "paris",
        name: "Paris",
        type: "Cities",
        rating: 4.8,
        famousFor: "Eiffel Tower, museums, and cafés.",
        description:
          "Paris is the city of lights and art. Climb the Eiffel Tower, walk along the Seine, visit the Louvre, and spend long evenings at corner cafés.",
        image:
          "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg",
      },
      {
        id: "nice",
        name: "Nice",
        type: "Beaches",
        rating: 4.5,
        famousFor: "French Riviera coastline.",
        description:
          "Nice is a seaside city on the French Riviera with blue waters, a long promenade, and easy access to Monaco and Cannes.",
        image:
          "https://myprivateparis.com/wp-content/uploads/2024/11/constantin-QRXxMSin654-unsplash-1024x768.jpg",
      },
      {
        id: "chamonix",
        name: "Chamonix",
        type: "Mountains",
        rating: 4.6,
        famousFor: "Skiing and Mont Blanc.",
        description:
          "Chamonix is a legendary mountain town in the French Alps at the base of Mont Blanc. Think cable cars, glaciers, and extreme sports.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
    ],
  },
  {
    id: "italy",
    name: "Italy",
    continent: "Europe",
    tagline: "History, pasta, and coastal beauty.",
    description:
      "Italy is full of ancient ruins, art-filled cities, and dramatic coastlines. It’s one of the world’s most romantic and delicious destinations.",
    places: [
      {
        id: "rome",
        name: "Rome",
        type: "Heritage",
        rating: 4.8,
        famousFor: "Colosseum, Vatican, and ruins.",
        description:
          "Rome is an open-air museum with the Colosseum, Roman Forum, Trevi Fountain, and Vatican City. Every corner feels like a movie set.",
        image:
          "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg",
      },
      {
        id: "venice",
        name: "Venice",
        type: "Cities",
        rating: 4.6,
        famousFor: "Canals and gondolas.",
        description:
          "Venice is a floating city built on canals. Ride a gondola, get lost in narrow lanes, and watch the sunset at St. Mark’s Square.",
        image:
          "https://images.pexels.com/photos/208701/pexels-photo-208701.jpeg",
      },
      {
        id: "amalfi",
        name: "Amalfi Coast",
        type: "Beaches",
        rating: 4.7,
        famousFor: "Cliffside villages and sea views.",
        description:
          "The Amalfi Coast has colorful villages hanging off steep cliffs, turquoise water, and lemon groves. Positano and Amalfi are insanely photogenic.",
        image:
          "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg",
      },
    ],
  },
  {
    id: "spain",
    name: "Spain",
    continent: "Europe",
    tagline: "Tapas, festivals, and sunny plazas.",
    description:
      "Spain is known for its relaxed lifestyle, historic cities, island beaches, and incredible food from tapas to paella.",
    places: [
      {
        id: "barcelona",
        name: "Barcelona",
        type: "Cities",
        rating: 4.7,
        famousFor: "Gaudí architecture and beaches.",
        description:
          "Barcelona mixes city and sea, with Sagrada Familia, Park Güell, and a long urban beachfront. It’s creative, colorful, and always buzzing.",
        image:
          "https://images.pexels.com/photos/1388030/pexels-photo-1388030.jpeg",
      },
      {
        id: "madrid",
        name: "Madrid",
        type: "Cities",
        rating: 4.5,
        famousFor: "Museums and nightlife.",
        description:
          "Madrid has grand boulevards, royal palaces, and art museums like the Prado. Nights stretch late with tapas bars and lively plazas.",
        image:
          "https://images.pexels.com/photos/1796715/pexels-photo-1796715.jpeg",
      },
      {
        id: "ibiza",
        name: "Ibiza",
        type: "Beaches",
        rating: 4.4,
        famousFor: "Party scene and coves.",
        description:
          "Ibiza is famous for its clubs, but also has quiet coves with crystal-clear water and relaxed beach villages.",
        image:
          "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg",
      },
    ],
  },
  {
    id: "switzerland",
    name: "Switzerland",
    continent: "Europe",
    tagline: "Perfect mountains, lakes, and trains.",
    description:
      "Switzerland feels like a postcard with snow peaks, emerald lakes, and clean, efficient cities connected by scenic trains.",
    places: [
      {
        id: "zermatt",
        name: "Zermatt",
        type: "Mountains",
        rating: 4.9,
        famousFor: "Matterhorn and skiing.",
        description:
          "Zermatt is a car-free alpine village right under the Matterhorn. It’s a paradise for hikers, skiers, and photographers.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
      {
        id: "lucerne",
        name: "Lucerne",
        type: "Cities",
        rating: 4.6,
        famousFor: "Lake and medieval bridges.",
        description:
          "Lucerne sits by a serene lake with a backdrop of mountains. Walk the Chapel Bridge and take boat rides across the water.",
        image:
          "https://images.pexels.com/photos/460680/pexels-photo-460680.jpeg",
      },
      {
        id: "interlaken",
        name: "Interlaken",
        type: "Nature",
        rating: 4.8,
        famousFor: "Adventure sports and lakes.",
        description:
          "Interlaken is a hub for skydiving, paragliding, and hiking between two lakes, with Jungfrau mountain towering nearby.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
    ],
  },
  {
    id: "greece",
    name: "Greece",
    continent: "Europe",
    tagline: "Islands, ruins, and blue domes.",
    description:
      "Greece offers ancient ruins, sun-drenched islands, and white-washed villages overlooking deep blue seas.",
    places: [
      {
        id: "santorini",
        name: "Santorini",
        type: "Beaches",
        rating: 4.8,
        famousFor: "Sunsets and cliffside houses.",
        description:
          "Santorini is a volcanic island with white houses and blue domes perched on dramatic cliffs. Sunsets here are legendary.",
        image:
          "https://media.istockphoto.com/id/475124388/photo/white-church-in-oia-town-on-santorini-island-in-greece.jpg?s=612x612&w=0&k=20&c=_0Hy2MgqVTE2qCtyU8-0_zTZSnib7cCSmp2y2T9Mrw4=",
      },
      {
        id: "athens",
        name: "Athens",
        type: "Heritage",
        rating: 4.5,
        famousFor: "Acropolis and ancient history.",
        description:
          "Athens combines modern chaos with ancient ruins. Climb up to the Acropolis and see the Parthenon glowing at night.",
        image:
          "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg",
      },
      {
        id: "mykonos",
        name: "Mykonos",
        type: "Beaches",
        rating: 4.4,
        famousFor: "Beaches and nightlife.",
        description:
          "Mykonos is known for its beach clubs, windmills, and pretty alleys. Great if you want island parties plus Cycladic charm.",
        image:
          "https://media.cntraveller.com/photos/65cdf53141d3b66d07be41c7/master/w_1600%2Cc_limit/Paraga%2520mykonos%2520beach-GettyImages-1213729788.jpeg",
      },
    ],
  },
  {
    id: "uk",
    name: "United Kingdom",
    continent: "Europe",
    tagline: "Castles, pubs, and moody skies.",
    description:
      "The UK mixes big cities, medieval towns, and rolling countryside. Expect history everywhere, plus tea and football.",
    places: [
      {
        id: "london",
        name: "London",
        type: "Cities",
        rating: 4.7,
        famousFor: "Landmarks and museums.",
        description:
          "London has the Thames, Big Ben, Tower Bridge, huge parks, and free museums. Each neighborhood feels different, from Camden to Notting Hill.",
        image:
          "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg",
      },
      {
        id: "edinburgh",
        name: "Edinburgh",
        type: "Heritage",
        rating: 4.6,
        famousFor: "Castle and old town.",
        description:
          "Edinburgh’s old town is dramatic, with a castle on a hill and stone streets. Climb Arthur’s Seat for views over the city.",
        image:
          "https://images.pexels.com/photos/672532/pexels-photo-672532.jpeg",
      },
      {
        id: "lake-district",
        name: "Lake District",
        type: "Nature",
        rating: 4.5,
        famousFor: "Lakes and hiking.",
        description:
          "The Lake District is full of green hills, tranquil lakes, and tiny villages. Ideal for slow walks and cozy pubs.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
    ],
  },
  {
    id: "germany",
    name: "Germany",
    continent: "Europe",
    tagline: "Castles, beer gardens, and forests.",
    description:
      "Germany has picture-perfect villages, modern cities, and autumn forests full of fairy-tale castles.",
    places: [
      {
        id: "berlin",
        name: "Berlin",
        type: "Cities",
        rating: 4.6,
        famousFor: "History and nightlife.",
        description:
          "Berlin mixes street art, history, and nightlife. Visit the Berlin Wall, Brandenburg Gate, and relaxed cafés all over the city.",
        image:
          "https://images.pexels.com/photos/462119/pexels-photo-462119.jpeg",
      },
      {
        id: "neuschwanstein",
        name: "Neuschwanstein Castle",
        type: "Heritage",
        rating: 4.7,
        famousFor: "Fairy tale castle.",
        description:
          "Neuschwanstein Castle looks like something Disney would design. It’s perched above forests and lakes in Bavaria.",
        image:
          "https://images.pexels.com/photos/219028/pexels-photo-219028.jpeg",
      },
      {
        id: "black-forest",
        name: "Black Forest",
        type: "Nature",
        rating: 4.4,
        famousFor: "Dense woods and villages.",
        description:
          "The Black Forest is filled with hiking trails, waterfalls, and traditional German villages with cuckoo clocks.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
    ],
  },
  {
    id: "netherlands",
    name: "Netherlands",
    continent: "Europe",
    tagline: "Canals, bikes, and tulips.",
    description:
      "The Netherlands is flat, bike-friendly, and scenic, with canals in cities and flower fields in spring.",
    places: [
      {
        id: "amsterdam",
        name: "Amsterdam",
        type: "Cities",
        rating: 4.6,
        famousFor: "Canals and museums.",
        description:
          "Amsterdam has narrow houses, canals, and bike lanes everywhere. Visit the Van Gogh Museum and Anne Frank House.",
        image:
          "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg",
      },
      {
        id: "giethoorn",
        name: "Giethoorn",
        type: "Nature",
        rating: 4.5,
        famousFor: "Village with canals instead of roads.",
        description:
          "Giethoorn is a quiet village where boats replace cars. Thatched-roof houses and small bridges make it super photogenic.",
        image:
          "https://images.pexels.com/photos/221457/pexels-photo-221457.jpeg",
      },
      {
        id: "keukenhof",
        name: "Keukenhof Gardens",
        type: "Nature",
        rating: 4.7,
        famousFor: "Tulip fields.",
        description:
          "Keukenhof is a huge flower garden open in spring, with endless tulips in different colors and patterns.",
        image:
          "https://images.pexels.com/photos/36717/amsterdam-netherlands-holland-flowers.jpg",
      },
    ],
  },
  {
    id: "norway",
    name: "Norway",
    continent: "Europe",
    tagline: "Fjords, northern lights, and long hikes.",
    description:
      "Norway is pure nature: dramatic fjords, snowy mountains, and tiny fishing villages along the coast.",
    places: [
      {
        id: "lofoten",
        name: "Lofoten Islands",
        type: "Nature",
        rating: 4.9,
        famousFor: "Jagged mountains and fishing cabins.",
        description:
          "Lofoten has mountains that rise straight from the sea, colorful cabins, and some of the best Arctic scenery in the world.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
      {
        id: "geiranger",
        name: "Geirangerfjord",
        type: "Nature",
        rating: 4.8,
        famousFor: "Fjord views and waterfalls.",
        description:
          "Geirangerfjord is a UNESCO-listed fjord with steep cliffs, waterfalls, and tiny farms clinging to the slopes.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
      {
        id: "trolltunga",
        name: "Trolltunga",
        type: "Mountains",
        rating: 4.7,
        famousFor: "Cliff hike and viewpoints.",
        description:
          "Trolltunga is a rock ledge hanging above a lake. The hike is long but the view looks insane in photos.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
    ],
  },
  {
    id: "portugal",
    name: "Portugal",
    continent: "Europe",
    tagline: "Coastal towns and pastel buildings.",
    description:
      "Portugal has colorful cities, ocean cliffs, and a chilled Atlantic vibe. Food is simple but delicious.",
    places: [
      {
        id: "lisbon",
        name: "Lisbon",
        type: "Cities",
        rating: 4.6,
        famousFor: "Hills, trams, and views.",
        description:
          "Lisbon is built on hills with viewpoints, tile-covered buildings, and yellow trams rattling through narrow streets.",
        image:
          "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg",
      },
      {
        id: "porto",
        name: "Porto",
        type: "Cities",
        rating: 4.5,
        famousFor: "Riverfront and wine.",
        description:
          "Porto has a steep riverside old town and cellars full of port wine across the river in Vila Nova de Gaia.",
        image:
          "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg",
      },
      {
        id: "algarve",
        name: "Algarve",
        type: "Beaches",
        rating: 4.7,
        famousFor: "Cliffs and beaches.",
        description:
          "The Algarve’s coastline has golden beaches, rock arches, and sea caves. Great for surfing and road trips.",
        image:
          "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg",
      },
    ],
  },
  {
    id: "australia",
    name: "Australia",
    continent: "Australia",
    tagline: "Surf coasts, reefs, and deserts.",
    description:
      "Australia is huge: coral reefs, surf beaches, outback deserts, and relaxed cities with great coffee.",
    places: [
      {
        id: "sydney",
        name: "Sydney",
        type: "Cities",
        rating: 4.7,
        famousFor: "Opera House and harbour.",
        description:
          "Sydney’s skyline curves around a sparkling harbor. Climb the Harbour Bridge, take ferries, and hang out at Bondi Beach.",
        image:
          "https://images.pexels.com/photos/2193300/pexels-photo-2193300.jpeg",
      },
      {
        id: "great-barrier",
        name: "Great Barrier Reef",
        type: "Nature",
        rating: 4.8,
        famousFor: "Coral reef and diving.",
        description:
          "The Great Barrier Reef is the world’s largest coral system. Snorkel or dive to see colorful fish and coral gardens.",
        image:
          "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg",
      },
      {
        id: "melbourne",
        name: "Melbourne",
        type: "Cities",
        rating: 4.6,
        famousFor: "Cafés and laneways.",
        description:
          "Melbourne is known for coffee culture, street art, and sports. Its laneways are packed with tiny bars and cafés.",
        image:
          "https://images.pexels.com/photos/2193300/pexels-photo-2193300.jpeg",
      },
    ],
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    continent: "Oceania",
    tagline: "Middle-earth landscapes and wild roads.",
    description:
      "New Zealand is a road-trip paradise with fjords, mountains, lakes, and tiny towns. Nature feels very close here.",
    places: [
      {
        id: "queenstown",
        name: "Queenstown",
        type: "Mountains",
        rating: 4.9,
        famousFor: "Adventure sports and lakes.",
        description:
          "Queenstown is an adventure capital with bungee jumping, skiing, and boat rides on Lake Wakatipu surrounded by peaks.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
      {
        id: "milford",
        name: "Milford Sound",
        type: "Nature",
        rating: 4.9,
        famousFor: "Fjords and waterfalls.",
        description:
          "Milford Sound is a deep fjord with towering cliffs and constant waterfalls. Best explored on a cruise in moody weather.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
      {
        id: "hobbiton",
        name: "Hobbiton",
        type: "Heritage",
        rating: 4.7,
        famousFor: "Movie set from LOTR.",
        description:
          "Hobbiton is the film set from The Lord of the Rings and The Hobbit, with round doors and green hills.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
    ],
  },
  {
    id: "usa",
    name: "United States",
    continent: "North America",
    tagline: "National parks and mega cities.",
    description:
      "The USA has everything: huge cities, massive national parks, beaches, deserts, and snowy mountains.",
    places: [
      {
        id: "nyc",
        name: "New York City",
        type: "Cities",
        rating: 4.8,
        famousFor: "Skyscrapers and culture.",
        description:
          "New York has Times Square, Central Park, Broadway, and a skyline full of skyscrapers. It feels like the center of the world.",
        image:
          "https://images.pexels.com/photos/374710/pexels-photo-374710.jpeg",
      },
      {
        id: "grand-canyon",
        name: "Grand Canyon",
        type: "Nature",
        rating: 4.8,
        famousFor: "Layers of rock and canyon views.",
        description:
          "The Grand Canyon is a vast landscape carved by the Colorado River. Sunrise and sunset bring out unreal colors.",
        image:
          "https://images.pexels.com/photos/532801/pexels-photo-532801.jpeg",
      },
      {
        id: "yosemite",
        name: "Yosemite",
        type: "Mountains",
        rating: 4.7,
        famousFor: "Granite cliffs and waterfalls.",
        description:
          "Yosemite National Park has giant granite walls, waterfalls, and giant sequoia trees. Half Dome and El Capitan are iconic climbs.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
      {
        id: "miami",
        name: "Miami Beach",
        type: "Beaches",
        rating: 4.4,
        famousFor: "Beachfront and nightlife.",
        description:
          "Miami Beach offers art deco buildings, palm trees, warm water, and a party-heavy nightlife scene.",
        image:
          "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg",
      },
    ],
  },
  {
    id: "canada",
    name: "Canada",
    continent: "North America",
    tagline: "Lakes, forests, and friendly cities.",
    description:
      "Canada is full of wilderness: endless forests, lakes, mountains, and chilled-out cities by the water.",
    places: [
      {
        id: "banff",
        name: "Banff National Park",
        type: "Mountains",
        rating: 4.9,
        famousFor: "Turquoise lakes and peaks.",
        description:
          "Banff has bright blue lakes like Lake Louise, surrounded by jagged peaks. It’s one of the most beautiful mountain areas on earth.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
      {
        id: "toronto",
        name: "Toronto",
        type: "Cities",
        rating: 4.4,
        famousFor: "CN Tower and multicultural vibe.",
        description:
          "Toronto is a diverse, modern city on Lake Ontario with a skyline topped by the CN Tower.",
        image:
          "https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg",
      },
      {
        id: "niagara",
        name: "Niagara Falls",
        type: "Nature",
        rating: 4.7,
        famousFor: "Powerful waterfalls.",
        description:
          "Niagara Falls sits on the US–Canada border and throws out massive amounts of water every second. Boat rides get you close.",
        image:
          "https://images.pexels.com/photos/462162/pexels-photo-462162.jpeg",
      },
    ],
  },
  {
    id: "mexico",
    name: "Mexico",
    continent: "North America",
    tagline: "Beaches, ruins, and spicy food.",
    description:
      "Mexico combines jungle-covered temples, Caribbean beaches, and cities full of color and flavor.",
    places: [
      {
        id: "cancun",
        name: "Cancún",
        type: "Beaches",
        rating: 4.6,
        famousFor: "Resorts and blue water.",
        description:
          "Cancún has white-sand beaches and clear turquoise water, with easy access to islands like Isla Mujeres.",
        image:
          "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg",
      },
      {
        id: "chichen-itza",
        name: "Chichén Itzá",
        type: "Heritage",
        rating: 4.7,
        famousFor: "Mayan pyramid.",
        description:
          "Chichén Itzá is a huge Mayan archaeological site with an instantly recognizable pyramid rising from the jungle.",
        image:
          "https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg",
      },
      {
        id: "mexico-city",
        name: "Mexico City",
        type: "Cities",
        rating: 4.5,
        famousFor: "Food and culture.",
        description:
          "Mexico City is a megacity with museums, parks, street tacos, and historic neighborhoods like Coyoacán.",
        image:
          "https://images.pexels.com/photos/158652/mexico-city-city-urban-architecture-158652.jpeg",
      },
    ],
  },
  {
    id: "brazil",
    name: "Brazil",
    continent: "South America",
    tagline: "Rhythms, rainforests, and legendary beaches.",
    description:
      "Brazil is full of life: from the Amazon rainforest to Rio’s beaches and world-famous carnival.",
    places: [
      {
        id: "rio",
        name: "Rio de Janeiro",
        type: "Beaches",
        rating: 4.7,
        famousFor: "Copacabana and Christ statue.",
        description:
          "Rio combines beaches, jungle-covered hills, and huge Christ the Redeemer statue overlooking the city.",
        image:
          "https://images.pexels.com/photos/2868242/pexels-photo-2868242.jpeg",
      },
      {
        id: "iguazu",
        name: "Iguazu Falls",
        type: "Nature",
        rating: 4.9,
        famousFor: "Huge waterfall system.",
        description:
          "Iguazu Falls straddle Brazil and Argentina, with walkways bringing you extremely close to the roaring water.",
        image:
          "https://images.pexels.com/photos/462162/pexels-photo-462162.jpeg",
      },
      {
        id: "amazon",
        name: "Amazon Rainforest",
        type: "Nature",
        rating: 4.8,
        famousFor: "Rainforest and river.",
        description:
          "The Amazon is the largest rainforest on Earth. Boat trips and jungle lodges let you see wildlife and river life.",
        image:
          "https://images.pexels.com/photos/769116/pexels-photo-769116.jpeg",
      },
    ],
  },
  {
    id: "egypt",
    name: "Egypt",
    continent: "Africa",
    tagline: "Pyramids, deserts, and Nile legends.",
    description:
      "Egypt is home to ancient wonders, desert landscapes, and the life-giving Nile river flowing through it all.",
    places: [
      {
        id: "giza",
        name: "Pyramids of Giza",
        type: "Heritage",
        rating: 4.7,
        famousFor: "Pyramids and Sphinx.",
        description:
          "The Pyramids of Giza rise from the desert just outside Cairo. They’re thousands of years old and still full of mystery.",
        image:
          "https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg",
      },
      {
        id: "hurghada",
        name: "Hurghada",
        type: "Beaches",
        rating: 4.4,
        famousFor: "Red Sea resorts.",
        description:
          "Hurghada is a Red Sea town known for diving, snorkeling, and clear water full of coral and fish.",
        image:
          "https://images.pexels.com/photos/462216/pexels-photo-462216.jpeg",
      },
      {
        id: "luxor",
        name: "Luxor",
        type: "Heritage",
        rating: 4.6,
        famousFor: "Temples and tombs.",
        description:
          "Luxor has massive temples and tombs along the Nile, including the Valley of the Kings and Karnak Temple.",
        image:
          "https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg",
      },
    ],
  },
  {
    id: "nepal",
    name: "Nepal",
    continent: "Asia",
    tagline: "Himalayan peaks and peaceful temples.",
    description:
      "Nepal is a small country with some of the highest mountains on Earth and a warm, welcoming culture.",
    places: [
      {
        id: "kathmandu",
        name: "Kathmandu",
        type: "Cities",
        rating: 4.3,
        famousFor: "Temples and chaotic streets.",
        description:
          "Kathmandu’s old squares are filled with temples, shrines, and markets. It’s busy, spiritual, and full of color.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
      {
        id: "pokhara",
        name: "Pokhara",
        type: "Nature",
        rating: 4.6,
        famousFor: "Lakes and mountain views.",
        description:
          "Pokhara is a lakeside town with views of the Annapurna range. It’s calm, with cafés, boats, and treks starting nearby.",
        image:
          "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      },
      {
        id: "everest",
        name: "Everest Region",
        type: "Mountains",
        rating: 4.9,
        famousFor: "World’s highest peaks.",
        description:
          "The Everest region offers trekking routes past Sherpa villages and viewpoints like Kala Patthar, with Everest towering above.",
        image:
          "https://images.pexels.com/photos/1467541/pexels-photo-1467541.jpeg",
      },
    ],
  },
];
