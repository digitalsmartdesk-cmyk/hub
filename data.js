// Hub data: tabs, people, brands, socials, emails, domains. Edit here to add links.
const HUB = {
  tabs: [
    { id: "brands",    label: "GrowthOriginator", color: "#2B6F41" },
    { id: "author",    label: "Author", color: "#8A3FA0" },
    { id: "vikas",     label: "Vikas Gupta", color: "#1F5FA8" },
    { id: "music",     label: "Music", color: "#B02A55" },
    { id: "education", label: "Education", color: "#B4531A" },
    { id: "directory", label: "Directory", color: "#0B7A83" },
    { id: "private",   label: "Private", color: "#4B4FC0" }
  ],
  palette: ["#2B6F41","#1F5FA8","#B4531A","#8A3FA0","#B02A55","#0B7A83","#8A6A00","#4B4FC0","#A33A2E","#3F6B12"],
  tabPeople: { author: ["yatendra", "anant"], vikas: ["vikas"], music: ["shloka", "soulvani"] },
  people: {
    yatendra: {
      name: "Yatendra Chandra", initials: "YC", domain: "yatendrachandra.in",
      websites: [
        { name: "Solitude Ink", url: "https://solitudeink.yatendrachandra.in/", domain: "solitudeink.yatendrachandra.in" },
        { name: "TSOHC", url: "https://tsohc.yatendrachandra.in/", domain: "tsohc.yatendrachandra.in" },
        { name: "WOI", url: "https://woi.yatendrachandra.in/", domain: "woi.yatendrachandra.in" },
        { name: "Mansi", url: "https://mansi.yatendrachandra.in/", domain: "mansi.yatendrachandra.in" },
        { name: "Home", url: "https://home.yatendrachandra.in/", domain: "home.yatendrachandra.in" }
      ],
      social: [ { name: "Yatendra Chandra", url: "https://www.facebook.com/yatendrachandraofficial/", platform: "Facebook" } ],
      emails: ["yatendra.chandra@gmail.com"]
    },
    vikas: {
      name: "Vikas Gupta", initials: "VG", domain: "vikasgupta.world",
      websites: [
        { name: "Author", url: "https://author.vikasgupta.world/", domain: "author.vikasgupta.world" },
        { name: "AI Impact", url: "https://aiimpact.vikasgupta.world/", domain: "aiimpact.vikasgupta.world" },
        { name: "AI Trilogy", url: "https://aitrilogy.vikasgupta.world/", domain: "aitrilogy.vikasgupta.world" },
        { name: "Employability", url: "https://employability.vikasgupta.world/", domain: "employability.vikasgupta.world" },
        { name: "Columnist", url: "https://columnist.vikasgupta.world/", domain: "columnist.vikasgupta.world" },
        { name: "Articles", url: "https://articles.vikasgupta.world/", domain: "articles.vikasgupta.world" },
        { name: "Flawed Frame", url: "https://flawedframe.vikasgupta.world/", domain: "flawedframe.vikasgupta.world" },
        { name: "Equicore", url: "https://equicore.vikasgupta.world/", domain: "equicore.vikasgupta.world" }
      ],
      profileLinks: [
        { name: "DEI", url: "https://dei.vikasgupta.world/", domain: "dei.vikasgupta.world" },
        { name: "Law", url: "https://law.vikasgupta.world/", domain: "law.vikasgupta.world" },
        { name: "Policy", url: "https://policy.vikasgupta.world/", domain: "policy.vikasgupta.world" },
        { name: "Leadership", url: "https://leadership.vikasgupta.world/", domain: "leadership.vikasgupta.world" },
        { name: "Bio", url: "https://bio.vikasgupta.world/", domain: "bio.vikasgupta.world" },
        { name: "Educator", url: "https://educator.vikasgupta.world/", domain: "educator.vikasgupta.world" }
      ],
      social: [
        { name: "Fault Line Ideas", url: "https://www.instagram.com/faultlineideas/", platform: "Instagram" },
        { name: "VRV Gupta", url: "https://www.facebook.com/vrv.gupta/", platform: "Facebook" },
        { name: "Fault Line Ideas", url: "https://www.facebook.com/faultlineideas/", platform: "Facebook" }
      ],
      emails: ["faultlineideas@gmail.com", "equicorepractice@gmail.com"]
    },
    anant: {
      name: "Anant Deodar", initials: "AD", domain: "anantdeodar.ink",
      websites: [ { name: "Democracy", url: "https://democracy.anantdeodar.ink/", domain: "democracy.anantdeodar.ink" } ],
      social: [
        { name: "Anant Deodar", url: "https://www.facebook.com/anantdeodar/", platform: "Facebook" },
        { name: "The Rights Question", url: "https://www.facebook.com/therightsquestion/", platform: "Facebook" },
        { name: "The Rights Question", url: "https://www.youtube.com/@TheRightsQuestion", platform: "YouTube" }
      ],
      emails: ["anant.deodar@gmail.com"]
    },
    shloka: {
      name: "Shloka Svara", initials: "SS", domain: "shlokasvara.com",
      websites: [ { name: "Shloka Svara", url: "https://start.shlokasvara.com/", domain: "start.shlokasvara.com" } ],
      social: [
        { name: "Shloka Svara", url: "https://www.facebook.com/ShlokaSvara/", platform: "Facebook" },
        { name: "Shloka Svara", url: "https://www.youtube.com/@ShlokaSvara", platform: "YouTube" }
      ],
      emails: ["shloka.svara@gmail.com"]
    },
    soulvani: {
      name: "Soulvani Music", initials: "SM", domain: "soulvanimusic.com",
      websites: [
        { name: "Albums", url: "https://albums.soulvanimusic.com/", domain: "albums.soulvanimusic.com" },
        { name: "Listen", url: "https://listen.soulvanimusic.com/", domain: "listen.soulvanimusic.com" }
      ],
      social: [
        { name: "Soulvani Music", url: "https://www.instagram.com/soulvani.music/", platform: "Instagram" },
        { name: "Soulvani", url: "https://www.facebook.com/soulvani/", platform: "Facebook" },
        { name: "Listen N Love", url: "https://www.facebook.com/listennlove1/", platform: "Facebook" },
        { name: "SoulVani", url: "https://www.youtube.com/@SoulVani", platform: "YouTube" },
        { name: "Soulvani", url: "https://open.spotify.com/artist/7DhyDSfyDzUJoaEHMr6jFK", platform: "Spotify" },
        { name: "Soulvani", url: "https://music.apple.com/us/artist/soulvani/1878376351", platform: "Apple Music" }
      ],
      emails: ["soulvani.music@gmail.com"]
    }
  },
  education: [
    { title: "Quizykoo Brands", links: [
      { name: "Quiz Books", url: "https://quizbooks.quizykoo.com", domain: "quizbooks.quizykoo.com" },
      { name: "Skill Books", url: "https://skillbooks.quizykoo.com", domain: "skillbooks.quizykoo.com" },
      { name: "Mythokoo", url: "https://mythokoo.quizykoo.com", domain: "mythokoo.quizykoo.com" },
      { name: "Wonderkoo", url: "https://wonderkoo.quizykoo.com", domain: "wonderkoo.quizykoo.com" },
      { name: "Champskoo", url: "https://champskoo.quizykoo.com", domain: "champskoo.quizykoo.com" },
      { name: "Filmykoo", url: "https://filmykoo.quizykoo.com", domain: "filmykoo.quizykoo.com" },
      { name: "Digital", url: "https://digital.quizykoo.com", domain: "digital.quizykoo.com" }
    ] },
    { title: "Trackers", links: [
      { name: "IMO Tracker App", url: "https://digitalsmartdesk-cmyk.github.io/imotrackerapp/", domain: "digitalsmartdesk-cmyk.github.io" },
      { name: "IMO Tracker", url: "https://imotracker01.vercel.app/login?next=%2Ftests", domain: "imotracker01.vercel.app" },
      { name: "Cadence", url: "https://cadence-five-zeta.vercel.app/portrait", domain: "cadence-five-zeta.vercel.app" },
      { name: "Heu Verticals", url: "https://heuverticals.growthoriginator.in", domain: "heuverticals.growthoriginator.in" }
    ] },
    { title: "Quizykoo Sites", links: [
      { name: "Quizykoo (Home)", url: "https://home.quizykoo.com", domain: "home.quizykoo.com" },
      { name: "Quizykoo (GO)", url: "https://quizykoo.growthoriginator.in", domain: "quizykoo.growthoriginator.in" },
      { name: "Quizykoo (Dev)", url: "https://vrvgupta-dotcom.github.io/quizykoo/#about", domain: "vrvgupta-dotcom.github.io" }
    ] }
  ],
  privateLinks: [
    { name: "Task", url: "https://claude.ai/artifact/PTAtePuWfXXYXuhRZa1YiM", domain: "claude.ai/artifact/PTAtePuW…" },
    { name: "Revenue", url: "https://claude.ai/artifact/LPNrSMEE784wbYabyZLzHg", domain: "claude.ai/artifact/LPNrSMEE…" },
    { name: "Writing", url: "https://claude.ai/artifact/JXRHkAzYX3HtXLjzTAWD6H", domain: "claude.ai/artifact/JXRHkAzY…" }
  ],
  brands: [
    { title: "Food & Wellness", links: [
      { name: "Yummykeenz", url: "https://yummykeenz.growthoriginator.in", domain: "yummykeenz.growthoriginator.in" },
      { name: "Aaharva", url: "https://aaharva.growthoriginator.in", domain: "aaharva.growthoriginator.in" },
      { name: "Organic Cabana", url: "https://organiccabana.growthoriginator.in", domain: "organiccabana.growthoriginator.in" },
      { name: "Healthy Mijo", url: "https://healthymijo.growthoriginator.in", domain: "healthymijo.growthoriginator.in" },
      { name: "Medhavat", url: "https://medhavat.growthoriginator.in", domain: "medhavat.growthoriginator.in" },
      { name: "Tropico Nuts", url: "https://tropiconuts.vercel.app/", domain: "tropiconuts.vercel.app" },
      { name: "Cafe Firo", url: "https://cafefiro.growthoriginator.in/", domain: "cafefiro.growthoriginator.in" },
      { name: "Farm Puro", url: "https://farmpuro.growthoriginator.in/", domain: "farmpuro.growthoriginator.in" },
      { name: "D2C Brands", url: "https://d2cbrands.growthoriginator.in", domain: "d2cbrands.growthoriginator.in" }
    ] },
    { title: "Commerce", links: [
      { name: "Urban Supermart", url: "https://urbansupermart.growthoriginator.in", domain: "urbansupermart.growthoriginator.in" },
      { name: "Bill Pay Box", url: "https://billpaybox.growthoriginator.in", domain: "billpaybox.growthoriginator.in" },
      { name: "Books", url: "https://booksurl.growthoriginator.in", domain: "booksurl.growthoriginator.in" },
      { name: "TenSky", url: "https://tensky.growthoriginator.in/", domain: "tensky.growthoriginator.in" }
    ] },
    { title: "Real Estate", links: [
      { name: "Land Edge", url: "https://landedge.growthoriginator.in", domain: "landedge.growthoriginator.in" },
      { name: "Nirantar Vadodara", url: "https://nirantar-vadodara.growthoriginator.in", domain: "nirantar-vadodara.growthoriginator.in" },
      { name: "Nirantar Vasudha", url: "https://nirantarvasudha.growthoriginator.in", domain: "nirantarvasudha.growthoriginator.in" }
    ] },
    { title: "Consulting", links: [
      { name: "Artha Merge", url: "https://arthamerge.growthoriginator.in", domain: "arthamerge.growthoriginator.in" },
      { name: "Brand Mesh", url: "https://brandmesh.growthoriginator.in", domain: "brandmesh.growthoriginator.in" },
      { name: "Franchise Vista", url: "https://franchisevista.growthoriginator.in", domain: "franchisevista.growthoriginator.in" },
      { name: "Medhavant", url: "https://medhavant.growthoriginator.in", domain: "medhavant.growthoriginator.in" },
      { name: "Pregiocrest", url: "https://pregiocrest.growthoriginator.in/", domain: "pregiocrest.growthoriginator.in" }
    ] },
    { title: "Tech & Energy", links: [
      { name: "Nexora", url: "https://nexora.growthoriginator.in", domain: "nexora.growthoriginator.in" },
      { name: "Noyora", url: "https://noyora.growthoriginator.in", domain: "noyora.growthoriginator.in" }
    ] },
    { title: "Public Policy", links: [
      { name: "Public Policy", url: "https://publicpolicy.growthoriginator.in/", domain: "publicpolicy.growthoriginator.in" },
      { name: "Rich Country Poor Citizens", url: "https://publicpolicy.growthoriginator.in/rich-country-poor-citizens/", domain: "publicpolicy.growthoriginator.in" },
      { name: "AI Squeeze", url: "https://publicpolicy.growthoriginator.in/ai-squeeze/", domain: "publicpolicy.growthoriginator.in" },
      { name: "HH Bal Sheet — Book", url: "https://publicpolicy.growthoriginator.in/hhbalsheet/book/", domain: "publicpolicy.growthoriginator.in" },
      { name: "HH Bal Sheet — Tracker", url: "https://publicpolicy.growthoriginator.in/hhbalsheet/tracker/", domain: "publicpolicy.growthoriginator.in" },
      { name: "Money and Seats", url: "https://publicpolicy.growthoriginator.in/money-and-seats/", domain: "publicpolicy.growthoriginator.in" },
      { name: "IDRC", url: "https://idrc.growthoriginator.in", domain: "idrc.growthoriginator.in" }
    ] },
    { title: "Outreach", links: [
      { name: "Anarva Atelier", url: "https://anarvaatelier.growthoriginator.in", domain: "anarvaatelier.growthoriginator.in" },
      { name: "Resonant House", url: "https://resonanthouse.growthoriginator.in", domain: "resonanthouse.growthoriginator.in" }
    ] },
    { title: "Lifestyle & Fashion", links: [
      { name: "Wedding Pass", url: "https://weddingpass.growthoriginator.in", domain: "weddingpass.growthoriginator.in" },
      { name: "Navsaaj", url: "https://navsaaj.growthoriginator.in/", domain: "navsaaj.growthoriginator.in" },
      { name: "Rupanya", url: "https://rupanya.growthoriginator.in/", domain: "rupanya.growthoriginator.in" },
      { name: "Lalitya", url: "https://lalitya.growthoriginator.in/", domain: "lalitya.growthoriginator.in" },
      { name: "Blush Layers", url: "https://blushlayers.growthoriginator.in/", domain: "blushlayers.growthoriginator.in" }
    ] },
    { title: "Profile", links: [
      { name: "Akash", url: "https://akash.growthoriginator.in/", domain: "akash.growthoriginator.in" }
    ] }
  ],
  brandSocial: [
    { name: "Quizykoo", url: "https://www.facebook.com/quizykoo/", platform: "Facebook" },
    { name: "Urban Supermart", url: "https://www.facebook.com/urbansupermart/", platform: "Facebook" },
    { name: "Urban Wholesale", url: "https://www.facebook.com/urbanwholesaleindia/", platform: "Facebook" },
    { name: "Noyora", url: "https://www.facebook.com/noyoraofficial/", platform: "Facebook" },
    { name: "Cashout Property", url: "https://www.facebook.com/cashoutproperty/", platform: "Facebook" },
    { name: "Umber Electric", url: "https://www.facebook.com/umberelectric/", platform: "Facebook" },
    { name: "Envomoto", url: "https://www.facebook.com/envomoto/", platform: "Facebook" },
    { name: "GrowthOriginator", url: "https://www.facebook.com/profile.php?id=100064705879364", platform: "Facebook" },
    { name: "Ignite Crest", url: "https://www.facebook.com/ignitecrest/", platform: "Facebook" },
    { name: "Franchise Vista", url: "https://www.facebook.com/franchisevista/", platform: "Facebook" },
    { name: "The Ignite Angels", url: "https://www.facebook.com/theigniteangels/", platform: "Facebook" },
    { name: "Social Impact Vyoo", url: "https://www.youtube.com/@socialimpactvyoo", platform: "YouTube" },
    { name: "The Resonant House", url: "https://www.facebook.com/theresonanthouse", platform: "Facebook" }
  ],
  brandEmails: [
    "landedge.projects@gmail.com", "arthamerge@gmail.com", "franchisevista@growthoriginator.in",
    "brandmesh@growthoriginator.in", "nv@growthoriginator.in", "publicpolicyfoundation@gmail.com",
    "medhavant@growthoriginator.in", "quizykoo@gmail.com",
    "theresonanthouse@gmail.com", "hello@growthoriginator.in", "indiandrc2025@gmail.com",
    "anarva.atelier@gmail.com", "medhavant.consulting@gmail.com"
  ],
  domains: [
    { name: "growthoriginator.in", url: "https://growthoriginator.in" },
    { name: "vikasgupta.world", url: "https://vikasgupta.world" },
    { name: "yatendrachandra.in", url: "https://yatendrachandra.in" },
    { name: "anantdeodar.ink", url: "https://anantdeodar.ink" },
    { name: "soulvanimusic.com", url: "https://soulvanimusic.com" },
    { name: "shlokasvara.com", url: "https://shlokasvara.com" },
    { name: "quizykoo.com", url: "https://quizykoo.com" },
    { name: "quizykoo.online", url: "https://quizykoo.online" }
  ],
  allEmails: [
    { label: "Yatendra Chandra", email: "yatendra.chandra@gmail.com" },
    { label: "Vikas Gupta — Fault Line", email: "faultlineideas@gmail.com" },
    { label: "Vikas Gupta — Equicore", email: "equicorepractice@gmail.com" },
    { label: "Anant Deodar", email: "anant.deodar@gmail.com" },
    { label: "Shloka Svara", email: "shloka.svara@gmail.com" },
    { label: "Soulvani Music", email: "soulvani.music@gmail.com" },
    { label: "Land Edge", email: "landedge.projects@gmail.com" },
    { label: "Artha Merge", email: "arthamerge@gmail.com" },
    { label: "Franchise Vista", email: "franchisevista@growthoriginator.in" },
    { label: "Brand Mesh", email: "brandmesh@growthoriginator.in" },
    { label: "Nirantar Vasudha", email: "nv@growthoriginator.in" },
    { label: "Public Policy Foundation", email: "publicpolicyfoundation@gmail.com" },
    { label: "Medhavant", email: "medhavant@growthoriginator.in" },
    { label: "Quizykoo", email: "quizykoo@gmail.com" },
    { label: "Resonant House", email: "theresonanthouse@gmail.com" },
    { label: "GrowthOriginator", email: "hello@growthoriginator.in" },
    { label: "IDRC", email: "indiandrc2025@gmail.com" },
    { label: "Anarva Atelier", email: "anarva.atelier@gmail.com" },
    { label: "Medhavant (consulting)", email: "medhavant.consulting@gmail.com" }
  ]
};

