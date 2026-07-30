import { MenuItem, TastingMenu, SupplierPartner, Review } from '../types';

export const IMAGES = {
  heroScallop: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaM06zdoSrnFjym_GoVRSIpeHHX2I-3MSUnZ5KJwUtRsFczUMtHcOo2UJmCbKs_dtEgAMMIx89yuz_3Ij33vgQj5epOWv733Ceg05K1lhM83lpImHG6T_vXi8kQa2ULxcT5iLfj-mW7CtGarJjtZ47bFFdwIG4fb2oW9TKqZhR88gP7aVgdaztb0rx2V9ndKammOUfb-12ZBO5swGUsAaGkVxdRLbo1lPRcYJoRjSs_x49109K1A",
  symphonyEarth: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbYutp2Fn0mVnjViWJ4DC82DW3Vm8e5zDcsAjBQsbt2LfMSuONFDDdXaK3yGjSO5Qc_wi9pcebqdVSz4LnJnZitOsKVfjFMDh3rK9uLljKJGajGZG3F7CUS72io7ADiWvbtK69PTKW9VXeNmoGrZlavkgDtN0q8FyzROJDSORPbZRrskvLPH_r-aqClVaXI6LpfHckf3HcNNUVcx42AzHf_t87PgSIvFDZzTOrGclkSKsTx_XbMw",
  celestialCitrus: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmKKBd4C-hrB15RgfZF1VHNR-zSsYC4aiu1V1Bwrb_K9qtlCOJSL9cnap5_oNoErz9cwOM7UGfG7qfrhI0HJqLwaMw-N5pm4W8DYVMqLM1Ct4JdlIY6cleqmDsvGlFgwvyIwv5c5ScnwcXcvOS84Vvr_XiTJPNATv9Ca3bHr5UEryHLiXtRVZWuoZAOQttd9auw6XDPDPz5RAnCnWMfNr9CaCN6g9jzjxkswYyHtyQVjMaM6nYOA",
  maritimeWhisper: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVJUf-OkpfI4nXDC9E0dJvCZOgueq7Xm9AYj2sIoFhmyLjmvUJr6sDd6kw-mse6wxdT1dEB3vVz9MVrcBXRkFGIQLzDg3kmu6x8TXJ9O1z5ioNVIDr32q_BBTWoL2AX2UwhExIq15TXNR2dWA0dI0_nWBE_npy71gSBizrYzJRpD1AR0q3vSRqw8Xs5bSfiNCDv0UblpyAWHW5apw9zHYO2MpaYZtZ7UxudKLu4D7UVIUJNUXuew",
  wineCellar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsu7ytk1hgkzY69dibyxz33g4I0yOndaaqZjq5X8PtBJIgC4htN7H3H3mZxSVmnFUbXV1Ty14f1uwp65pMEFw2wjaMMhoT9MMGBMq76ZBd309Dd0EMpUVo1mipl-98mbDl1Bd_e0ug0bQCu35RPUwKu_a8BCdScXTxAW9FVVFdcJuCRg_Meqp1W2LpaR39nhFAU8v6TOokY3UuANKfeWiLYPP-z3E4-KN_Iozs_eVVLz4V_K5jvw",
  chefAtPass: "https://lh3.googleusercontent.com/aida-public/AB6AXuCs6Gx2nMUJ7zYzkNDiWtSYJs5dMlXWLsFDemc9DHglpihdQrJ9kmh4G1aSfcx4u4yAKjGWHWx0VrTJsYnShiVIjf0JpiImRz7Ug8fvYakfk8BQeYUbvnjjtHJv8bPqzq4OEvHbotwXeQ7N88QLCMX_n2BVkuQRsdT8P8f3w88tvO4gigrfmj0xX1AsjZPYhSQpilCpKNu21uQtY63TH4qdk7jsCm_sLQl_K1Y3rNuRsqKKPUFJdw",
  truffleHarvest: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEv6BdBTpBA46JNwl2V4nK4fcBLq0Mi5fRycUur1EeRUQlc_srfJqTx7yrZ3ElNXgz-7Fy2i7oogFJdUMlev5-JuANe1typnkJUIK5r8XljkF_KzUce7nC_np6dBSk7rd6H5i_I8ocV7ZRwutMwPpD3Of2IfuTJKO7vndOK9kGdRTsRDSyMhyER6uHcK-9NljoxTQ5qghXN3i_eu6lINJwfexrBXBI0s_ahAKCKF73ia_zvMwBwg",
  scallopEmulsion: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOPDtd6Ah3NRMJ8Hx4fpOfYlYoCm9YzWOHzIigQUZNbJSPx_6doLgYQQMiTxUzMh0UjToA3N4jISRzIinThoIxf_GnPBRvWPEuqcuidcS8294bv7xC88r-hvlRkEHLzmrVIFXhHi4NGjoZrPW30K2_rUYxu75JJsaSZkcm0PF3psOvI8pfdh65RBXUPCEsuXznqpFs5zrOK0sO8-RI_T7ctW9XTfVfrIY9vhsk5brWLWTgTHP2gg",
  turbotDish: "https://lh3.googleusercontent.com/aida-public/AB6AXuAf1jxe4qQb4aOhZR43zNbAuwbE1eSeuRtoS6u1aOXbnIFRxxiJ_e1mh70nHdawzNfrXZnSCCHWN4I3LGvSnt8mYakzNLilTTlNEeSOXg6Vgz32OUjHzG8CDC9he7ZGffdaDKTEVYW_IxeZi8IHmMOij2eD6zkF0f_9Phwae1Gf0zfrkPsMUncLhsO0gGp-prvCLe3RPMz6MRLiefAw_lbP1m8Q9BQDnoPXyQ0l_B-fLHXsaMleow",
  wagyuBeef: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnk8JdxDlJWHFE15ESbCrjG5x9089--FrUTSbQo42fBWz-P4ZvQ__bzdMTBh_2eNX5tOa18XpngrFUcEpDUdcFVgi-vbZZ6ShsvWRU3v_7cFBGDMj6OcWDUahPe5go6vfuq5AW7UvoBailsv_rdrus1Bb3GBBuZ2jJiKibE4JYK3qB8OJquCTJwZMGU7Ux9TpLHwN3jCALEH2mWgqxqJozOP8cms-Fan6hbP_7yMDrOhvkk9z8Yg",
  celeriacDish: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYmHj0JmMzgh7A8VWQLjy2DMuKdwTpTgBjbuVaVCkq0tPcXDGN_zBRb-BwFXQ8OqnVVZhXc1OAG1wqXKzhzUsCK4saxWG-P-Civto5t9YGg1RqWzYnM6DumH5Vq-V3r61IhDwmrJgUQ3mvb2z0u6_9QJL8z8xPy3QJ32di8fOx2xytxRNP47w1py9vsAPJlc2FRZklwKl38GkvqBs3PkSSBGWdYtGtfm7JfuBXvWl5nuw5L9CFEw",
  chocolateSphere: "https://lh3.googleusercontent.com/aida-public/AB6AXuAH6hN_hby7yNMnrESn1votFQ5LtMb_5ztxjc1krG7BQ9HbbdYFQmlpYgJ5counpcQc5tzlIrYXb8Tb86mqnqK3roUfcRTd0yAy1v00f4ydYxrkAxRCU6APkwl3s2iVuqDhy3_trva8LpMtAkPCOitr4FmnZZLXQGN_FFi8AkIVzc1citBtV8bDKxJHHD0-E-OWqSBSnvftTGAKYZbL_-bBibNAu5T8kgnGmSICM59IJEwGZGa_7A",
  mapBackground: "https://lh3.googleusercontent.com/aida-public/AB6AXuAR1f9indkzJQk89L8ti9LCw0gGmk6dWp7prrmdXN2PpD40mYy4gkSHZ66up-B0LP6yO2lemJKpw27prW-ygKidXwZXgMVuwOSFdKKjZm70L4rJ7RokE08xnVcTpS_HJ98bJOQInddUv7lWXM-BjaxZ4xnkBNDOHHybk85IrsVJH2iA6N1S1Fdks9BKTDeWrcr2RRBsDzIlhNs5gtYVbz_i5NdgTvxfgGvA3k_FDDMPKe1BEFkoww",
  diningBanner: "https://lh3.googleusercontent.com/aida-public/AB6AXuAayqws2QYlvaldn-s0afCs7epPqWRMQwChYt7StqL5G4i4UjJlmTPTRuO279itLtdYquifZGd6lc23Ajv7heFlPxUx817TjQ9SPDyWDRO3heDM7PQoCMe7pab3aDr4XKCsfyOq6G3M3t4ES4Msy4b60ZKOtCk3Xsdyy6XkO9PcIWA5mhui-oY5FzuNvGKBkg3w1FXBOMCx0R99hf6dwZ2tiDWdHX0wOMtXQu36zKoQW5TvynREkg",
  aboutHero: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-o3vE6PfM1F7yXUs7hDmDy0asZhZUWd4Dl-O_QHgj_wruO2P8hspSRMpgNPiYZy3HFagbBMJb8oGYhKkxRInyqeUMIFD7oi0GO9bPMKv7J7ovBjc-GkHWTq-cuTIOfLoy1tWaQbiydZDUlhXBTTNKXnDofanJMRgK2s9LfQZtItgHWSb2KU4FtrA3TGmBdX0g1exY2l2Iqx9Zu4-KILyyMBUTQYXMm5iQ6-sfhw0OAWor7bdD0w",
  vintageStore: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLS2WCCyGbuUllNni9ecz3dmmhwbXXo3dfbLMx_NpPU9IbNPlqGfXfK1l3FjZE53eJyPwJcnRskKiy-Uga9GKkDWYE8hGFeT1d1UV2QSZLumtWs_anLlU-BqJSRy-f7vNoiaRqSIxl6bDD5Qw7v5Zq_SW-CZlECt_vegYYZAty4yw36b-GVGPrV2IvxxXOSSsCkH_8dZTyZ-Jw87xdqwDW46L5Fi_bImKZ3Rs4a86fKYNNkFJ5PA",
  chefJulian: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZcH9p_coZBqKGE20EbVMsbsgkGiqzDbbAQF_hrwewP2VyX7VwEwnn4sslFp6hhvnAi2TVBSu97FgDeAVo5tAUIYL7BUKo2sOjzI6O9m1jJd-KElZSupljLCG7Ny5BU7WpJbJFPaArkUkdPvPe9_pNFLrEJrH9MQISK222v69Cy_9VR__T6NYmDdjZdwvviDRBoWJdHPjbyjfFJqa7GrIHHjeJLiBN6QbXrvpJGBJQHA_PV1LeHw",
  vegetables: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBvWYNV7re-HwKba0uy6sYFQiej7CgJs8s2yNwr7W31DcMNp0dmPz8ZNvjPEvGsR3uXdMIOaqgHCiAMTmQfKj0aJpuU15Kkn5ZU5eMPBV7415iGCOmst0UecMSCVIFdvi9dRfSYE83qTeoIQGBeVcKISBYxTm_TRQyUfOJb2aVMnZTJN5D-AglX_WupScOqlRu9Pt107KPSG8-lEV9tvWt4RQCHDf128BuvE95KGBoGBR_9h6EeA",
  farmLandscape: "https://lh3.googleusercontent.com/aida-public/AB6AXuABFDO0ckxYFwyox_WCValFX8YmZI0Be_ta9dA7UPEF4Gvs50wPluaFkT7R2lENKT0WHnuyAUbJBHIvxhHv_NWa538OcZPuctudppnn1pU6jw22hsecQMmYEXTmauSSK6t3rnBv1LwD9OifbTnH56xEgEXZvDrU65QWQQFoziN-AYo8bw-vJIWi8sVL1jQESBf1jPFR4JeCWGdfEBvnLofefAewFlnzEAD6vHOZpMH_CN6r4kKoBA",
  macroIngredients: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbTGSaqOD1SjHcPHSPTCedo6Q_JgLsrCQJOs4ulDrJcF6hWcC8abIFv9rcdVL7tEYHMBS_fsS3R_2FHCfSQlzFEbtsuT-80tuhhiqM-ivubTWhOb4N0jFLbq8s15JWKPLgdll5kM74KDvmWemZKbhiXJU1KbQSm3x-Lx4b4qXmxF-g38LbLEusWwxhE2NVTazJ6bCLzUWSMOwCxpbpHa5-Va5FmoEsazLi1MiJvse6ncxrmeS6Mw",
};

