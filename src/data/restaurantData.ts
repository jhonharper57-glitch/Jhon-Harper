import { MenuItem, TastingMenu, SupplierPartner, Review } from '../types';

import pakistaniMuttonKarahiImg from '../assets/images/pakistani_mutton_karahi_1785419484721.jpg';
import chickenBiryaniLuxuryImg from '../assets/images/chicken_biryani_luxury_1785419501814.jpg';
import chineseSichuanBeefImg from '../assets/images/chinese_sichuan_beef_1785419518419.jpg';
import chineseDimSumImg from '../assets/images/chinese_dim_sum_1785419537598.jpg';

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
  muttonKarahi: pakistaniMuttonKarahiImg,
  chickenBiryani: chickenBiryaniLuxuryImg,
  sichuanBeef: chineseSichuanBeefImg,
  dimSum: chineseDimSumImg
};

export const CHEF_FEATURED_DISHES: MenuItem[] = [
  {
    id: 'mutton-karahi-royale',
    name: "Royal Mutton Karahi",
    subName: "Traditional Clay Wok Curry",
    category: 'pakistani',
    cuisine: 'pakistani',
    description: "Tender mountain mutton slow-cooked in a cast iron wok with fresh vine tomatoes, julienne ginger, green chilies, and organic desi ghee.",
    ingredients: ["Fresh Mutton", "Vine Tomatoes", "Julienne Ginger", "Green Chilies", "Organic Desi Ghee", "Whole Spices"],
    price: 3800,
    imageUrl: IMAGES.muttonKarahi,
    dietary: ['chef-signature', 'halal'],
    origin: "Pakistani Culinary Tradition",
    winePairing: {
      name: "Spiced Mint Cooler",
      vintage: "Fresh",
      region: "NK Signature Bar",
      note: "Refreshing mint and cumin undertones complementing the warm wok spices."
    }
  },
  {
    id: 'sichuan-wagyu-beef',
    name: "Sichuan Fiery Wagyu Beef",
    subName: "Wok-Seared Peppercorn Beef",
    category: 'chinese',
    cuisine: 'chinese',
    description: "Wok-tossed thin slices of premium Wagyu beef with fiery Sichuan peppercorns, crispy red chilies, scallions, and signature dark soy glaze.",
    ingredients: ["Wagyu Beef", "Sichuan Peppercorns", "Crispy Red Chilies", "Scallions", "Dark Soy Glaze"],
    price: 4500,
    imageUrl: IMAGES.sichuanBeef,
    dietary: ['chef-signature', 'halal'],
    origin: "Sichuan Gourmet Heritage",
    winePairing: {
      name: "Chilled Jasmine Tea Nectar",
      vintage: "Estate Reserve",
      region: "NK Tea Cellar",
      note: "Floral Jasmine notes cutting gently through the lip-tingling Sichuan pepper."
    }
  },
  {
    id: 'chicken-dum-biryani',
    name: "Special Dum Chicken Biryani",
    subName: "Saffron Royal Rice",
    category: 'pakistani',
    cuisine: 'pakistani',
    description: "Long-grain Basmati rice sealed in dum clay pot with marinated spiced chicken, saffron thread infusion, fried golden onions, and fresh mint.",
    ingredients: ["Aged Basmati Rice", "Spiced Chicken", "Saffron", "Caramelized Onions", "Fresh Mint", "Cardamom"],
    price: 2400,
    imageUrl: IMAGES.chickenBiryani,
    dietary: ['chef-signature', 'halal'],
    origin: "Mughlai Heritage Kitchens",
    winePairing: {
      name: "Zeera Cucumber Raita Pairing",
      vintage: "Chilled",
      region: "NK Kitchens",
      note: "Cooling yogurt infusion balancing rich saffron rice spices."
    }
  },
  {
    id: 'handcrafted-dim-sum',
    name: "Steamed Prawn & Mushroom Dim Sum",
    subName: "Handcrafted Artisan Dumplings",
    category: 'chinese',
    cuisine: 'chinese',
    description: "Delicate handcrafted translucent dumplings filled with succulent minced prawns, shiitake mushrooms, and sesame oil served with homemade chili oil.",
    ingredients: ["Wild Sea Prawns", "Shiitake Mushrooms", "Sesame Oil", "Artisanal Wrapper", "Chili Oil"],
    price: 2600,
    imageUrl: IMAGES.dimSum,
    dietary: ['pescatarian', 'chef-signature', 'halal'],
    origin: "Cantonese Dim Sum Masters",
    winePairing: {
      name: "White Dragon Oolong Brew",
      vintage: "2023",
      region: "Highland Tea Reserve",
      note: "Silky tea finish matching delicate seafood wrappers."
    }
  }
];

