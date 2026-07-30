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
    frenchName: "Symphonie de la Terre",
    category: 'entree',
    description: "Salt-baked celeriac root, black Périgord truffle emulsion, toasted hazelnut crunch, and hand-gathered wood sorrel.",
    ingredients: ["Celeriac", "Black Périgord Truffle", "Hazelnuts", "Wood Sorrel", "Aged Butter"],
    price: 68,
    imageUrl: IMAGES.symphonyEarth,
    dietary: ['vegetarian', 'chef-signature'],
    origin: "Dordogne & Piedmont",
    winePairing: {
      name: "Meursault 1er Cru 'Les Charmes'",
      vintage: "2019",
      region: "Domaine Roulot, Burgundy",
      note: "Rich minerality with toasted almond finish complementing the earthy truffle notes."
    }
  },
  {
    id: 'maritime-whisper',
    name: "Maritime Whisper",
    frenchName: "Chuchotement Maritime",
    category: 'entree',
    description: "Pan-seared Brittany diver scallop, wild sea lettuce velvet, Oscietra caviar pearls, and citrus-infused sea foam.",
    ingredients: ["Brittany Scallops", "Oscietra Caviar", "Sea Lettuce", "Yuzu Foam", "Samphire"],
    price: 85,
    imageUrl: IMAGES.maritimeWhisper,
    dietary: ['pescatarian', 'chef-signature', 'gluten-free'],
    origin: "Saint-Brieuc Bay",
    winePairing: {
      name: "Chablis Grand Cru 'Les Clos'",
      vintage: "2020",
      region: "Domaine Dauvissat, Burgundy",
      note: "Razor-sharp salinity and flinty backbone that mirrors the sea lettuce and caviar."
    }
  },
  {
    id: 'celestial-citrus',
    name: "Celestial Citrus",
    frenchName: "Agrumes Célestes",
    category: 'dessert',
    description: "Deconstructed Meyer lemon and bergamot tart, candied finger lime pearls, burnt honey sorbet, and 24-karat gold leaves.",
    ingredients: ["Meyer Lemon", "Bergamot", "Finger Lime", "Provencal Honey", "Edible Gold"],
    price: 42,
    imageUrl: IMAGES.celestialCitrus,
    dietary: ['vegetarian', 'chef-signature'],
    origin: "Menton Coast",
    winePairing: {
      name: "Château d'Yquem Sauternes",
      vintage: "2015",
      region: "Bordeaux, France",
      note: "Liquid honeyed silk with vibrant botrytis acidity that levitates the citrus notes."
    }
  }
];

export const FULL_MENU_ITEMS: MenuItem[] = [
  ...CHEF_FEATURED_DISHES,
  {
    id: 'turbot-majestique',
    name: "Golden Turbot Majestique",
    frenchName: "Turbot Sauvage de Ligne",
    category: 'plat',
    description: "Wild line-caught Atlantic turbot roasted on the bone, smoked bone marrow reduction, braised baby leeks, and saffron emulsion.",
    ingredients: ["Wild Turbot", "Smoked Marrow", "Baby Leeks", "Saffron", "Noilly Prat"],
    price: 110,
    imageUrl: IMAGES.turbotDish,
    dietary: ['pescatarian', 'gluten-free'],
    origin: "Coast of Brittany",
    winePairing: {
      name: "Batard-Montrachet Grand Cru",
      vintage: "2018",
      region: "Domaine Leflaive",
      note: "Voluptuous, creamy oak weight harmonizing with roasted bone marrow."
    }
  },
  {
    id: 'wagyu-a5',
    name: "A5 Miyazaki Wagyu Rossini",
    frenchName: "Bœuf Wagyu A5 & Foie Gras Poêlé",
    category: 'plat',
    description: "Seared Miyazaki A5 Tenderloin, pan-browned Hudson Valley foie gras, black garlic jus, and pomme soufflé cylinder.",
    ingredients: ["Miyazaki A5 Wagyu", "Foie Gras", "Black Garlic", "Truffle Jus", "Kurobuta Pork Fat"],
    price: 145,
    imageUrl: IMAGES.wagyuBeef,
    dietary: ['chef-signature'],
    origin: "Miyazaki Prefecture, Japan",
    winePairing: {
      name: "Château Margaux Premier Grand Cru",
      vintage: "2012",
      region: "Margaux, Bordeaux",
      note: "Silky tannins, violet floral aromatics, and velvet depth to cut through rich fat."
    }
  },
  {
    id: 'celeriac-truffle-bake',
    name: "Celeriac & Black Diamond Truffle",
    frenchName: "Céleri-Rave Cuit en Croûte de Sel",
    category: 'plat',
    description: "Whole salt-baked root with caramelized onion reduction, shaved Winter Black Truffle, and smoked chive oil.",
    ingredients: ["Salt-baked Celeriac", "Winter Truffle", "Caramelized Onion", "Chive Oil"],
    price: 78,
    imageUrl: IMAGES.celeriacDish,
    dietary: ['vegetarian', 'gluten-free'],
    origin: "Loire Valley Organic Garden",
    winePairing: {
      name: "Hermitage Blanc 'Chante-Alouette'",
      vintage: "2017",
      region: "M. Chapoutier, Rhône",
      note: "Waxy texture, hazelnut notes, and honeyed complexity matching the root caramel."
    }
  },
  {
    id: 'scallop-veloute',
    name: "Brittany Scallop in Jade Emulsion",
    frenchName: "Coquille St-Jacques au Jus d'Herbes",
    category: 'entree',
    description: "Seared sea scallop resting on green herb coulis, crisp radish ribbons, and verbena-scented oil.",
    ingredients: ["Scallop", "Sorrel", "Parsley Coulis", "Verbena", "Radish"],
    price: 72,
    imageUrl: IMAGES.scallopEmulsion,
    dietary: ['pescatarian', 'gluten-free'],
    origin: "English Channel",
    winePairing: {
      name: "Sancerre 'Monts Damnés'",
      vintage: "2021",
      region: "Pascal Cotat, Loire",
      note: "Laser-focused herbal purity and intense limestone minerality."
    }
  },
  {
    id: 'chocolate-sphere-lumina',
    name: "Lumina Dark Chocolate Sphere",
    frenchName: "Sphère de Chocolat Noir & Café Grand Cru",
    category: 'dessert',
    description: "Handcrafted 72% Valrhona Guanaja chocolate sphere, molten Ethiopian coffee core, gold leaf crisp, and hazelnut praliné.",
    ingredients: ["72% Valrhona Guanaja", "Ethiopian Yirgacheffe Coffee", "Praliné", "Edible Gold"],
    price: 38,
    imageUrl: IMAGES.chocolateSphere,
    dietary: ['vegetarian'],
    origin: "Valrhona Estate & Sidama",
    winePairing: {
      name: "Taylor Fladgate Very Old Single Harvest Port",
      vintage: "1970",
      region: "Douro Valley, Portugal",
      note: "Toffee, dried fig, and rich mocha undertones that complement dark cacao."
    }
  }
];

