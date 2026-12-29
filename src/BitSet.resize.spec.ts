import { bitsetTest } from "./testUtils";

bitsetTest(({ name, build, arrayEqual }) => {
  describe(name, () => {
    it("Testing resize", () => {
      const ai = [1, 2, 4, 3 * 32];
      const mb = build(ai);
      const words = mb.words; // switch to bitset
      expect(words.length).toBe(8); // default start size
    });
  });
});