export const CHEF_FEATURED_DISHES: MenuItem[] = [
  {
    id: 'symphony-earth',
    name: "Symphony of the Earth",
    frenchName: "Baked Celeriac & Black Truffle",
    category: 'entree',
    description: "Salt-baked celeriac root, black winter truffle emulsion, toasted hazelnut crunch, and hand-gathered wild sorrel.",
    ingredients: ["Celeriac", "Black Truffle", "Hazelnuts", "Wild Sorrel", "Aged Butter"],
    price: 6500,
    imageUrl: IMAGES.symphonyEarth,
    dietary: ['vegetarian', 'chef-signature'],
    origin: "Swat Valley & Margalla Foothills",
    winePairing: {
      name: "Vintage Reserve Chardonnay",
      vintage: "2021",
      region: "Estate Reserve Cellar",
      note: "Rich minerality with toasted almond finish complementing the earthy truffle notes."
    }
  },
  {
    id: 'maritime-whisper',
    name: "Maritime Whisper",
    frenchName: "Pan-Seared Scallops & Caviar",
    category: 'entree',
    description: "Pan-seared diver scallops, wild sea lettuce velvet, Oscietra caviar pearls, and citrus-infused sea foam.",
    ingredients: ["Diver Scallops", "Oscietra Caviar", "Sea Lettuce", "Yuzu Foam", "Samphire"],
    price: 8500,
    imageUrl: IMAGES.maritimeWhisper,
    dietary: ['pescatarian', 'chef-signature', 'gluten-free'],
    origin: "Coastal Arabian Sea Harvest",
    winePairing: {
      name: "Crisp Mineral Sauvignon Blanc",
      vintage: "2022",
      region: "Private Sommelier Cellar",
      note: "Razor-sharp salinity and flinty backbone that mirrors the sea lettuce and caviar."
    }
  },
  {
    id: 'celestial-citrus',
    name: "Celestial Citrus",
    frenchName: "Bergamot Tart & Burnt Honey Sorbet",
    category: 'dessert',
    description: "Deconstructed Meyer lemon and bergamot tart, candied finger lime pearls, Margalla wild honey sorbet, and 24-karat gold leaf.",
    ingredients: ["Meyer Lemon", "Bergamot", "Finger Lime", "Margalla Wild Honey", "Edible Gold"],
    price: 4200,
    imageUrl: IMAGES.celestialCitrus,
    dietary: ['vegetarian', 'chef-signature'],
    origin: "Swat Citrus Orchards",
    winePairing: {
      name: "Golden Botrytis Dessert Nectar",
      vintage: "2018",
      region: "Estate Sommelier Cellar",
      note: "Liquid honeyed silk with vibrant acidity that levitates the citrus notes."
    }
  }
];