export const TASTING_MENUS: TastingMenu[] = [
  {
    id: 'grand-eloquence',
    title: "The Grand L'Éloquence Experience",
    frenchTitle: "Menu Dégustation L'Éloquence in 8 Actes",
    coursesCount: 8,
    pricePerPerson: 380,
    winePairingPrice: 220,
    description: "An immersive 8-course gastronomic symphony curating Chef Julian Vane's rarest discoveries of land, sea, and forest.",
    courses: [
      {
        courseNumber: 1,
        dishName: "Amuse-Bouche of Sea & Forest",
        frenchName: "Éveil des Sens",
        description: "Crisp tapioca tile with sea urchin foam and pine needle oil.",
        wineMatch: "Dom Pérignon Vintage 2013 Brut Champagne"
      },
      {
        courseNumber: 2,
        dishName: "Symphony of the Earth",
        frenchName: "Symphonie de la Terre",
        description: "Salt-baked celeriac root, black truffle emulsion, hazelnut crunch.",
        wineMatch: "Meursault 1er Cru 'Les Charmes' 2019"
      },
      {
        courseNumber: 3,
        dishName: "Maritime Whisper",
        frenchName: "Chuchotement Maritime",
        description: "Pan-seared Brittany scallop, sea lettuce velvet, Oscietra caviar pearls.",
        wineMatch: "Chablis Grand Cru 'Les Clos' 2020"
      },
      {
        courseNumber: 4,
        dishName: "Foie Gras Poêlé au Cassis",
        frenchName: "Foie Gras Poêlé",
        description: "Pan-seared duck liver with wild blackcurrant reduction and toasted brioche cloud.",
        wineMatch: "Château Rieussec Sauternes 1er Grand Cru 2016"
      },
      {
        courseNumber: 5,
        dishName: "Golden Turbot Majestique",
        frenchName: "Turbot Sauvage de Ligne",
        description: "Atlantic turbot roasted on the bone, smoked marrow, saffron reduction.",
        wineMatch: "Batard-Montrachet Grand Cru 2018"
      },
      {
        courseNumber: 6,
        dishName: "A5 Miyazaki Wagyu Rossini",
        frenchName: "Bœuf Wagyu A5 & Truffe Noire",
        description: "Miyazaki A5 tenderloin, black garlic jus, pomme soufflé cylinder.",
        wineMatch: "Château Margaux Premier Grand Cru Classé 2012"
      },
      {
        courseNumber: 7,
        dishName: "Pre-Dessert Herbal Infusion",
        frenchName: "Granité au Romarin & Citron Vert",
        description: "Wild rosemary granite, kaffir lime pearls, blossom honey droplets.",
        wineMatch: "Cleansing Palate Infusion"
      },
      {
        courseNumber: 8,
        dishName: "Celestial Citrus & Chocolate Lumina",
        frenchName: "Agrumes Célestes & Sphère de Chocolat",
        description: "Duo of Meyer lemon tart and 72% Valrhona molten sphere with 24k gold leaf.",
        wineMatch: "Château d'Yquem 2015 / Taylor Fladgate Port 1970"
      }
    ]
  },
  {
    id: 'seasonal-flora',
    title: "Flora & Terroir (Vegetarian Tasting)",
    frenchTitle: "Menu Botanique en 6 Actes",
    coursesCount: 6,
    pricePerPerson: 290,
    winePairingPrice: 170,
    description: "A celebrating tribute to biodynamic French micro-farms, wild mushrooms, heirloom tubers, and herbal extracts.",
    courses: [
      {
        courseNumber: 1,
        dishName: "Garden Blossom Infusion",
        frenchName: "Consommé d'Herbes Sauvages",
        description: "Clarified vegetable broth steeped with lemon verbena, chervil, and gold leaf.",
        wineMatch: "Riesling Grand Cru Clos Sainte Hune 2017"
      },
      {
        courseNumber: 2,
        dishName: "Symphony of Celeriac",
        frenchName: "Céleri à la Truffe Noire",
        description: "Salt-baked root, black Périgord emulsion, hazelnut crisp.",
        wineMatch: "Meursault 1er Cru 2019"
      },
      {
        courseNumber: 3,
        dishName: "Morel Mushroom Tartlet",
        frenchName: "Tartelette aux Morilles des Bois",
        description: "Wild spring morels glazed with vin jaune, smoked butter, mountain cheese cloud.",
        wineMatch: "Château-Chalon Vin Jaune 2014"
      },
      {
        courseNumber: 4,
        dishName: "Charred Heirloom Baby Artichoke",
        frenchName: "Artichaut Poivrade Rôti",
        description: "Barigoule glaze, pine nut emulsion, pickled shallot blossoms.",
        wineMatch: "Châteauneuf-du-Pape Blanc 2020"
      },
      {
        courseNumber: 5,
        dishName: "Artisanal Aged Farmhouse Cheeses",
        frenchName: "Sélect de Fromages Affinés",
        description: "Selection from Master Affineur Bernard Antony with honeycomb.",
        wineMatch: "Echezeaux Grand Cru Domaine de la Romanée-Conti 2015"
      },
      {
        courseNumber: 6,
        dishName: "Celestial Citrus Symphony",
        frenchName: "Agrumes Célestes",
        description: "Deconstructed citrus, bergamot sorbet, gold leaf.",
        wineMatch: "Château d'Yquem Sauternes 2015"
      }
    ]
  }
];

