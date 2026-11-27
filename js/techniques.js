/**
 * Utility functions for managing judo techniques
 */
const techniqueUtils = {
  getAllTechniquesForLevel(levels = null) {
    // Use provided level or get from appState
    const targetLevels = levels || appState.getLevels();

    // If targetLevels is an array, get techniques for any matching level
    if (Array.isArray(targetLevels)) {
      return techniqueData.filter((technique) =>
        // Check if any targetLevel is in the technique's levels array
        targetLevels.some((level) => technique.levels.includes(level))
      );
    }

    // Backward compatibility for single level
    return techniqueData.filter((technique) =>
      technique.levels.includes(targetLevels)
    );
  },

  getTechniquesForFamily(family, level = null) {
    // If family is "favorites", return favorite techniques
    if (family === "favorites") {
      return appState.favorites.getAllFavoriteTechniques();
    }

    const currentLevels = level || appState.getLevels();

    // Filter techniques by family and any of the current levels
    return techniqueData.filter(
      (technique) =>
        technique.family === family &&
        (Array.isArray(currentLevels)
          ? currentLevels.some((level) => technique.levels.includes(level))
          : technique.levels.includes(currentLevels))
    );
  },

  /**
   * Check if a technique matches the given level(s)
   * @param {Object} technique - Technique to check
   * @param {string|string[]} level - The skill level(s)
   * @returns {boolean} True if the technique is part of a level
   */
  matchesLevel(technique, level) {
    return Array.isArray(level)
      ? level.some((l) => technique.levels.includes(l))
      : technique.levels.includes(level);
  },

  /**
   * Build the random mode stored in the URL
   * @param {Object} options
   * @param {string[]|null} [options.families] - Families to pick from, null for all
   * @param {boolean} [options.onlyFavorites] - Whether to only pick favorites
   * @returns {string} "favorites", "global", or family names joined with ","
   */
  buildRandomMode({ families = null, onlyFavorites = false } = {}) {
    if (onlyFavorites) return "favorites";
    const allFamilies = appState.randomFamilies.all();
    if (
      !families ||
      allFamilies.every((family) => families.includes(family))
    ) {
      return "global";
    }
    return allFamilies.filter((family) => families.includes(family)).join(",");
  },

  /**
   * Read a random mode from the URL
   * @param {string|null} mode - "favorites", "global", or family names joined with ","
   * @returns {{onlyFavorites: boolean, families: string[]|null}}
   */
  parseRandomMode(mode) {
    if (mode === "favorites") return { onlyFavorites: true, families: null };
    if (!mode || mode === "global") return { onlyFavorites: false, families: null };
    const families = mode
      .split(",")
      .filter((family) => appState.randomFamilies.all().includes(family));
    return {
      onlyFavorites: false,
      families: families.length > 0 ? families : null,
    };
  },

  /**
   * Get the techniques a random pick can choose from
   * @param {Object} options
   * @param {string|string[]} [options.level] - The skill level(s)
   * @param {string[]|null} [options.families] - Families to pick from, null for all
   * @param {boolean} [options.onlyFavorites] - Whether to only pick favorites
   * @returns {Array} Matching techniques
   */
  getRandomPool({
    level = appState.getLevels(),
    families = null,
    onlyFavorites = false,
  } = {}) {
    return techniqueData.filter(
      (technique) =>
        this.matchesLevel(technique, level) &&
        (families === null || families.includes(technique.family)) &&
        (!onlyFavorites || appState.favorites.isFavorite(technique.name))
    );
  },

  getRandomTechnique(options = {}) {
    const { excludeIds = [] } = options;
    const techniques = this.getRandomPool(options).filter(
      (technique) => !excludeIds.includes(technique.name)
    );

    if (techniques.length === 0) {
      return null;
    }

    const randomIndex = Math.floor(Math.random() * techniques.length);
    return techniques[randomIndex];
  },

  /**
   * Navigate to a random technique with centralized tracking logic
   * @param {Object} options - Configuration options
   * @param {string|string[]} [options.level] - The skill level(s) (shodan, nidan, sandan)
   * @param {string[]|null} [options.families] - Optional families to limit the selection
   * @param {boolean} [options.onlyFavorites] - Whether to only select from favorites
   * @param {Function} options.router - Vue Router instance for navigation
   * @returns {Object} The selected random technique
   */
  navigateToRandomTechnique(options) {
    const {
      level = appState.getLevels(),
      families = null,
      onlyFavorites = false,
      router,
    } = options;

    // Save the random mode using state management
    // (changing mode resets the list of already shown techniques)
    const mode = this.buildRandomMode({ families, onlyFavorites });
    appState.randomTechniques.setRandomMode(mode);
    const poolOptions = this.parseRandomMode(mode);
    poolOptions.level = level;

    // Get previously shown techniques from state management
    let randomlyShownTechniques =
      appState.randomTechniques.getShownTechniques();

    // Reset if all techniques have been shown
    const availableTechniques = this.getRandomPool(poolOptions);
    const remaining = availableTechniques.filter(
      (technique) => !randomlyShownTechniques.includes(technique.name)
    );
    if (remaining.length === 0) {
      randomlyShownTechniques = [];
      appState.randomTechniques.saveShownTechniques([]);
    }

    // Get the next random technique
    const randomTechnique = this.getRandomTechnique({
      ...poolOptions,
      excludeIds: randomlyShownTechniques,
    });

    if (!randomTechnique) {
      console.log("No matching techniques available");
      return null;
    }

    // Add to shown list using state management
    appState.randomTechniques.addShownTechnique(randomTechnique.name);

    // The random mode travels in the URL so that browsing a technique
    // normally never shows the random "Next" button
    const target = {
      name: "TechniqueDetail",
      params: { technique: randomTechnique.name.toLowerCase() },
      query: { random: mode },
    };
    const currentRoute = router.currentRoute.value;
    const isDetailPage = currentRoute.name === "TechniqueDetail";
    if (isDetailPage) {
      router.replace(target);
    } else {
      router.push(target);
    }

    return randomTechnique;
  },

  /**
   * Normalize text for search: lowercase, no accents, no spaces or hyphens
   * @param {string} text - Text to normalize
   * @returns {string} Normalized text
   */
  normalizeSearch(text) {
    return (text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[\s-]+/g, "");
  },

  /**
   * Search techniques and katas by name or translated meaning
   * @param {string} query - Search text
   * @param {Function} t - Translation function
   * @returns {Array} Results with name, meaning and route, name matches first
   */
  search(query, t) {
    const needle = this.normalizeSearch(query);
    if (!needle) return [];

    const entries = [
      ...techniqueData.map((technique) => ({
        type: "technique",
        name: technique.name,
        meaning: t(`techniques.${technique.name.toLowerCase()}.description`),
        to: "/technique/" + encodeURIComponent(technique.name.toLowerCase()),
      })),
      ...kataData.map((kata) => ({
        type: "kata",
        name: kata.name,
        meaning: t(`katas.${kata.id}.subtitle`),
        to: "/kata/" + kata.id,
      })),
    ];

    const nameMatches = entries.filter((entry) =>
      this.normalizeSearch(entry.name).includes(needle)
    );
    const meaningMatches = entries.filter(
      (entry) =>
        !nameMatches.includes(entry) &&
        this.normalizeSearch(entry.meaning).includes(needle)
    );
    return [...nameMatches, ...meaningMatches];
  },
};