export const FULL_MENU_ITEMS: MenuItem[] = [
  ...CHEF_FEATURED_DISHES,
  {
    id: 'symphony-earth',
    name: "Symphony of the Earth",
    subName: "Baked Celeriac & Black Truffle",
    category: 'entree',
    cuisine: 'international',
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
    name: "Maritime Whisper Scallops",
    subName: "Pan-Seared Scallops & Caviar",
    category: 'entree',
    cuisine: 'international',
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
    id: 'beef-seekh-kebab',
    name: "Royal Charcoal Beef Seekh Kebab",
    subName: "Charbroiled Spiced Beef Skewers",
    category: 'pakistani',
    cuisine: 'pakistani',
    description: "Hand-minced prime sirloin beef marinated overnight with raw papaya, green herbs, and ground roasted spices, charbroiled over hot coals.",
    ingredients: ["Prime Sirloin Beef", "Raw Papaya", "Green Coriander", "Cumin Seeds", "Charcoal Smoke"],
    price: 2800,
    imageUrl: IMAGES.wagyuBeef,
    dietary: ['halal'],
    origin: "Peshawari Grill Masters",
    winePairing: {
      name: "Smoked Plum & Tamarind Fizz",
      vintage: "Fresh",
      region: "NK Craft Bar",
      note: "Tangy tamarind cutting through juicy charbroiled beef."
    }
  },
  {
    id: 'kung-pao-chicken',
    name: "Kung Pao Chicken Imperial",
    subName: "Spiced Wok Chicken & Roasted Peanuts",
    category: 'chinese',
    cuisine: 'chinese',
    description: "Succulent diced chicken breast stir-fried with crunchy roasted peanuts, bell peppers, scallions, and dried chilies in a rich garlic-soy glaze.",
    ingredients: ["Chicken Breast", "Roasted Peanuts", "Bell Peppers", "Sichuan Chili Paste", "Garlic Soy"],
    price: 2900,
    imageUrl: IMAGES.turbotDish,
    dietary: ['halal'],
    origin: "Sichuan Wok Kitchen",
    winePairing: {
      name: "Sparkling Lychee Infusion",
      vintage: "2024",
      region: "NK Bar",
      note: "Sweet floral lychee harmonizing with crunchy roasted peanuts and chili."
    }
  },
  {
    id: 'beef-nihari-shahi',
    name: "Mughlai Beef Nihari",
    subName: "Overnight Slow-Cooked Stew",
    category: 'pakistani',
    cuisine: 'pakistani',
    description: "Slow-cooked tender beef shank stewed overnight in a velvety bone-marrow sauce with fried golden onions, fresh ginger, lemon, and tandoori naan.",
    ingredients: ["Beef Shank", "Bone Marrow Sauce", "Garam Masala", "Fresh Ginger", "Lemon", "Tandoori Naan"],
    price: 3400,
    imageUrl: IMAGES.celeriacDish,
    dietary: ['chef-signature', 'halal'],
    origin: "Old City Royal Heritage",
    winePairing: {
      name: "Warm Spiced Chai Elixir",
      vintage: "Brewed Daily",
      region: "NK Tea Cellar",
      note: "Deep cardamom tea aroma rounding out the rich marrow sauce."
    }
  },
  {
    id: 'chow-mein-special',
    name: "Special Prawn & Chicken Chow Mein",
    subName: "Wok-Tossed Egg Noodles",
    category: 'chinese',
    cuisine: 'chinese',
    description: "Fresh egg noodles wok-tossed on high flame with juicy prawns, shredded chicken breast, snow peas, carrots, scallions, and sesame soy sauce.",
    ingredients: ["Egg Noodles", "Juicy Prawns", "Shredded Chicken", "Snow Peas", "Sesame Soy Sauce"],
    price: 2500,
    imageUrl: IMAGES.heroScallop,
    dietary: ['halal'],
    origin: "Cantonese Wok Masters",
    winePairing: {
      name: "Chilled Green Tea Tonic",
      vintage: "Fresh",
      region: "NK Bar",
      note: "Clean herbal finish accompanying delicate wok-charred noodles."
    }
  },
  {
    id: 'halwa-puri-lahori',
    name: "Lahori Chana & Halwa Puri Platter",
    subName: "Heritage Breakfast & Gourmet Brunch",
    category: 'pakistani',
    cuisine: 'pakistani',
    description: "Golden crisp puffed puris served with spicy chickpea curry, sweet saffron suji halwa, sour mango pickle, and spiced potato aloo bhujia.",
    ingredients: ["Puffed Puris", "Spiced Chickpea Curry", "Sweet Saffron Halwa", "Aloo Bhujia", "Mango Pickle"],
    price: 1800,
    imageUrl: IMAGES.celestialCitrus,
    dietary: ['vegetarian', 'halal'],
    origin: "Lahori Gourmet Heritage",
    winePairing: {
      name: "Cardamom Doodh Patti Lassi",
      vintage: "Fresh",
      region: "NK Kitchens",
      note: "Sweet velvety lassi pairing delightfully with hot puris and halwa."
    }
  },
  {
    id: 'shahi-phirni',
    name: "Kashmiri Shahi Phirni",
    subName: "Saffron & Pistachio Pudding",
    category: 'dessert',
    cuisine: 'pakistani',
    description: "Traditional creamy ground basmati rice pudding infused with pure Spanish saffron, green cardamom, kewra water, and crushed pistachios in clay bowls.",
    ingredients: ["Basmati Rice", "Whole Milk", "Spanish Saffron", "Cardamom", "Pistachios", "Silver Leaf"],
    price: 1200,
    imageUrl: IMAGES.chocolateSphere,
    dietary: ['vegetarian', 'halal'],
    origin: "Kashmiri Heritage Desserts"
  },
  {
    id: 'mango-sago-dessert',
    name: "Mango Sago Coconut Cream",
    subName: "Chilled Mango Tapioca Nectar",
    category: 'dessert',
    cuisine: 'chinese',
    description: "Chilled sweet Chaunsa mango puree layered with tender tapioca sago pearls, diced fresh mango, and velvety coconut cream.",
    ingredients: ["Chaunsa Mango", "Tapioca Sago Pearls", "Coconut Cream", "Diced Mango Cubes"],
    price: 1400,
    imageUrl: IMAGES.celestialCitrus,
    dietary: ['vegetarian', 'gluten-free', 'halal'],
    origin: "Asian Tropical Sweets"
  }
];