export const SUPPLIERS: SupplierPartner[] = [
  {
    id: 'perigord-truffles',
    name: "Maison Poinset",
    location: "Dordogne, France",
    produce: "Wild Périgord Black Truffles",
    description: "Three generations of truffle hounds seeking mature Tuber melanosporum in chalky oak groves.",
    imageUrl: IMAGES.truffleHarvest
  },
  {
    id: 'brittany-seafood',
    name: "Cap de Saint-Brieuc",
    location: "Brittany Coast",
    produce: "Hand-Dived Sea Scallops & Wild Turbot",
    description: "Sustainable artisanal divers harvesting pristine shellfish daily from cold tidal waters.",
    imageUrl: IMAGES.maritimeWhisper
  },
  {
    id: 'normandy-dairy',
    name: "Ferme du Val de Saâne",
    location: "Normandy, France",
    produce: "Raw Jersey Cow Butter & Cream",
    description: "Heritage cows grazing on coastal grass producing butter with unmatched fat density and hazelnut sweetness.",
    imageUrl: IMAGES.vegetables
  },
  {
    id: 'provence-organic',
    name: "Les Jardins de la Paix",
    location: "Provence, France",
    produce: "Bio-dynamic Heirloom Micro-greens & Citrus",
    description: "Sun-drenched Mediterranean soil yielding aromatic finger limes, Meyer lemon, and wild herbs.",
    imageUrl: IMAGES.farmLandscape
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'michelin',
    author: "Michelin Guide 2024",
    source: "Inspector's Choice",
    rating: 5,
    quote: "Julian Vane operates at the absolute peak of contemporary French haute cuisine. Every plate is an awe-inspiring union of technical perfection and poetic restraint.",
    date: "November 2024"
  },
  {
    id: '50best',
    author: "World's 50 Best Restaurants",
    source: "Ranked #4 Worldwide",
    rating: 5,
    quote: "L'ÉLOQUENCE redefines the luxury dining room. Silence, space, and flavor harmonize into an unforgettable 3-hour theatrical journey.",
    date: "October 2024"
  },
  {
    id: 'le-figaro',
    author: "François-Régis Gaudry",
    source: "Le Figaro Gastronomie",
    rating: 5,
    quote: "The Maritime Whisper dish alone merits a transatlantic voyage. A masterclass in texture, acidity, and raw emotional resonance.",
    date: "September 2024"
  }
];
