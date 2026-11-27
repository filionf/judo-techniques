const en = {
  families: {
    "te-waza": {
      title: "Hand Techniques",
      description:
        "Hand techniques in judo focus on using grip and arm strength to throw opponents.",
    },
    "koshi-waza": {
      title: "Hip Techniques",
      description:
        "Hip techniques involve using your hip as a fulcrum to throw your opponent.",
    },
    "ashi-waza": {
      title: "Foot Techniques",
      description:
        "Foot techniques use the legs to sweep, hook, or block opponent's legs to execute throws.",
    },
    "masutemi-waza": {
      title: "Back Sacrifice Techniques",
      description:
        "Sacrifice techniques where the thrower falls directly onto their back to throw the opponent.",
    },
    "yoko-sutemi-waza": {
      title: "Side Sacrifice Techniques",
      description:
        "Sacrifice techniques where the thrower falls onto their side to throw the opponent.",
    },
    "osaekomi-waza": {
      title: "Holding Techniques",
      description:
        "Pinning or holding techniques used to immobilize the opponent on their back.",
    },
    "shime-waza": {
      title: "Choking Techniques",
      description:
        "Strangling and choking techniques that restrict blood flow or breathing.",
    },
    "kansetsu-waza": {
      title: "Joint Locking Techniques",
      description:
        "Joint manipulation techniques that apply pressure to an opponent's joints.",
    },
  },
  ui: {
    title: "Judo Reference",
    next: "Next",
    nextWithFamily: "Next {family}",
    home: "Home",
    showDetails: "Show details",
    hideDetails: "Hide details",
    randomTechnique: "Random Technique",
    back: "Back",
    family: "Family",
    description: "Description",
    levels: {
      noLevels: "No levels",
      allLevels: "All levels",
      multiplelevels: "{count} levels",
      shodan: "Shodan",
      nidan: "Nidan",
      sandan: "Sandan",
      yondan: "Yondan",
      godan: "Godan",
      selectAll: "All",
      selectNone: "None",
      yellow: "Yellow",
      "yellow/orange": "Yellow/Orange",
      orange: "Orange",
      "orange/green": "Orange/Green",
      green: "Green",
      "green/blue": "Green/Blue",
      blue: "Blue",
      "blue/brown": "Blue/Brown",
      brown: "Brown",
    },
    demonstration: "Demonstration",
    exitTechnique: "Exit Technique",
    techniqueCount: "{count} techniques",
    notes: "Notes",
    notesPlaceholder: "Add your notes here...",
    katas: {
      title: "Katas",
      cardSubtitle: "The 7 Kodokan katas",
      description:
        "Kata are prearranged forms, performed by tori and uke, that preserve the principles of judo. Each kata lists the grades for which it is required.",
      requiredFor: "Required for",
      pdf: "Reference document (PDF, in French)",
    },
    switchLanguage: "Switch language",
    belt: {
      cardSubtitle: "Video guide",
      title: "How to tie your belt",
      homeLink: "Tie your belt",
      intro:
        "The belt (obi) goes twice around the waist and is tied in front so both ends hang at the same length. Olympic champion Rafaela Silva shows how, step by step.",
    },
    randomFilter: {
      title: "Categories to practice",
      all: "All",
      none: "None",
      count: "No techniques | 1 technique | {count} techniques",
      empty: "No techniques at your levels in these categories",
    },
    favorites: {
      title: "Favorites",
      yourFavorites: "Your Favorite Techniques",
      randomFavorite: "Random Favorite",
      viewAll: "View Favorites",
      noFavorites: "You don't have any favorites yet.",
      addFavoritesInstruction: "Star techniques to add them to your favorites.",
    },
  },
  home: {
    about: "About this guide",
    search: {
      placeholder: "Search a technique or kata",
      clear: "Clear search",
      results: "No results | 1 result | {count} results",
    },
    groups: {
      nageWaza: { title: "Nage-waza", subtitle: "Throwing techniques" },
      katameWaza: { title: "Katame-waza", subtitle: "Grappling techniques" },
      more: { title: "More" },
    },
    welcome: "Welcome to a reference guide for Judo",
    instructions: {
      title: "To use:",
      selectLevel: "Select your level(s) in the header",
      findTechnique:
        "Find a technique by navigating through the sections below",
      randomButton:
        "Or hit the random button to practice your memory, the reference video will be hidden. Use the button next to it to pick the categories to practice",
    },
    description:
      "Judo (柔道, jūdō) is a modern Japanese martial art, which originated in Japan in the late 19th century. Its most prominent feature is its competitive element, where the objective is either to throw or take down one's opponent to the ground, immobilize or otherwise subdue one's opponent with a pin, or force an opponent to submit with a joint lock or a choke.",
  },
  katas: {
    "nage-no-kata": {
      subtitle: "Forms of throwing",
      description:
        "Fifteen throws in five groups of three (te-waza, koshi-waza, ashi-waza, masutemi-waza and yoko-sutemi-waza), each performed on the right and the left.",
    },
    "katame-no-kata": {
      subtitle: "Forms of grappling",
      description:
        "Fifteen ground techniques in three groups of five: holds (osaekomi-waza), strangles (shime-waza) and joint locks (kansetsu-waza).",
    },
    "kime-no-kata": {
      subtitle: "Forms of decision",
      description:
        "Twenty self-defence techniques against unarmed and armed attacks (dagger and sword): eight kneeling (idori) and twelve standing (tachiai).",
    },
    "ju-no-kata": {
      subtitle: "Forms of gentleness",
      description:
        "Fifteen techniques in three sets of five, performed slowly and without falls, demonstrating the principle of yielding to overcome strength.",
    },
    "kodokan-goshin-jutsu": {
      subtitle: "Kodokan self-defence",
      description:
        "Twenty-one modern self-defence techniques created in 1956: twelve against unarmed attacks and nine against a knife, a stick or a pistol.",
    },
    "itsutsu-no-kata": {
      subtitle: "Forms of five",
      description:
        "Five forms, created by Jigoro Kano, expressing the principles of energy and movement through natural phenomena such as waves and whirlpools.",
    },
    "koshiki-no-kata": {
      subtitle: "Antique forms",
      description:
        "Twenty-one techniques from Kito-ryu jujutsu, representing combat between armoured warriors: fourteen in the omote set and seven in the ura set.",
    },
  },
  techniques: {
    // Te-waza
    "seoi-nage": {
      description: "Shoulder throw",
    },
    "ippon-seoi-nage": {
      description: "One-arm shoulder throw",
    },
    "tai-otoshi": {
      description: "Body drop",
    },
    "kata-guruma": {
      description: "Shoulder wheel",
    },
    "sukui-nage": {
      description: "Scooping throw",
    },
    "uki-otoshi": {
      description: "Floating drop",
    },
    "sumi-otoshi": {
      description: "Corner drop",
    },
    "ko-uchi-gaeshi": {
      description: "Small inner reaping counter",
    },
    "seoi-otoshi": {
      description: "Shoulder drop",
    },
    "obi-otoshi": {
      description: "Belt drop",
    },
    "yama-arashi": {
      description: "Mountain storm",
    },
    "obi-tori-gaeshi": {
      description: "Belt grab reversal",
    },
    "morote-gari": {
      description: "Two-handed reap",
    },
    "kuchiki-taoshi": {
      description: "Single leg takedown",
    },
    "kibisu-gaeshi": {
      description: "Heel trip",
    },
    "uchi-mata-sukashi": {
      description: "Inner thigh throw slip",
    },

    // Koshi-waza
    "uki-goshi": {
      description: "Floating hip throw",
    },
    "o-goshi": {
      description: "Major hip throw",
    },
    "koshi-guruma": {
      description: "Hip wheel",
    },
    "tsurikomi-goshi": {
      description: "Lifting pulling hip throw",
    },
    "harai-goshi": {
      description: "Sweeping hip throw",
    },
    "tsuri-goshi": {
      description: "Lifting hip throw",
    },
    "hane-goshi": {
      description: "Spring hip throw",
    },
    "utsuri-goshi": {
      description: "Changing hip throw",
    },
    "ushiro-goshi": {
      description: "Rear hip throw",
    },
    "sode-tsurikomi-goshi": {
      description: "Sleeve lifting pulling hip throw",
    },

    // Ashi-waza
    "de-ashi-harai": {
      description: "Advanced foot sweep",
    },
    "hiza-guruma": {
      description: "Knee wheel",
    },
    "sasae-tsurikomi-ashi": {
      description: "Supporting foot lift-pull throw",
    },
    "o-soto-gari": {
      description: "Major outer reap",
    },
    "o-uchi-gari": {
      description: "Major inner reap",
    },
    "ko-soto-gari": {
      description: "Minor outer reap",
    },
    "ko-uchi-gari": {
      description: "Minor inner reap",
    },
    "okuri-ashi-harai": {
      description: "Sliding foot sweep",
    },
    "uchi-mata": {
      description: "Inner thigh throw",
    },
    "ko-soto-gake": {
      description: "Minor outer hook",
    },
    "ashi-guruma": {
      description: "Leg wheel",
    },
    "harai-tsurikomi-ashi": {
      description: "Lift-pull foot sweep",
    },
    "o-guruma": {
      description: "Major wheel",
    },
    "o-soto-guruma": {
      description: "Major outer wheel",
    },
    "o-soto-gaeshi": {
      description: "Major outer reap counter",
    },
    "o-uchi-gaeshi": {
      description: "Major inner reap counter",
    },
    "hane-goshi-gaeshi": {
      description: "Spring hip counter",
    },
    "harai-goshi-gaeshi": {
      description: "Sweeping hip counter",
    },
    "uchi-mata-gaeshi": {
      description: "Inner thigh counter",
    },
    "o-soto-otoshi": {
      description: "Major outer drop",
    },
    "tsubame-gaeshi": {
      description: "Swallow counter",
    },

    // Masutemi-waza
    "tomoe-nage": {
      description: "Circle throw",
    },
    "sumi-gaeshi": {
      description: "Corner reversal",
    },
    "ura-nage": {
      description: "Rear throw",
    },
    "hikikomi-gaeshi": {
      description: "Pulling down sacrifice",
    },
    "tawara-gaeshi": {
      description: "Rice bag throw",
    },

    // Yoko-sutemi-waza
    "yoko-otoshi": {
      description: "Side drop",
    },
    "tani-otoshi": {
      description: "Valley drop",
    },
    "hane-makikomi": {
      description: "Spring wrap-around throw",
    },
    "soto-makikomi": {
      description: "Outer wrap-around throw",
    },
    "uki-waza": {
      description: "Floating technique",
    },
    "yoko-wakare": {
      description: "Side separation",
    },
    "yoko-guruma": {
      description: "Side wheel",
    },
    "yoko-gake": {
      description: "Side hook",
    },
    "uchi-makikomi": {
      description: "Inner wrap-around throw",
    },
    "daki-wakare": {
      description: "High separation",
    },
    "o-soto-makikomi": {
      description: "Major outer wrap-around throw",
    },
    "uchi-mata-makikomi": {
      description: "Inner thigh wrap-around throw",
    },
    "harai-makikomi": {
      description: "Sweeping wrap-around throw",
    },
    "ko-uchi-makikomi": {
      description: "Small inner wrap-around throw",
    },
    "kani-basami": {
      description: "Crab scissors",
    },
    "kawazu-gake": {
      description: "Frog hook",
    },

    // Osaekomi-waza
    "kesa-gatame": {
      description: "Scarf hold",
    },
    "kata-gatame": {
      description: "Shoulder hold",
    },
    "kuzure-kami-shiho-gatame": {
      description: "Modified upper four-corner hold",
    },
    "yoko-shiho-gatame": {
      description: "Side four-corner hold",
    },
    "tate-shiho-gatame": {
      description: "Vertical four-corner hold",
    },
    "kuzure-kesa-gatame": {
      description: "Modified scarf hold",
    },
    "kami-shiho-gatame": {
      description: "Upper four-corner hold",
    },
    "ushiro-kesa-gatame": {
      description: "Rear scarf hold",
    },
    "uki-gatame": {
      description: "Floating hold",
    },
    "ura-gatame": {
      description: "Back hold",
    },

    // Shime-waza
    "nami-juji-jime": {
      description: "Normal cross strangle",
    },
    "gyaku-juji-jime": {
      description: "Reverse cross strangle",
    },
    "kata-juji-jime": {
      description: "Half cross strangle",
    },
    "hadaka-jime": {
      description: "Naked strangle",
    },
    "okuri-eri-jime": {
      description: "Sliding collar strangle",
    },
    "kata-ha-jime": {
      description: "Single-wing strangle",
    },
    "sankaku-jime": {
      description: "Triangle strangle",
    },
    "kata-te-jime": {
      description: "One-hand strangle",
    },
    "ryote-jime": {
      description: "Two-hand strangle",
    },
    "sode-guruma-jime": {
      description: "Sleeve wheel strangle",
    },
    "tsukkomi-jime": {
      description: "Thrust strangle",
    },
    "do-jime": {
      description: "Body scissors",
    },

    // Kansetsu-waza
    "ude-garami": {
      description: "Entangled arm lock",
    },
    "ude-hishigi-juji-gatame": {
      description: "Cross armlock",
    },
    "ude-hishigi-ude-gatame": {
      description: "Straight arm lock",
    },
    "ude-hishigi-hiza-gatame": {
      description: "Knee armlock",
    },
    "ude-hishigi-waki-gatame": {
      description: "Armpit armlock",
    },
    "ude-hishigi-hara-gatame": {
      description: "Stomach armlock",
    },
    "ude-hishigi-ashi-gatame": {
      description: "Leg armlock",
    },
    "ude-hishigi-te-gatame": {
      description: "Hand armlock",
    },
    "ude-hishigi-sankaku-gatame": {
      description: "Triangular armlock",
    },
    "ashi-garami": {
      description: "Entangled leg lock",
    },
  },
};
