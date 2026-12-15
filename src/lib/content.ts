export const locales = ["sv", "en", "de"] as const;

export type Locale = (typeof locales)[number];
export type FlavorId = "raspberry" | "pineapple" | "elderflower" | "apple";
export type MocktailId = "pink-cloud" | "sunset-spritz" | "garden-fizz" | "apple-pop";
export type BenefitIcon = "fiber" | "sugar" | "bubbles";

export interface FlavorCopy {
  name: string;
  shortName: string;
  description: string;
  notes: string[];
}

export interface MocktailCopy {
  name: string;
  description: string;
  ingredients: string[];
  steps: string[];
}

export interface SiteCopy {
  nav: {
    home: string;
    flavors: string;
    mocktails: string;
    stores: string;
    join: string;
  };
  header: {
    openMenu: string;
    closeMenu: string;
    language: string;
    homeLabel: string;
  };
  home: {
    eyebrow: string;
    title: string;
    pitch: string;
    explore: string;
    join: string;
    highFiber: string;
    noAddedSugar: string;
    benefitsEyebrow: string;
    benefitsTitle: string;
    benefitsIntro: string;
    benefits: Array<{ icon: BenefitIcon; title: string; text: string }>;
    flavorsEyebrow: string;
    flavorsTitle: string;
    flavorsIntro: string;
    allFlavors: string;
    clubEyebrow: string;
    clubTitle: string;
    clubText: string;
    clubNote: string;
    clubCta: string;
  };
  flavorsPage: {
    eyebrow: string;
    title: string;
    intro: string;
    tasteNotes: string;
    mocktailCta: string;
  };
  mocktailsPage: {
    eyebrow: string;
    title: string;
    intro: string;
    ingredients: string;
    method: string;
    madeWith: string;
    serve: string;
    items: Record<MocktailId, MocktailCopy>;
  };
  storesPage: {
    eyebrow: string;
    title: string;
    intro: string;
    filterLabel: string;
    allCities: string;
    showing: string;
    of: string;
    exampleStores: string;
    noteTitle: string;
    note: string;
  };
  footer: {
    tagline: string;
    navigation: string;
    concept: string;
  };
  flavors: Record<FlavorId, FlavorCopy>;
}

export const flavorOrder: FlavorId[] = ["raspberry", "pineapple", "elderflower", "apple"];
export const mocktailOrder: MocktailId[] = ["pink-cloud", "sunset-spritz", "garden-fizz", "apple-pop"];

export const mocktailFlavors: Record<MocktailId, FlavorId> = {
  "pink-cloud": "raspberry",
  "sunset-spritz": "pineapple",
  "garden-fizz": "elderflower",
  "apple-pop": "apple",
};

export interface ExampleStore {
  id: number;
  name: string;
  city: string;
  neighborhood: string;
}

export const exampleStores: ExampleStore[] = [
  { id: 1, name: "Bubbel & Co", city: "Stockholm", neighborhood: "Södermalm" },
  { id: 2, name: "Norrlands Livs", city: "Stockholm", neighborhood: "Vasastan" },
  { id: 3, name: "Gröna Hörnet", city: "Göteborg", neighborhood: "Haga" },
  { id: 4, name: "Avenyn Market", city: "Göteborg", neighborhood: "Centrum" },
  { id: 5, name: "Möllan Mat", city: "Malmö", neighborhood: "Möllevången" },
  { id: 6, name: "Västra Hamnen Deli", city: "Malmö", neighborhood: "Västra Hamnen" },
  { id: 7, name: "Fyris Fresh", city: "Uppsala", neighborhood: "City" },
  { id: 8, name: "Lilla Livs", city: "Uppsala", neighborhood: "Luthagen" },
];

export const storeCities = ["Stockholm", "Göteborg", "Malmö", "Uppsala"];

export function getFilteredStores(city: string): ExampleStore[] {
  if (city === "all") return exampleStores;
  return exampleStores.filter((store) => store.city === city);
}