export const TASTING_MENUS: TastingMenu[] = [
  {
    id: 'grand-eloquence',
    title: "The Grand NK Foods Signature Experience",
    subTitle: "8-Course Gourmet Fusion & Heritage Journey",
    coursesCount: 8,
    pricePerPerson: 28000,
    winePairingPrice: 14000,
    description: "An immersive 8-course culinary symphony curating Chef Julian Vane's finest creations across Pakistani, Chinese, and International fine dining.",
    courses: [
      {
        courseNumber: 1,
        dishName: "Amuse-Bouche of Sea & Mountain",
        subName: "Welcoming Starter",
        description: "Steamed Prawn Dim Sum with chili pearls and pine needle infusion.",
        wineMatch: "Sparkling Lychee Tonic"
      },
      {
        courseNumber: 2,
        dishName: "Symphony of the Earth",
        subName: "Earth & Truffle",
        description: "Salt-baked celeriac root, black truffle emulsion, hazelnut crunch.",
        wineMatch: "Vintage Reserve White 2021"
      },
      {
        courseNumber: 3,
        dishName: "Maritime Whisper",
        subName: "Pan-Seared Scallops",
        description: "Pan-seared diver scallop, sea lettuce velvet, Oscietra caviar pearls.",
        wineMatch: "Crisp Mineral Beverage 2022"
      },
      {
        courseNumber: 4,
        dishName: "Royal Beef Seekh Kebab",
        subName: "Charcoal Charred Skewer",
        description: "Minced prime sirloin marinated with green herbs and roasted spices over coals.",
        wineMatch: "Smoked Tamarind Fizz"
      },
      {
        courseNumber: 5,
        dishName: "Sichuan Fiery Wagyu Beef",
        subName: "Wok-Seared Peppercorn Beef",
        description: "Sichuan peppercorn glazed Wagyu beef with scallions and dark soy glaze.",
        wineMatch: "Jasmine Tea Nectar"
      },
      {
        courseNumber: 6,
        dishName: "Royal Mutton Karahi",
        subName: "Clay Wok Heritage Curry",
        description: "Tender mountain mutton cooked in cast iron wok with tomatoes, ginger, and desi ghee.",
        wineMatch: "Spiced Mint Cooler"
      },
      {
        courseNumber: 7,
        dishName: "Pre-Dessert Rosemary Infusion",
        subName: "Rosemary & Lime Granita",
        description: "Wild rosemary granita, kaffir lime pearls, blossom honey droplets.",
        wineMatch: "Cleansing Palate Elixir"
      },
      {
        courseNumber: 8,
        dishName: "Kashmiri Shahi Phirni & Mango Sago",
        subName: "Grand Heritage Dessert Duo",
        description: "Duo of saffron pistachio phirni and chilled mango sago coconut cream with edible silver leaf.",
        wineMatch: "Cardamom Chai Reserve"
      }
    ]
  },
  {
    id: 'seasonal-flora',
    title: "Botanical & Herb Garden Tasting",
    subTitle: "6-Course Vegetarian & Organic Tasting",
    coursesCount: 6,
    pricePerPerson: 22000,
    winePairingPrice: 11000,
    description: "A celebrating tribute to organic micro-farms in the Margalla Hills, wild mountain mushrooms, heirloom tubers, and fresh botanical teas.",
    courses: [
      {
        courseNumber: 1,
        dishName: "Garden Blossom Infusion",
        subName: "Wild Herb Consommé",
        description: "Clarified vegetable broth steeped with lemon verbena, chervil, and gold leaf.",
        wineMatch: "Dry Riesling Reserve 2020"
      },
      {
        courseNumber: 2,
        dishName: "Symphony of Celeriac",
        subName: "Celeriac & Black Truffle",
        description: "Salt-baked root, black winter truffle emulsion, hazelnut crisp.",
        wineMatch: "Reserve White 2021"
      },
      {
        courseNumber: 3,
        dishName: "Morel Mushroom Tartlet",
        subName: "Wild Mountain Morels",
        description: "Wild spring morels glazed with herbal glaze, smoked butter, mountain cheese cloud.",
        wineMatch: "Artisanal White Reserve 2018"
      },
      {
        courseNumber: 4,
        dishName: "Charred Heirloom Baby Artichoke",
        subName: "Roasted Artichoke & Shallot",
        description: "Herbal glaze, pine nut emulsion, pickled shallot blossoms.",
        wineMatch: "Estate White Blend 2021"
      },
      {
        courseNumber: 5,
        dishName: "Halwa Puri & Chana Gourmet Platter",
        subName: "Heritage Pakistani Delicacy",
        description: "Crispy puris with chickpea curry, saffron halwa, and mango pickle.",
        wineMatch: "Cardamom Lassi"
      },
      {
        courseNumber: 6,
        dishName: "Mango Sago Coconut Cream",
        subName: "Tropical Mango Nectar",
        description: "Deconstructed Chaunsa mango, tapioca sago pearls, gold leaf.",
        wineMatch: "Golden Dessert Nectar"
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
    produce: "Hand-Dived Scallops & Fresh Seafood",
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
    quote: "NK Foods operates at the absolute peak of contemporary fine dining in F-6 Islamabad. Every plate is an awe-inspiring union of technical perfection and rich flavor balance.",
    date: "November 2024"
  },
  {
    id: '50best',
    author: "Asian Culinary Excellence",
    source: "Top Destination Islamabad",
    rating: 5,
    quote: "NK Foods redefines luxury dining in Pakistan. The fusion of authentic Pakistani specialties, master Chinese dishes, and international haute cuisine harmonizes into an unforgettable journey.",
    date: "October 2024"
  },
  {
    id: 'food-critic',
    author: "The Capital Gourmet",
    source: "Islamabad Food & Lifestyle",
    rating: 5,
    quote: "The Royal Mutton Karahi and Sichuan Wagyu Beef alone merit a trip across the city. Instant email confirmations to manager jhonharper57@gmail.com make booking effortless.",
    date: "September 2024"
  }
];
