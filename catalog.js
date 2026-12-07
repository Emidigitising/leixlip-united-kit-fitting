// Leixlip United demo club shop catalogue. Prices are euro incl. VAT.
// Initials: max 5 characters, +€5 per garment.
const KIDS = ["Age 4", "Age 6", "Age 8", "Age 10"];
const YOUTH_ADULT = ["Age 12", "Age 14", "S", "M", "L", "XL", "XXL", "XXXL"];
const ALL_SIZES = [...KIDS, ...YOUTH_ADULT];
const ADULT = ["S", "M", "L", "XL", "XXL", "XXXL"];
const priced = (kids, adult) => Object.fromEntries([...KIDS.map(s => [s, kids]), ...YOUTH_ADULT.map(s => [s, adult])]);
const flat = (sizes, p) => Object.fromEntries(sizes.map(s => [s, p]));
const SOCKS_ALL = { "X-Small (12.5-2)": 2, "Small (2.5-5)": 2, "Medium (5.5-7.5)": 2.5, "Large (8.5-11)": 2.5 };
const INIT = 5; // € per initialled garment
const ONE = (label = "Initials") => [{ label, max: 5, add: INIT }];

window.CATALOG = [
  { group: "Bundles", id: "pack1-kids", name: "Kids Bundle 1 (Tee, Playing Shorts, Team Socks)", price: 37,
    parts: [["Tee", KIDS], ["Playing Shorts", KIDS], ["Team Socks", ["X-Small (12.5-2)", "Small (2.5-5)", "Medium (5.5-7.5)"]]],
    initials: ONE("Tee initials") },
  { group: "Bundles", id: "pack1-adult", name: "Youth & Adult Bundle 1 (Tee, Playing Shorts, Team Socks)", price: 42,
    parts: [["Tee", YOUTH_ADULT], ["Playing Shorts", YOUTH_ADULT], ["Team Socks", ["Small (2.5-5)", "Medium (5.5-7.5)", "Large (8.5-11)"]]],
    initials: ONE("Tee initials") },
  { group: "Bundles", id: "pack2-kids", name: "Kids Bundle 2 (Tee, Quarter-Zip, Playing Shorts, Team Socks)", price: 65,
    parts: [["Tee", KIDS], ["Quarter-Zip", KIDS], ["Playing Shorts", KIDS], ["Team Socks", ["X-Small (12.5-2)", "Small (2.5-5)", "Medium (5.5-7.5)"]]],
    initials: [{ label: "Tee initials", max: 5, add: INIT }, { label: "Quarter-Zip initials", max: 5, add: INIT }] },
  { group: "Bundles", id: "pack2-adult", name: "Adult Bundle 2 (Tee, Quarter-Zip, Playing Shorts, Team Socks)", price: 74,
    parts: [["Tee", YOUTH_ADULT], ["Quarter-Zip", YOUTH_ADULT], ["Playing Shorts", YOUTH_ADULT], ["Team Socks", ["Small (2.5-5)", "Medium (5.5-7.5)", "Large (8.5-11)"]]],
    initials: [{ label: "Tee initials", max: 5, add: INIT }, { label: "Quarter-Zip initials", max: 5, add: INIT }] },
  { group: "Bundles", id: "pack-managers", name: "Coaches Bundle (Tee, Quarter-Zip, Playing Shorts, Team Socks)", price: 85,
    parts: [["Tee", ["XS", ...ADULT]], ["Quarter-Zip", ["XS", ...ADULT]], ["Playing Shorts", ["XS", ...ADULT]], ["Team Socks", ["Small (2.5-5)", "Medium (5.5-7.5)", "Large (8.5-11)"]]],
    initials: [{ label: "Tee initials", max: 5, add: INIT }, { label: "Quarter-Zip initials", max: 5, add: INIT }] },

  { group: "Playing kit", id: "tshirt", name: "Crested Training Tee", sizes: priced(16, 19), initials: ONE() },
  { group: "Playing kit", id: "shorts", name: "Embroidered Playing Shorts", sizes: priced(11, 13), note: "Age 4-6 is one size, Age 8-10 is one size" },
  { group: "Playing kit", id: "socks", name: "Team Socks", sizes: SOCKS_ALL },
  { group: "Playing kit", id: "zip", name: "Crested Quarter-Zip Top", sizes: priced(23, 27), initials: ONE() },
  { group: "Playing kit", id: "hoodie", name: "Crested Hooded Sweatshirt", sizes: priced(33, 40), initials: ONE() },
  { group: "Playing kit", id: "pants", name: "Crested Track Pants", sizes: priced(24, 28), initials: ONE() },
  { group: "Playing kit", id: "rain", name: "Crested Shower Jacket", sizes: priced(22, 27), initials: ONE() },
  { group: "Playing kit", id: "rain-hi", name: "Premium Weather Jacket", sizes: priced(37, 45), initials: ONE() },
  { group: "Playing kit", id: "bomber", name: "Crested Bomber Coat", sizes: priced(50, 63), initials: ONE() },
  { group: "Playing kit", id: "polo", name: "Crested Polo Top", sizes: flat(ADULT, 27), colours: ["Red", "Yellow"], initials: ONE() },

  { group: "Coaching staff", id: "mgr-tshirt", name: "Coaches Crested Tee", sizes: flat(["XS", ...ADULT], 19), initials: ONE() },
  { group: "Coaching staff", id: "mgr-zip", name: "Coaches Quarter-Zip Top", sizes: flat(["Age 12", "Age 14", ...ADULT], 27), initials: ONE() },
  { group: "Coaching staff", id: "mgr-coat", name: "Coaches Winter Parka", sizes: flat(ADULT, 74), initials: ONE() },

  { group: "Kit bags", id: "players-bag", name: "Kit Holdall", price: 31, initials: ONE() },
  { group: "Kit bags", id: "backpack", name: "Training Rucksack", price: 30, initials: ONE() },

  { group: "Extras", id: "other", name: "Custom item (describe below)", other: true },
];
