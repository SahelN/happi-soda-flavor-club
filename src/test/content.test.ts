import { describe, expect, it } from "vitest";

import { content, exampleStores, flavorOrder, getFilteredStores, locales, mocktailOrder } from "@/lib/content";

describe("hÄppi Club content", () => {
  it("provides four flavors and four complete recipes in every language", () => {
    for (const locale of locales) {
      const copy = content[locale];
      expect(Object.keys(copy.flavors)).toHaveLength(4);
      expect(flavorOrder.every((id) => copy.flavors[id].description.length > 0)).toBe(true);
      expect(mocktailOrder.every((id) => copy.mocktailsPage.items[id].ingredients.length >= 4)).toBe(true);
      expect(mocktailOrder.every((id) => copy.mocktailsPage.items[id].steps.length >= 3)).toBe(true);
    }
  });

  it("keeps the required concept attribution in every language", () => {
    for (const locale of locales) {
      expect(content[locale].footer.concept).toBe("Konceptdemo av Sahel Naghshineh – ej officiell");
    }
  });
});

describe("store city filtering", () => {
  it("returns every example store for the all-cities filter", () => {
    expect(getFilteredStores("all")).toEqual(exampleStores);
  });

  it("returns only stores in the selected city", () => {
    const result = getFilteredStores("Malmö");
    expect(result).toHaveLength(2);
    expect(result.every((store) => store.city === "Malmö")).toBe(true);
  });
});