export const FULL_MENU_ITEMS: MenuItem[] = [
  ...CHEF_FEATURED_DISHES,
  {
    id: 'turbot-majestique',
    name: "Golden Turbot Majestique",
    frenchName: "Wild Line-Caught Turbot",
    category: 'plat',
    description: "Wild roasted Atlantic turbot, smoked bone marrow reduction, braised baby leeks, and saffron emulsion.",
    ingredients: ["Wild Turbot", "Smoked Marrow", "Baby Leeks", "Saffron", "Herbal Essence"],
    price: 11500,
    imageUrl: IMAGES.turbotDish,
    dietary: ['pescatarian', 'gluten-free'],
    origin: "Artisanal Deep Sea Catch",
    winePairing: {
      name: "Grand Reserve White Blend",
      vintage: "2020",
      region: "Estate Cellar",
      note: "Voluptuous, creamy oak weight harmonizing with roasted bone marrow."
    }
  },
  {
    id: 'wagyu-a5',
    name: "A5 Miyazaki Wagyu Rossini",
    frenchName: "Seared A5 Wagyu & Black Garlic",
    category: 'plat',
    description: "Seared Miyazaki A5 Tenderloin, pan-seared rich reduction, black garlic jus, and pomme soufflé cylinder.",
    ingredients: ["Miyazaki A5 Wagyu", "Black Garlic", "Truffle Jus", "Crisp Potato Cylinder"],
    price: 16500,
    imageUrl: IMAGES.wagyuBeef,
    dietary: ['chef-signature'],
    origin: "Miyazaki Prefecture & Artisanal Import",
    winePairing: {
      name: "Vintage Premier Cabernet Sauvignon",
      vintage: "2016",
      region: "Private Cellar Vault",
      note: "Silky tannins, violet floral aromatics, and velvet depth to cut through rich fat."
    }
  },
  {
    id: 'celeriac-truffle-bake',
    name: "Celeriac & Black Diamond Truffle",
    frenchName: "Salt-Roasted Celeriac Root",
    category: 'plat',
    description: "Whole salt-baked root with caramelized onion reduction, shaved Winter Black Truffle, and smoked chive oil.",
    ingredients: ["Salt-baked Celeriac", "Winter Truffle", "Caramelized Onion", "Chive Oil"],
    price: 7800,
    imageUrl: IMAGES.celeriacDish,
    dietary: ['vegetarian', 'gluten-free'],
    origin: "Islamabad Foothills Organic Estate",
    winePairing: {
      name: "Rhône Valley Style White Reserve",
      vintage: "2019",
      region: "Master Cellar",
      note: "Hazelnut notes and honeyed complexity matching the root caramel."
    }
  },
  {
    id: 'scallop-veloute',
    name: "Pan-Seared Scallop in Jade Emulsion",
    frenchName: "Herb Coulis & Crisp Radish",
    category: 'entree',
    description: "Seared sea scallop resting on green herb coulis, crisp radish ribbons, and verbena-scented oil.",
    ingredients: ["Scallop", "Sorrel", "Parsley Coulis", "Verbena", "Radish"],
    price: 7200,
    imageUrl: IMAGES.scallopEmulsion,
    dietary: ['pescatarian', 'gluten-free'],
    origin: "Fresh Arabian Sea Catch",
    winePairing: {
      name: "Single Vineyard Sauvignon",
      vintage: "2021",
      region: "Estate Vault",
      note: "Laser-focused herbal purity and intense limestone minerality."
    }
  },
  {
    id: 'chocolate-sphere-lumina',
    name: "Lumina Dark Chocolate Sphere",
    frenchName: "72% Dark Chocolate & Coffee Core",
    category: 'dessert',
    description: "Handcrafted 72% Valrhona Guanaja chocolate sphere, molten roasted coffee core, gold leaf crisp, and hazelnut praliné.",
    ingredients: ["72% Dark Chocolate", "Roasted Artisanal Coffee", "Praliné", "Edible Gold"],
    price: 3800,
    imageUrl: IMAGES.chocolateSphere,
    dietary: ['vegetarian'],
    origin: "Valrhona & Artisanal Roastery",
    winePairing: {
      name: "Aged Single Vintage Port",
      vintage: "2010",
      region: "Sommelier Cellar",
      note: "Toffee, dried fig, and rich mocha undertones that complement dark cacao."
    }
  }
];