export const content: Record<Locale, SiteCopy> = {
  sv: {
    nav: { home: "Hem", flavors: "Smaker", mocktails: "Mocktails", stores: "Hitta butik", join: "Bli medlem" },
    header: {
      openMenu: "Öppna meny",
      closeMenu: "Stäng meny",
      language: "Välj språk",
      homeLabel: "hÄppi Club – Hem",
    },
    home: {
      eyebrow: "En ny generation soda",
      title: "Soda, but better",
      pitch: "Hög fiberhalt. Inget tillsatt socker. Massor av smak och bubblor som gör vardagen lite roligare.",
      explore: "Utforska smaker",
      join: "Bli medlem",
      highFiber: "Hög fiberhalt",
      noAddedSugar: "Inget tillsatt socker",
      benefitsEyebrow: "Bra stuff, stora bubblor",
      benefitsTitle: "Bara det hÄppiga. Aldrig tråkigt.",
      benefitsIntro: "En lekfull soda för dig som vill ha mycket smak och ett bättre val i kylen.",
      benefits: [
        { icon: "fiber", title: "Fiber på menyn", text: "En soda med hög fiberhalt som passar din aktiva vardag." },
        { icon: "sugar", title: "Skippar tillsatt socker", text: "Inget tillsatt socker. Bara fruktig smak och fina bubblor." },
        { icon: "bubbles", title: "Glädje i varje klunk", text: "Färgglada smaker, mjuka bubblor och riktigt bra humör." },
      ],
      flavorsEyebrow: "Välj din vibe",
      flavorsTitle: "Fyra smaker. Noll dåliga dagar.",
      flavorsIntro: "Från saftiga hallon till frisk fläder och citron – det finns en burk för varje humör.",
      allFlavors: "Se alla smaker",
      clubEyebrow: "hÄppi Club",
      clubTitle: "En liten klubb för stora smaknyheter.",
      clubText: "Få första tjing på nya smaker, mocktailkvällar och färgglada pop-ups. Kom för bubblorna, stanna för communityt.",
      clubNote: "Klubben är en del av konceptdemon – ingen medlemsregistrering är öppen.",
      clubCta: "Upptäck smakerna",
    },
    flavorsPage: {
      eyebrow: "Vår smakline-up",
      title: "Vilken färg är du idag?",
      intro: "Fyra friska smaker med hög fiberhalt och inget tillsatt socker. Välj din favorit eller blanda hela regnbågen.",
      tasteNotes: "Smaknoter",
      mocktailCta: "Blanda en mocktail",
    },
    mocktailsPage: {
      eyebrow: "Blanda, skaka, hÄppi",
      title: "Mocktails med extra bubbel.",
      intro: "Fyra enkla recept som gör din hÄppi till festens huvudperson. Inga konstiga ingredienser, bara goda kombos.",
      ingredients: "Ingredienser",
      method: "Gör så här",
      madeWith: "Med hÄppi",
      serve: "Servera iskall och toppa med något färgglatt.",
      items: {
        "pink-cloud": {
          name: "Pink Cloud",
          description: "Krämig, bärig och nästan för fin att dricka.",
          ingredients: ["1 burk hÄppi Hallon", "6 färska hallon", "1 cl limejuice", "2 cl kokosmjölk", "Massor av is"],
          steps: ["Muddla hallonen med limejuice i ett glas.", "Fyll med is och häll i kokosmjölken.", "Toppa med hÄppi Hallon och rör försiktigt."],
        },
        "sunset-spritz": {
          name: "Sunset Spritz",
          description: "En solig, citrusfrisk spritz helt utan alkohol.",
          ingredients: ["1 burk hÄppi Ananas & apelsin", "2 cl grapefruktjuice", "1 skiva apelsin", "1 kvist rosmarin", "Massor av is"],
          steps: ["Fyll ett stort glas med is.", "Häll i grapefruktjuice och toppa med hÄppi.", "Garnera med apelsin och en kvist rosmarin."],
        },
        "garden-fizz": {
          name: "Garden Fizz",
          description: "Frisk, blommig och grön som en svensk sommarträdgård.",
          ingredients: ["1 burk hÄppi Fläder & citron", "5 blad mynta", "4 skivor gurka", "1 cl citronjuice", "Massor av is"],
          steps: ["Krama myntan försiktigt i botten av glaset.", "Tillsätt gurka, citronjuice och is.", "Toppa med hÄppi och rör runt en gång."],
        },
        "apple-pop": {
          name: "Apple Pop",
          description: "Frisk äppelsmak med en varm liten twist.",
          ingredients: ["1 burk hÄppi Äpple", "2 cl äppeljuice", "1 kanelstång", "1 skiva torkat äpple", "Massor av is"],
          steps: ["Fyll ett glas med is och äppeljuice.", "Toppa långsamt med hÄppi Äpple.", "Rör med kanelstången och garnera med äpple."],
        },
      },
    },
    storesPage: {
      eyebrow: "Kom och säg hej",
      title: "Hitta ditt närmaste bubbel.",
      intro: "Drömmer du om att plocka en hÄppi från hyllan? Så här skulle våra exempelbutiker kunna se ut.",
      filterLabel: "Filtrera på stad",
      allCities: "Alla städer",
      showing: "Visar",
      of: "av",
      exampleStores: "exempelbutiker",
      noteTitle: "Bara på låtsas, just nu.",
      note: "Detta är en konceptdemo. Butikerna är fiktiva exempel och visar inte var produkterna verkligen finns.",
    },
    footer: {
      tagline: "Soda med hög fiberhalt, inget tillsatt socker och extra mycket glädje.",
      navigation: "Utforska",
      concept: "Konceptdemo av Sahel Naghshineh – ej officiell",
    },
    flavors: {
      raspberry: {
        name: "Hallon",
        shortName: "Hallon",
        description: "Saftiga hallon med en frisk, lite syrlig finish. Som rosa bomull, men med bubblor.",
        notes: ["Saftigt", "Bärigt", "Frisk syra"],
      },
      pineapple: {
        name: "Ananas & apelsin",
        shortName: "Ananas & apelsin",
        description: "Tropisk ananas möter solmogen apelsin. En liten semester i varje burk.",
        notes: ["Tropiskt", "Citrus", "Saftigt"],
      },
      elderflower: {
        name: "Fläder & citron",
        shortName: "Fläder & citron",
        description: "Delikat fläderblom och pigg citron. Fräscht, blommigt och lagom elegant.",
        notes: ["Blommigt", "Fräscht", "Citrus"],
      },
      apple: {
        name: "Äpple",
        shortName: "Äpple",
        description: "Krispigt grönt äpple med ren, fruktig smak. En klassiker med extra studs.",
        notes: ["Krispigt", "Fruktigt", "Rent"],
      },
    },
  },
  en: {
    nav: { home: "Home", flavors: "Flavors", mocktails: "Mocktails", stores: "Find a store", join: "Join the club" },
    header: { openMenu: "Open menu", closeMenu: "Close menu", language: "Choose language", homeLabel: "hÄppi Club – Home" },
    home: {
      eyebrow: "A new generation of soda",
      title: "Soda, but better",
      pitch: "High fiber. No added sugar. Loads of flavor and bubbles that make every day a little more fun.",
      explore: "Explore flavors",
      join: "Become a member",
      highFiber: "High in fiber",
      noAddedSugar: "No added sugar",
      benefitsEyebrow: "Good stuff, big bubbles",
      benefitsTitle: "All the hÄppi. None of the boring.",
      benefitsIntro: "A playful soda for anyone who wants big flavor and a better-for-you pick from the fridge.",
      benefits: [
        { icon: "fiber", title: "Fiber on the menu", text: "A high-fiber soda that fits right into your active everyday life." },
        { icon: "sugar", title: "Skips added sugar", text: "No added sugar. Just fruity flavor and feel-good fizz." },
        { icon: "bubbles", title: "Joy in every sip", text: "Colorful flavors, soft bubbles and a seriously good mood." },
      ],
      flavorsEyebrow: "Pick your vibe",
      flavorsTitle: "Four flavors. Zero bad days.",
      flavorsIntro: "From juicy raspberry to fresh elderflower and lemon – there is a can for every mood.",
      allFlavors: "See all flavors",
      clubEyebrow: "hÄppi Club",
      clubTitle: "A little club for big flavor news.",
      clubText: "Be first in line for new flavors, mocktail nights and colorful pop-ups. Come for the bubbles, stay for the community.",
      clubNote: "The club is part of this concept demo – membership registration is not open.",
      clubCta: "Discover the flavors",
    },
    flavorsPage: {
      eyebrow: "Our flavor line-up",
      title: "What color are you today?",
      intro: "Four fresh flavors with high fiber and no added sugar. Pick a favorite or mix the whole rainbow.",
      tasteNotes: "Tasting notes",
      mocktailCta: "Mix a mocktail",
    },
    mocktailsPage: {
      eyebrow: "Mix, shake, hÄppi",
      title: "Mocktails with extra fizz.",
      intro: "Four easy recipes that turn your hÄppi into the life of the party. No strange ingredients, just really good combos.",
      ingredients: "Ingredients",
      method: "How to make it",
      madeWith: "Made with hÄppi",
      serve: "Serve ice cold and top with something colorful.",
      items: {
        "pink-cloud": {
          name: "Pink Cloud",
          description: "Creamy, berry-bright and almost too pretty to drink.",
          ingredients: ["1 can hÄppi Raspberry", "6 fresh raspberries", "1 cl lime juice", "2 cl coconut milk", "Lots of ice"],
          steps: ["Muddle the raspberries with lime juice in a glass.", "Fill with ice and pour in the coconut milk.", "Top with hÄppi Raspberry and stir gently."],
        },
        "sunset-spritz": {
          name: "Sunset Spritz",
          description: "A sunny, citrusy spritz completely without alcohol.",
          ingredients: ["1 can hÄppi Pineapple Orange", "2 cl grapefruit juice", "1 orange slice", "1 sprig rosemary", "Lots of ice"],
          steps: ["Fill a large glass with ice.", "Add grapefruit juice and top with hÄppi.", "Garnish with orange and a sprig of rosemary."],
        },
        "garden-fizz": {
          name: "Garden Fizz",
          description: "Fresh, floral and green like a Swedish summer garden.",
          ingredients: ["1 can hÄppi Elderflower Lemon", "5 mint leaves", "4 cucumber slices", "1 cl lemon juice", "Lots of ice"],
          steps: ["Gently press the mint in the bottom of the glass.", "Add cucumber, lemon juice and ice.", "Top with hÄppi and give it one gentle stir."],
        },
        "apple-pop": {
          name: "Apple Pop",
          description: "Crisp apple flavor with a warm little twist.",
          ingredients: ["1 can hÄppi Apple", "2 cl apple juice", "1 cinnamon stick", "1 dried apple slice", "Lots of ice"],
          steps: ["Fill a glass with ice and apple juice.", "Slowly top with hÄppi Apple.", "Stir with the cinnamon stick and garnish with apple."],
        },
      },
    },
    storesPage: {
      eyebrow: "Come say hi",
      title: "Find your nearest fizz.",
      intro: "Dreaming of picking a hÄppi off the shelf? Here is what our example stores could look like.",
      filterLabel: "Filter by city",
      allCities: "All cities",
      showing: "Showing",
      of: "of",
      exampleStores: "example stores",
      noteTitle: "Just pretend, for now.",
      note: "This is a concept demo. These stores are fictional examples and do not show where the products are actually sold.",
    },
    footer: {
      tagline: "Soda with high fiber, no added sugar and a whole lot of extra joy.",
      navigation: "Explore",
      concept: "Konceptdemo av Sahel Naghshineh – ej officiell",
    },
    flavors: {
      raspberry: { name: "Raspberry", shortName: "Raspberry", description: "Juicy raspberries with a fresh, lightly tart finish. Like pink candy floss, but with bubbles.", notes: ["Juicy", "Berry", "Fresh tang"] },
      pineapple: { name: "Pineapple Orange", shortName: "Pineapple Orange", description: "Tropical pineapple meets sun-ripened orange. A little holiday in every can.", notes: ["Tropical", "Citrus", "Juicy"] },
      elderflower: { name: "Elderflower Lemon", shortName: "Elderflower Lemon", description: "Delicate elderflower and zesty lemon. Fresh, floral and just the right amount of fancy.", notes: ["Floral", "Fresh", "Citrus"] },
      apple: { name: "Apple", shortName: "Apple", description: "Crisp green apple with a clean, fruity taste. A classic with extra bounce.", notes: ["Crisp", "Fruity", "Clean"] },
    },
  },
  de: {
    nav: { home: "Start", flavors: "Sorten", mocktails: "Mocktails", stores: "Händler finden", join: "Mitglied werden" },
    header: { openMenu: "Menü öffnen", closeMenu: "Menü schließen", language: "Sprache wählen", homeLabel: "hÄppi Club – Startseite" },
    home: {
      eyebrow: "Eine neue Generation Soda",
      title: "Soda, but better",
      pitch: "Ballaststoffreich. Ohne Zuckerzusatz. Viel Geschmack und Bläschen, die jeden Tag ein bisschen lustiger machen.",
      explore: "Entdecke die Sorten",
      join: "Werde Mitglied",
      highFiber: "Ballaststoffreich",
      noAddedSugar: "Ohne Zuckerzusatz",
      benefitsEyebrow: "Gute Zutaten, große Bläschen",
      benefitsTitle: "Nur das hÄppige. Niemals langweilig.",
      benefitsIntro: "Eine verspielte Soda für alle, die viel Geschmack und eine bewusstere Wahl im Kühlschrank wollen.",
      benefits: [
        { icon: "fiber", title: "Ballaststoffe inklusive", text: "Eine ballaststoffreiche Soda, die in deinen aktiven Alltag passt." },
        { icon: "sugar", title: "Ohne Zuckerzusatz", text: "Kein zugesetzter Zucker. Nur fruchtiger Geschmack und feines Prickeln." },
        { icon: "bubbles", title: "Freude in jedem Schluck", text: "Bunte Sorten, sanfte Bläschen und richtig gute Laune." },
      ],
      flavorsEyebrow: "Wähl deinen Vibe",
      flavorsTitle: "Vier Sorten. Null schlechte Tage.",
      flavorsIntro: "Von saftiger Himbeere bis frischer Holunderblüte und Zitrone – für jede Stimmung gibt es eine Dose.",
      allFlavors: "Alle Sorten ansehen",
      clubEyebrow: "hÄppi Club",
      clubTitle: "Ein kleiner Club für große Geschmacksneuheiten.",
      clubText: "Erfahre zuerst von neuen Sorten, Mocktail-Abenden und bunten Pop-ups. Komm für die Bläschen, bleib für die Community.",
      clubNote: "Der Club ist Teil dieser Konzeptdemo – eine Mitgliedschaft ist nicht offen.",
      clubCta: "Entdecke die Sorten",
    },
    flavorsPage: {
      eyebrow: "Unser Sorten-Line-up",
      title: "Welche Farbe bist du heute?",
      intro: "Vier frische Sorten, ballaststoffreich und ohne Zuckerzusatz. Wähl deinen Favoriten oder mixe den ganzen Regenbogen.",
      tasteNotes: "Geschmacksnoten",
      mocktailCta: "Mocktail mixen",
    },
    mocktailsPage: {
      eyebrow: "Mixen, shaken, hÄppi",
      title: "Mocktails mit Extra-Prickeln.",
      intro: "Vier einfache Rezepte, die dein hÄppi zum Star der Party machen. Keine seltsamen Zutaten, nur richtig gute Kombos.",
      ingredients: "Zutaten",
      method: "So einfach geht's",
      madeWith: "Mit hÄppi",
      serve: "Eiskalt servieren und mit etwas Buntem toppen.",
      items: {
        "pink-cloud": {
          name: "Pink Cloud",
          description: "Cremig, beerig und fast zu schön zum Trinken.",
          ingredients: ["1 Dose hÄppi Himbeere", "6 frische Himbeeren", "1 cl Limettensaft", "2 cl Kokosmilch", "Viel Eis"],
          steps: ["Himbeeren mit Limettensaft im Glas zerdrücken.", "Mit Eis füllen und Kokosmilch dazugießen.", "Mit hÄppi Himbeere auffüllen und vorsichtig umrühren."],
        },
        "sunset-spritz": {
          name: "Sunset Spritz",
          description: "Ein sonniger, zitriger Spritz ganz ohne Alkohol.",
          ingredients: ["1 Dose hÄppi Ananas-Orange", "2 cl Grapefruitsaft", "1 Orangenscheibe", "1 Zweig Rosmarin", "Viel Eis"],
          steps: ["Ein großes Glas mit Eis füllen.", "Grapefruitsaft dazugießen und mit hÄppi auffüllen.", "Mit Orange und einem Rosmarinzweig garnieren."],
        },
        "garden-fizz": {
          name: "Garden Fizz",
          description: "Frisch, blumig und grün wie ein schwedischer Sommergarten.",
          ingredients: ["1 Dose hÄppi Holunder-Zitrone", "5 Minzblätter", "4 Gurkenscheiben", "1 cl Zitronensaft", "Viel Eis"],
          steps: ["Die Minze vorsichtig am Glasboden andrücken.", "Gurke, Zitronensaft und Eis dazugeben.", "Mit hÄppi auffüllen und einmal vorsichtig umrühren."],
        },
        "apple-pop": {
          name: "Apple Pop",
          description: "Frischer Apfelgeschmack mit einem warmen kleinen Twist.",
          ingredients: ["1 Dose hÄppi Apfel", "2 cl Apfelsaft", "1 Zimtstange", "1 getrocknete Apfelscheibe", "Viel Eis"],
          steps: ["Ein Glas mit Eis und Apfelsaft füllen.", "Langsam mit hÄppi Apfel auffüllen.", "Mit der Zimtstange umrühren und mit Apfel garnieren."],
        },
      },
    },
    storesPage: {
      eyebrow: "Sag mal hallo",
      title: "Finde dein nächstes Prickeln.",
      intro: "Träumst du davon, ein hÄppi aus dem Regal zu nehmen? So könnten unsere Beispielhändler aussehen.",
      filterLabel: "Nach Stadt filtern",
      allCities: "Alle Städte",
      showing: "Zeige",
      of: "von",
      exampleStores: "Beispielhändlern",
      noteTitle: "Im Moment nur zum Spaß.",
      note: "Dies ist eine Konzeptdemo. Die Händler sind fiktive Beispiele und zeigen nicht, wo die Produkte tatsächlich verkauft werden.",
    },
    footer: {
      tagline: "Soda mit vielen Ballaststoffen, ohne Zuckerzusatz und extra viel Freude.",
      navigation: "Entdecken",
      concept: "Konceptdemo av Sahel Naghshineh – ej officiell",
    },
    flavors: {
      raspberry: { name: "Himbeere", shortName: "Himbeere", description: "Saftige Himbeeren mit frischem, leicht säuerlichem Finish. Wie rosa Zuckerwatte, nur mit Bläschen.", notes: ["Saftig", "Beerig", "Frische Säure"] },
      pineapple: { name: "Ananas-Orange", shortName: "Ananas-Orange", description: "Tropische Ananas trifft sonnengereifte Orange. Ein kleiner Urlaub in jeder Dose.", notes: ["Tropisch", "Zitrus", "Saftig"] },
      elderflower: { name: "Holunder-Zitrone", shortName: "Holunder-Zitrone", description: "Zarte Holunderblüte und spritzige Zitrone. Frisch, blumig und genau richtig elegant.", notes: ["Blumig", "Frisch", "Zitrus"] },
      apple: { name: "Apfel", shortName: "Apfel", description: "Knackiger grüner Apfel mit klarem, fruchtigem Geschmack. Ein Klassiker mit Extra-Schwung.", notes: ["Knackig", "Fruchtig", "Klar"] },
    },
  },
};

export const localeNames: Record<Locale, string> = {
  sv: "Svenska",
  en: "English",
  de: "Deutsch",
};