export const TASTING_MENUS: TastingMenu[] = [
  {
    id: 'grand-eloquence',
    title: "The Grand L'ÉLOQUENCE Experience",
    frenchTitle: "8-Course Signature Gastronomy Journey",
    coursesCount: 8,
    pricePerPerson: 28000,
    winePairingPrice: 14000,
    description: "An immersive 8-course gastronomic symphony curating Chef Julian Vane's rarest discoveries of land, sea, and mountain soil.",
    courses: [
      {
        courseNumber: 1,
        dishName: "Amuse-Bouche of Sea & Forest",
        frenchName: "Welcoming Starter",
        description: "Crisp tapioca tile with sea urchin foam and pine needle oil.",
        wineMatch: "Vintage Sparkling Cuvee 2018"
      },
      {
        courseNumber: 2,
        dishName: "Symphony of the Earth",
        frenchName: "Earth & Truffle",
        description: "Salt-baked celeriac root, black truffle emulsion, hazelnut crunch.",
        wineMatch: "Vintage Reserve Chardonnay 2021"
      },
      {
        courseNumber: 3,
        dishName: "Maritime Whisper",
        frenchName: "Scallops & Caviar",
        description: "Pan-seared diver scallop, sea lettuce velvet, Oscietra caviar pearls.",
        wineMatch: "Crisp Mineral Sauvignon Blanc 2022"
      },
      {
        courseNumber: 4,
        dishName: "Seared Glazed Artisanal Delicacy",
        frenchName: "Fruit Reduction & Brioche",
        description: "Seared delicate pairing with wild berry reduction and toasted brioche cloud.",
        wineMatch: "Late Harvest Dessert Nectar 2019"
      },
      {
        courseNumber: 5,
        dishName: "Golden Turbot Majestique",
        frenchName: "Wild Roasted Turbot",
        description: "Atlantic turbot roasted on the bone, smoked marrow, saffron reduction.",
        wineMatch: "Grand Reserve White Blend 2020"
      },
      {
        courseNumber: 6,
        dishName: "A5 Miyazaki Wagyu Rossini",
        frenchName: "Miyazaki Beef & Truffle Jus",
        description: "Miyazaki A5 tenderloin, black garlic jus, pomme soufflé cylinder.",
        wineMatch: "Vintage Premier Cabernet Sauvignon 2016"
      },
      {
        courseNumber: 7,
        dishName: "Pre-Dessert Herbal Infusion",
        frenchName: "Rosemary & Citrus Granita",
        description: "Wild rosemary granita, kaffir lime pearls, blossom honey droplets.",
        wineMatch: "Cleansing Palate Infusion"
      },
      {
        courseNumber: 8,
        dishName: "Celestial Citrus & Chocolate Lumina",
        frenchName: "Citrus Tart & Dark Chocolate Sphere",
        description: "Duo of Meyer lemon tart and 72% molten chocolate sphere with 24k gold leaf.",
        wineMatch: "Aged Single Vintage Reserve / Port 2010"
      }
    ]
  },
  {
    id: 'seasonal-flora',
    title: "Flora & Terroir (Vegetarian Tasting)",
    frenchTitle: "6-Course Botanical & Garden Tasting",
    coursesCount: 6,
    pricePerPerson: 22000,
    winePairingPrice: 11000,
    description: "A celebrating tribute to organic micro-farms in the Margalla Hills, wild mountain mushrooms, heirloom tubers, and herbal extracts.",
    courses: [
      {
        courseNumber: 1,
        dishName: "Garden Blossom Infusion",
        frenchName: "Wild Herb Consommé",
        description: "Clarified vegetable broth steeped with lemon verbena, chervil, and gold leaf.",
        wineMatch: "Grand Reserve Dry Riesling 2020"
      },
      {
        courseNumber: 2,
        dishName: "Symphony of Celeriac",
        frenchName: "Celeriac & Black Truffle",
        description: "Salt-baked root, black winter truffle emulsion, hazelnut crisp.",
        wineMatch: "Reserve Chardonnay 2021"
      },
      {
        courseNumber: 3,
        dishName: "Morel Mushroom Tartlet",
        frenchName: "Wild Mountain Morels",
        description: "Wild spring morels glazed with herbal glaze, smoked butter, mountain cheese cloud.",
        wineMatch: "Artisanal Aged White Reserve 2018"
      },
      {
        courseNumber: 4,
        dishName: "Charred Heirloom Baby Artichoke",
        frenchName: "Roasted Artichoke & Shallot",
        description: "Herbal glaze, pine nut emulsion, pickled shallot blossoms.",
        wineMatch: "Estate White Blend 2021"
      },
      {
        courseNumber: 5,
        dishName: "Artisanal Aged Farmhouse Cheeses",
        frenchName: "Local & Imported Cheese Selection",
        description: "Selection of aged cheeses served with local raw honeycomb and crisp lavash.",
        wineMatch: "Grand Vintage Red 2017"
      },
      {
        courseNumber: 6,
        dishName: "Celestial Citrus Symphony",
        frenchName: "Citrus & Bergamot Sorbet",
        description: "Deconstructed citrus, bergamot sorbet, gold leaf.",
        wineMatch: "Golden Botrytis Dessert Nectar 2018"
      }
    ]
  }
];

export const SUPPLIERS: SupplierPartner[] = [
  {
    id: 'swat-truffles',
    name: "Margalla & Swat Organic Estate",
    location: "Swat Valley & Margalla Hills",
    produce: "Wild Truffles, Micro-Greens & Honey",
    description: "Dedicated mountain foragers and organic farms cultivating pure herbs, wild mushrooms, and raw mountain honey.",
    imageUrl: IMAGES.truffleHarvest
  },
  {
    id: 'arabian-seafood',
    name: "Coastal Arabian Sea Harvest",
    location: "Arabian Sea Coast",
    produce: "Hand-Dived Scallops & Wild Turbot",
    description: "Sustainable artisanal fisheries delivering wild caught sea produce daily in temperature-controlled transport.",
    imageUrl: IMAGES.maritimeWhisper
  },
  {
    id: 'hunza-dairy',
    name: "Hunza Valley Dairy Farm",
    location: "Hunza Valley, Gilgit-Baltistan",
    produce: "Artisanal Butter, Cream & Aged Cheese",
    description: "High-altitude heritage cattle grazing on mountain pastures producing rich cream with deep nuttiness.",
    imageUrl: IMAGES.vegetables
  },
  {
    id: 'f6-gardens',
    name: "F-6 Botanical Micro-Farm",
    location: "Sector F-6, Islamabad",
    produce: "Biodynamic Micro-Greens & Citrus",
    description: "In-house urban hydroponic garden yielding fresh herbs, edible flowers, and fragrant finger limes.",
    imageUrl: IMAGES.farmLandscape
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'guide-review',
    author: "International Dining Review 2024",
    source: "Inspector's Choice",
    rating: 5,
    quote: "Julian Vane operates at the absolute peak of contemporary fine dining in F-6 Islamabad. Every plate is an awe-inspiring union of technical perfection and poetic restraint.",
    date: "November 2024"
  },
  {
    id: '50best',
    author: "Asian Culinary Excellence",
    source: "Top Destination Islamabad",
    rating: 5,
    quote: "L'ÉLOQUENCE redefines luxury dining in Pakistan. Silence, elegant architecture, and flavor harmonize into an unforgettable 3-hour journey.",
    date: "October 2024"
  },
  {
    id: 'food-critic',
    author: "The Capital Gourmet",
    source: "Islamabad Food & Lifestyle",
    rating: 5,
    quote: "The Maritime Whisper dish alone merits a trip across the city. A masterclass in texture, acidity, and raw emotional resonance.",
    date: "September 2024"
  }
];
