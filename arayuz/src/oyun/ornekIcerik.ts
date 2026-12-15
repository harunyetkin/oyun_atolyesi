// Tarayıcı testinde (?test=1) kullanılan örnek oyun içeriği.
// Oyunun (hikaye_oyun) icerik/ klasöründen 2026-11-16'da kopyalandı (kişiler, kalabalık, sandık, görev ve sesler 2026-11-17'de yenilendi; nitelikler, gün-gece ve bir örnek günlük program 2026-11-22'de; geçiş, meşale, zemin ve iç mekân örnekleri 2026-11-24'te eklendi; arayuz.json ve oyuncunun oturma/kamera alanları 2026-11-26'da); harita kısaltıldı.
export const ORNEK_ICERIK: Record<string, any> = {
 "arayuz.json": {
  "_aciklama": "Arayüzün görünüşü. Tasarım değişince yalnız bu dosya değişir, kod değişmez. Renkler #rrggbb ya da #rrggbbaa; boş bırakılan renk varsayılan kalır. yazi_tipleri: Unreal yazı tipi varlığının yolu (/Game/...); boşsa motorun yazı tipi. logo: ana menüde oyun adının yerine görünen doku (/Game/...); boşsa ad yazılır. menu_muzigi: ana menüde çalan ses (/Game/...); boşsa sessiz.",
  "renkler": {
   "yazi": "",
   "vurgu": "#e8b44a",
   "panel": "",
   "soluk": "",
   "olumlu": "",
   "menu_seridi": "",
   "karartma": "",
   "pasif": ""
  },
  "yazi_tipleri": {
   "buyuk": "",
   "orta": ""
  },
  "logo": "",
  "menu_muzigi": "",
  "menu_sahnesi": {
   "_aciklama": "Ana menüde karakterin ışığı. gunese_aci: karakter güneşe (gece aya) dönük durur, yüzü ile ışık arasındaki açı (derece; 0 = tam karşıdan, düz). dolgu_isigi: kameranın yanındaki gölgesiz yumuşak ışığın gücü (kandela; 0 = kapalı).",
   "gunese_aci": 35,
   "dolgu_isigi": 60
  },
  "yapimcilar": [
   {
    "baslik": "Geliştirme",
    "satirlar": [
     "Tasarım ve yapım | Harun",
     "Programlama | Claude (Anthropic)"
    ]
   },
   {
    "baslik": "Motor ve karakterler",
    "satirlar": [
     "Unreal Engine 5 | Epic Games",
     "MetaHuman karakterleri | Epic Games",
     "MetaHuman kıyafetleri | Epic Games, Fab"
    ]
   }
  ]
 },
 "oyun.json": {
  "surum": 1,
  "ad": "Hikâye Oyunu",
  "not": "ÖRNEK İÇERİK: Ölçekler, sorular ve puanlar yalnızca sistemi denemek için yer tutucudur. Gerçek senaryolar ve psikolojiye dayalı puanlama Harun'dan gelecek.",
  "olcekler": [
   {
    "id": "ornek_a",
    "ad": "Örnek ölçek A",
    "aciklama": "Yer tutucu ölçek. Gerçek ölçek Harun'dan gelecek."
   },
   {
    "id": "ornek_b",
    "ad": "Örnek ölçek B",
    "aciklama": "Yer tutucu ölçek. Gerçek ölçek Harun'dan gelecek."
   },
   {
    "id": "ornek_c",
    "ad": "Örnek ölçek C",
    "aciklama": "Yer tutucu ölçek. Gerçek ölçek Harun'dan gelecek."
   }
  ],
  "haritalar": [
   {
    "dosya": "haritalar/deneme_yolu.json",
    "ad": "Deneme yolu",
    "aciklama": "Sade (plain) deneme haritası: yol, insanlar ve kapılar.",
    "durum": "hazir"
   },
   {
    "dosya": "",
    "ad": "Arkadaşlık",
    "aciklama": "Arkadaşlık ilişkileri üzerine harita.",
    "durum": "planli"
   },
   {
    "dosya": "",
    "ad": "İlişkiler",
    "aciklama": "Yakın ilişkiler üzerine harita.",
    "durum": "planli"
   },
   {
    "dosya": "",
    "ad": "Aile",
    "aciklama": "Aile ilişkileri üzerine harita.",
    "durum": "planli"
   },
   {
    "dosya": "",
    "ad": "İş ortamı",
    "aciklama": "İş hayatı üzerine harita.",
    "durum": "planli"
   }
  ],
  "karakter_olusturma": "karakter_olusturma.json"
 },
 "karakterler.json": {
  "surum": 1,
  "not": "Unreal'de karakterlerin görünüşü (MetaHuman), hareketleri ve oyuncunun 'his' ayarları. Yollar Unreal içerik yollarıdır (/Game/...). Hızlar cm/sn, açılar derece.",
  "oyuncu": {
   "unreal_govde": "/Game/MetaHumans/Deneme_Erkek/BP_Deneme_Erkek",
   "unreal_hareket": "/Game/Animasyonlar/BS_Yuruyus",
   "unreal_hiz_carpani": 1.0,
   "hareket": {
    "yurume_hizi": 150,
    "kosma_hizi": 400,
    "geri_orani": 0.55,
    "hizlanma": 700,
    "yavaslama": 1100,
    "donus_hizi": 140,
    "donus_ivmesi": 700,
    "kamera_gore_kontrol": 1,
    "serbest_donus_hizi": 450,
    "serbest_donus_cevikligi": 8,
    "serbest_donus_ivmesi": 2400,
    "yavas_yurume_hizi": 90,
    "comelme_hizi": 100,
    "gard_hizi": 100,
    "saldiri_hizi": 70,
    "ziplama_hizi": 420,
    "havada_kontrol": 0.25,
    "kacinma_mesafesi_ileri": 150,
    "kacinma_mesafesi_geri": 60,
    "kacinma_mesafesi_yan": 50,
    "kacinma_suresi_ileri": 0.45,
    "kacinma_suresi_geri": 0.4,
    "kacinma_suresi_yan": 0.35
   },
   "kamera": {
    "fare_hassasiyeti": 0.15,
    "bakis_siniri": 80,
    "gorus_acisi": 80,
    "bas_sallantisi": 1.0,
    "ucuncu_kisi_mesafe": 320,
    "en_yakin": 120,
    "en_uzak": 900,
    "takip_yumusakligi": 14,
    "yukseklik": 60,
    "tus_ile_donus_hizi": 120,
    "donus_yumusakligi": 20,
    "otomatik_takip": 0,
    "otomatik_takip_gecikmesi": 1.5,
    "otomatik_takip_hizi": 1.5
   },
   "animasyon": {
    "gecis_hizi": 7,
    "donerken_adim": 0.5
   },
   "unreal_anim_sinifi": "/Game/Animasyonlar/ABP_Oyuncu",
   "dovus": {
    "guclu_yumruk_basili_sure": 0.35,
    "kombo_acilisi": 0.45
   },
   "animasyon_yuvalari": {
    "tam_govde": "DefaultSlot",
    "ust_govde": "UstGovde"
   },
   "animasyonlar": {
    "ziplama": "/Game/Animasyonlar/A_Ziplama",
    "havada": "/Game/Animasyonlar/A_Havada",
    "inis": "/Game/Animasyonlar/A_Inis",
    "yumruk_1": "/Game/Animasyonlar/A_Yumruk4",
    "yumruk_2": "/Game/Animasyonlar/A_Yumruk5",
    "yumruk_3": "/Game/Animasyonlar/A_Yumruk6",
    "guclu_yumruk": "/Game/Animasyonlar/A_GucluYumruk1",
    "gard": "/Game/Animasyonlar/A_Gard1",
    "kacinma_ileri": "/Game/Animasyonlar/A_KacinmaIleri",
    "kacinma_geri": "/Game/Animasyonlar/A_KacinmaGeri",
    "kacinma_sol": "",
    "kacinma_sag": "",
    "donus_sol": "/Game/Animasyonlar/A_DonusSol1",
    "donus_sag": "/Game/Animasyonlar/A_DonusSag1",
    "esya_alma": "",
    "cantaya_koyma": "",
    "kapi_acma": "",
    "konusma": "",
    "konusma_jest": "",
    "kapi_kapama": ""
   },
   "dogallik": {
    "bas_onculugu": 0.3,
    "en_fazla_burulma": 50,
    "bel_payi": 0.2,
    "gogus_payi": 0.3,
    "bas_payi": 0.5,
    "yana_yatma": 0.06,
    "en_fazla_yatma": 8,
    "ivme_egilmesi": 0.004,
    "kacinma_yatma": 12,
    "uzanma_egilmesi": 0.6,
    "uzanma_egilme_isareti": 1
   },
   "etkilesim": {
    "tutma_ani": 0.45,
    "cantaya_birakma_ani": 0.55,
    "kapi_itme_ani": 0.45,
    "kapi_kapama_ani": 0.45
   },
   "canta": {
    "goster": 0,
    "konum": [
     -4,
     24,
     2
    ],
    "boyut": [
     24,
     9,
     20
    ],
    "renk": "#2a170c"
   },
   "nitelikler": {
    "not": "Can ve dayanıklılık. Koşma/kaçınma/vuruş/zıplama dayanıklılık harcar; darbe can azaltır. Can biterse ölüm yok: bayılır, bayilma_suresi kadar yatar, can kalkis_can_orani kadar dolup kalkar.",
    "can": 100,
    "dayaniklilik": 100,
    "can_yenilenme": 2,
    "can_yenilenme_gecikmesi": 8,
    "dayaniklilik_yenilenme": 26,
    "dayaniklilik_gecikmesi": 0.9,
    "tukenme_esigi": 0.3,
    "kosu_tuketimi": 14,
    "kacinma_bedeli": 22,
    "yumruk_bedeli": 7,
    "guclu_vurus_bedeli": 16,
    "tekme_bedeli": 12,
    "ziplama_bedeli": 8,
    "engel_bedeli": 10,
    "hafif_darbe": 8,
    "guclu_darbe": 20,
    "blok_hasar_carpani": 0.15,
    "blok_dayaniklilik": 10,
    "bayilma_suresi": 4,
    "kalkis_can_orani": 0.35
   }
  },
  "kisiler": {
   "yolcu": {
    "unreal_govde": "/Game/MetaHumans/Kisi_Erkek/BP_Kisi_Erkek"
   },
   "bekleyen": {
    "unreal_govde": "/Game/MetaHumans/Kisi_Kadin/BP_Kisi_Kadin"
   },
   "gezgin_1": {
    "unreal_govde": "/Game/MetaHumans/Kisi_Yasli/BP_Kisi_Yasli"
   },
   "gezgin_2": {
    "unreal_govde": "/Game/MetaHumans/Kisi_Kadin/BP_Kisi_Kadin"
   }
  },
  "kisi_nitelikler": {
   "not": "Kişilerin (NPC) canı. Hafif darbe can azaltır (başa 1.25 kat); can biterse kişi yere düşer, kalkınca kalkis_can_orani kadar dolar. Güçlü darbe her zaman düşürür. Haritadaki kişide \"nitelikler\" varsa onun değerleri bunların üstüne yazılır.",
   "can": 60,
   "hafif_darbe": 12,
   "guclu_darbe": 30,
   "blok_hasar_carpani": 0.15,
   "can_yenilenme": 2,
   "can_yenilenme_gecikmesi": 8,
   "kalkis_can_orani": 0.5
  }
 },
 "haritalar/deneme_yolu.json": {
  "surum": 1,
  "id": "deneme_yolu",
  "ad": "Deneme yolu",
  "tema": "Gerçekçi deneme",
  "not": "ÖRNEK harita: sistemi denemek için. Gerçek temalı haritalar (Arkadaşlık, Aile...) ileride.",
  "ortam": {
   "gokyuzu_ust": "#5b8fd6",
   "ufuk": "#cfe0ee",
   "zemin_rengi": "#6f9a52",
   "gunes_yonu": [
    -38,
    -30
   ],
   "gunes_gucu": 1.6,
   "sis": 0.004,
   "ortam_isigi": 0.6,
   "gokyuzu_hdri": "varliklar/gokyuzu/kloofendal_48d_partly_cloudy_puresky.hdr",
   "doygunluk": 1.05,
   "zemin_malzemesi": {
    "doku": "varliklar/dokular/grass004",
    "olcek": 0.35
   },
   "zaman": {
    "not": "Gün-gece döngüsü. gun_suresi_dakika: gerçek dakikada bir oyun günü (24 saat). ogle_yonu: öğlen güneşin geldiği yön (Godot derece). gece_gucu: ay ışığı, güneşin oranı. gece_pozlama: gece otomatik pozlama sapmasi (eksi karanlik), gece_gok_isigi: gece gok isigi orani (2026-11-20: gece de etraf gorunsun).",
    "baslangic_saati": 10,
    "gun_suresi_dakika": 48,
    "en_yuksek_gunes": 58,
    "ogle_yonu": -30,
    "gece_gucu": 0.22,
    "gece_pozlama": -0.85,
    "gece_gok_isigi": 0.28
   },
   "pozlama": {
    "golge_kontrasti": 0.8,
    "parlak_kontrasti": 0.85
   }
  },
  "yol": {
   "uzunluk": 130,
   "genislik": 7,
   "renk": "#8d8478",
   "kenar_rengi": "#b9b2a4",
   "malzeme": {
    "doku": "varliklar/dokular/asphalt_02",
    "olcek": 0.2
   },
   "kenar_malzemesi": {
    "doku": "varliklar/dokular/rocky_trail",
    "olcek": 0.5
   },
   "serit": true
  },
  "baslangic": {
   "konum": [
    0,
    0,
    4
   ],
   "aci": 0
  },
  "bitis": {
   "z": -118,
   "metin": "Yolun sonuna geldin."
  },
  "npcler": [
   {
    "id": "yolcu",
    "ad": "Yolcu",
    "gorunum": {
     "tur": "mh",
     "cinsiyet": "erkek",
     "yas_yil": 34,
     "boy_cm": 181,
     "kilo_kg": 84,
     "ten": "caucasian",
     "sac": "elvs_short_side_do",
     "sac_rengi": "#5a3d27",
     "sakal": "wdg_scruffy_beard",
     "sakal_rengi": "#5a3d27",
     "ust": "toigo_fisherman_sweater",
     "alt": "elvs_jeans_straight_leg",
     "ayakkabi": "toigo_ankle_boots_male",
     "goz": "green",
     "kas": "eyebrow005",
     "ayarlar": {
      "kas": 0.3,
      "omuz": 0.3,
      "cene_genislik": 0.4,
      "burun_boyut": 0.2
     }
    },
    "alan": {
     "merkez": [
      2,
      -18
     ],
     "yaricap": 7
    },
    "hiz": 1.23,
    "diyalog": "diyaloglar/yolcu.json",
    "selamlar": [
     "Merhaba!",
     "Güzel bir gün, değil mi?"
    ],
    "selamlasma": "tokalas",
    "tepkiler": {
     "carpma": [
      "Dikkat et!",
      "Hey, önüne bak!"
     ],
     "itilme": [
      "Ne yapıyorsun?!",
      "Bana dokunma!"
     ],
     "vurulma": [
      "Ah!",
      "Delirdin mi?!"
     ]
    }
   },
   {
    "id": "bekleyen",
    "ad": "Bekleyen kişi",
    "gorunum": {
     "tur": "mh",
     "cinsiyet": "kadin",
     "yas_yil": 29,
     "boy_cm": 170,
     "kilo_kg": 60,
     "ten": "african",
     "sac": "elvs_micky_afro",
     "sac_rengi": "#0f0c0b",
     "ust": "toigo_keyhole_tank_top",
     "alt": "elvs_gored_midi_skirt",
     "ayakkabi": "dressupdoc_sandals1",
     "goz": "brown",
     "kas": "eyebrow008",
     "kirpik": "eyelashes03",
     "ayarlar": {
      "bel": -0.3,
      "kalca": 0.3,
      "dudak": 0.4,
      "cene_genislik": -0.3
     }
    },
    "alan": {
     "merkez": [
      -2,
      -62
     ],
     "yaricap": 6
    },
    "hiz": 0.95,
    "diyalog": "diyaloglar/bekleyen.json",
    "selamlar": [
     "Birini bekliyorum.",
     "Selam."
    ],
    "selamlasma": "tokalas",
    "tepkiler": {
     "carpma": [
      "Dikkat et!",
      "Hey, önüne bak!"
     ],
     "itilme": [
      "Ne yapıyorsun?!",
      "Bana dokunma!"
     ],
     "vurulma": [
      "Ah!",
      "Delirdin mi?!"
     ]
    },
    "program": [
     {
      "saat": 8,
      "is": "bekle",
      "yer": [
       -2,
       -62
      ],
      "aci": 90
     },
     {
      "saat": 13,
      "is": "dolas",
      "yer": [
       6,
       -40
      ],
      "yaricap": 4
     },
     {
      "saat": 19,
      "is": "otur",
      "yer": [
       -12,
       -88
      ]
     }
    ]
   },
   {
    "id": "gezgin_1",
    "ad": "Gezgin",
    "gorunum": {
     "tur": "mh",
     "cinsiyet": "kadin",
     "yas_yil": 47,
     "boy_cm": 162,
     "kilo_kg": 63,
     "ten": "asian",
     "sac": "toigo_blunt_bob",
     "sac_rengi": "#2a1d15",
     "takim": "female_elegantsuit01",
     "ayakkabi": "mindfront_shoes_oxford_female",
     "goz": "brownlight",
     "kirpik": "eyelashes02",
     "gozluk": "kwnet_at_optical_glasses",
     "ayarlar": {
      "bel": -0.2,
      "cene_genislik": -0.3
     }
    },
    "alan": {
     "merkez": [
      12,
      -35
     ],
     "yaricap": 9
    },
    "hiz": 1.33,
    "diyalog": "",
    "selamlar": [
     "İyi yolculuklar.",
     "Hava ne güzel."
    ],
    "selamlasma": "yok",
    "tepkiler": {
     "carpma": [
      "Dikkat et!",
      "Hey, önüne bak!"
     ],
     "itilme": [
      "Ne yapıyorsun?!",
      "Bana dokunma!"
     ],
     "vurulma": [
      "Ah!",
      "Delirdin mi?!"
     ]
    }
   },
   {
    "id": "gezgin_2",
    "ad": "Gezgin",
    "gorunum": {
     "tur": "mh",
     "cinsiyet": "erkek",
     "yas_yil": 68,
     "boy_cm": 172,
     "kilo_kg": 88,
     "ten": "african",
     "sac": "short01",
     "sac_rengi": "#b8b8b8",
     "sakal": "grinsegold_full_beard",
     "sakal_rengi": "#b8b8b8",
     "takim": "male_worksuit01",
     "ayakkabi": "shoes03",
     "goz": "brown",
     "sapka": "jujube_newsboy_cap",
     "ayarlar": {
      "kas": -0.2
     }
    },
    "alan": {
     "merkez": [
      -13,
      -90
     ],
     "yaricap": 9
    },
    "hiz": 1.14,
    "diyalog": "",
    "selamlar": [
     "Biraz dinleniyorum.",
     "Merhaba."
    ],
    "davranis": "otur",
    "selamlasma": "yok",
    "tepkiler": {
     "carpma": [
      "Dikkat et!",
      "Hey, önüne bak!"
     ],
     "itilme": [
      "Ne yapıyorsun?!",
      "Bana dokunma!"
     ],
     "vurulma": [
      "Ah!",
      "Delirdin mi?!"
     ]
    }
   }
  ],
  "esyalar": [
   {
    "id": "defter",
    "ad": "Eski bir defter",
    "konum": [
     4.6,
     0,
     -12
    ],
    "aci": 0,
    "renk": "#7a4b26",
    "eldeki_konum": [
     0,
     0,
     0
    ],
    "eldeki_aci": [
     0,
     0,
     0
    ],
    "mesaj": "ÖRNEK: Sayfaları sararmış, içinde birkaç not var.",
    "puanlar": {}
   },
   {
    "id": "cicek",
    "ad": "Bir dal çiçek",
    "konum": [
     -4.6,
     0,
     -30
    ],
    "aci": 0,
    "renk": "#d65a8c",
    "mesaj": "ÖRNEK: Güzel kokuyor.",
    "puanlar": {}
   }
  ],
  "kapilar": [
   {
    "id": "kapi_1",
    "z": -42,
    "soru": "Önünde üç kapı var. Hangisinden geçeceksin?",
    "not": "ÖRNEK: puanlar yer tutucudur.",
    "secenekler": [
     {
      "id": "kirmizi",
      "etiket": "Kırmızı kapı",
      "renk": "#c0392b",
      "puanlar": {
       "ornek_c": 2
      },
      "odul": "Kırmızı rozet",
      "mesaj": "Cesur bir seçim."
     },
     {
      "id": "mavi",
      "etiket": "Mavi kapı",
      "renk": "#2e6fb7",
      "puanlar": {
       "ornek_b": 2
      },
      "odul": "",
      "mesaj": "Sakin bir yoldan devam ediyorsun."
     },
     {
      "id": "yesil",
      "etiket": "Yeşil kapı",
      "renk": "#2f9e5b",
      "puanlar": {
       "ornek_a": 2
      },
      "odul": "Bir avuç tohum",
      "mesaj": "Yeşilliklerin arasından geçiyorsun."
     }
    ]
   },
   {
    "id": "kapi_2",
    "z": -84,
    "soru": "İki kapı: biri aralık, biri kilitli görünüyor.",
    "not": "ÖRNEK: puanlar yer tutucudur.",
    "secenekler": [
     {
      "id": "aralik",
      "etiket": "Aralık kapı",
      "renk": "#d8c9a3",
      "puanlar": {
       "ornek_a": 1
      },
      "odul": "",
      "mesaj": "Kolay olanı seçtin."
     },
     {
      "id": "kilitli",
      "etiket": "Kilitli görünen kapı",
      "renk": "#6b4a2e",
      "puanlar": {
       "ornek_c": 1,
       "ornek_b": 1
      },
      "odul": "Eski bir anahtar",
      "mesaj": "Kapı aslında kilitli değilmiş!"
     }
    ]
   }
  ],
  "nesneler": [
   {
    "model": "varliklar/modeller/street_lamp_01/street_lamp_01.gltf",
    "konum": [
     -5.2,
     0,
     -6
    ],
    "aci": 90,
    "olcek": 1,
    "carpisma": {
     "yaricap": 0.15,
     "yukseklik": 3.8
    }
   },
   {
    "model": "varliklar/modeller/street_lamp_01/street_lamp_01.gltf",
    "konum": [
     5.2,
     0,
     -6
    ],
    "aci": -90,
    "olcek": 1,
    "carpisma": {
     "yaricap": 0.15,
     "yukseklik": 3.8
    }
   },
   {
    "model": "varliklar/modeller/street_lamp_01/street_lamp_01.gltf",
    "konum": [
     -5.2,
     0,
     -18
    ],
    "aci": 90,
    "olcek": 1,
    "carpisma": {
     "yaricap": 0.15,
     "yukseklik": 3.8
    }
   },
   {
    "model": "varliklar/modeller/street_lamp_01/street_lamp_01.gltf",
    "konum": [
     5.2,
     0,
     -18
    ],
    "aci": -90,
    "olcek": 1,
    "carpisma": {
     "yaricap": 0.15,
     "yukseklik": 3.8
    }
   },
   {
    "model": "varliklar/modeller/street_lamp_01/street_lamp_01.gltf",
    "konum": [
     -5.2,
     0,
     -30
    ],
    "aci": 90,
    "olcek": 1,
    "carpisma": {
     "yaricap": 0.15,
     "yukseklik": 3.8
    }
   },
   {
    "model": "varliklar/modeller/street_lamp_01/street_lamp_01.gltf",
    "konum": [
     5.2,
     0,
     -30
    ],
    "aci": -90,
    "olcek": 1,
    "carpisma": {
     "yaricap": 0.15,
     "yukseklik": 3.8
    }
   }
  ],
  "serpme": [
   {
    "model": "varliklar/modeller/grass_medium_01/grass_medium_01.gltf",
    "sayi": 6000,
    "olcek": [
     0.9,
     1.6
    ],
    "yoldan_uzaklik": 0.6,
    "genislik": 64
   }
  ],
  "kapi_gorunumu": {
   "duvar": {
    "doku": "varliklar/dokular/castle_brick_07",
    "olcek": 0.5
   },
   "kapi": {
    "doku": "varliklar/dokular/oak_wood_planks",
    "olcek": 0.8
   }
  },
  "kalabalik": {
   "not": "Otomatik üretilen MetaHuman'lar (BP_Uretilen_...) yolda dolaşır; yoksa kimse eklenmez.",
   "sayi": 6,
   "klasor": "/Game/MetaHumans",
   "onek": "BP_Uretilen",
   "ad": "Yoldan geçen",
   "yaricap": 10,
   "selamlar": [
    "Merhaba.",
    "İyi günler.",
    "Selam!"
   ],
   "diyalog": "diyaloglar/yoldan_gecen.json"
  },
  "sandiklar": [
   {
    "id": "sandik_1",
    "ad": "Eski sandık",
    "konum": [
     5.4,
     0,
     -50
    ],
    "aci": 90,
    "icerik": {
     "ad": "Gümüş pusula",
     "aciklama": "ÖRNEK eşya: eski, işlemeli bir pusula. Hep aynı yönü gösteriyor.",
     "puanlar": {},
     "mesaj": ""
    }
   }
  ],
  "gorevler": [
   {
    "id": "ornek_yolculuk",
    "ad": "Yolculuk (ÖRNEK)",
    "aciklama": "Sistemi denemek için örnek görev. Gerçek görevler Harun'dan gelecek.",
    "adimlar": [
     {
      "metin": "Yolcu ile konuş",
      "tur": "diyalog",
      "hedef": "yolcu"
     },
     {
      "metin": "Eski defteri bul",
      "tur": "esya",
      "hedef": "defter"
     },
     {
      "metin": "Eski sandığı aç",
      "tur": "sandik",
      "hedef": "sandik_1"
     },
     {
      "metin": "Bir kapı seç",
      "tur": "kapi",
      "hedef": ""
     },
     {
      "metin": "Yolun sonuna ulaş",
      "tur": "bitis",
      "hedef": ""
     }
    ]
   }
  ],
  "sesler": {
   "not": "ÖRNEK sesler: adımlar kodla üretildi (varliklar/sesler); kuşlar Unreal Starter Content'ten.",
   "adim_cim": "/Game/sesler/adim_cim",
   "adim_yol": "/Game/sesler/adim_yol",
   "ruzgar": "/Game/sesler/ruzgar",
   "kuslar": "/Game/StarterContent/Audio/Starter_Birds01",
   "ruzgar_siddeti": 0.35,
   "kus_siddeti": 0.45,
   "darbe": "/Game/sesler/darbe"
  },
  "gecisler": [
   {
    "id": "gir_00",
    "metin": "Gir: Han",
    "konum": [
     -5.65,
     0.0,
     16.5
    ],
    "hedef": [
     -57.8,
     0.05,
     -1196.5
    ],
    "hedef_aci": 90.0
   },
   {
    "id": "cik_00",
    "metin": "Dışarı çık",
    "konum": [
     -56.95,
     0.05,
     -1196.5
    ],
    "hedef": [
     -4.7,
     0.05,
     16.5
    ],
    "hedef_aci": -90.0
   },
   {
    "id": "gir_01",
    "metin": "Gir: Ağa konağı",
    "konum": [
     -5.85,
     0.0,
     -16.5
    ],
    "hedef": [
     -61.7,
     0.05,
     -1232.8
    ],
    "hedef_aci": -90.0
   },
   {
    "id": "cik_01",
    "metin": "Dışarı çık",
    "konum": [
     -62.55,
     0.05,
     -1232.8
    ],
    "hedef": [
     -4.9,
     0.05,
     -16.5
    ],
    "hedef_aci": -90.0
   }
  ],
  "mesaleler": [
   {
    "tur": "direk",
    "konum": [
     -4.5,
     -8
    ]
   },
   {
    "tur": "direk",
    "konum": [
     4.5,
     -20
    ]
   },
   {
    "tur": "duvar",
    "konum": [
     5.2,
     -30
    ],
    "yukseklik": 2.1,
    "aci": 90
   }
  ],
  "mesale_ayari": {
   "not": "Mesale isigi (kandela) ve erimi (m); gece yanar, gunduz soner. Konumlar tasarim/blender/mesale_yerleri.py.",
   "guc": 60,
   "yaricap": 12
  },
  "zeminler": [
   {
    "merkez": [
     0,
     -60
    ],
    "boyut": [
     12,
     10
    ],
    "yukseklik": 0.05,
    "renk": "#8a8070"
   }
  ],
  "gorunmez_duvarlar": [
   {
    "merkez": [
     9,
     -100
    ],
    "boyut": [
     1,
     20
    ]
   }
  ],
  "ic_mekanlar": [
   {
    "id": "han_ici",
    "ad": "Han (iç)",
    "seviye": "/Game/Fab/Han/Maps/Han",
    "konum": [
     -58,
     0,
     -1198
    ],
    "aci": 0
   }
  ]
 },
 "diyaloglar/yolcu.json": {
  "surum": 1,
  "id": "yolcu",
  "not": "ÖRNEK konuşma: metinler ve puanlar yer tutucudur.",
  "baslangic": "selam",
  "dugumler": {
   "selam": {
    "metin": "Merhaba! Bu yolda pek kimseyle karşılaşmam. Nereye gidiyorsun?",
    "secenekler": [
     {
      "metin": "Bilmiyorum, yolun beni nereye götüreceğini merak ediyorum.",
      "puanlar": {
       "ornek_c": 1
      },
      "sonraki": "merak"
     },
     {
      "metin": "Yolun sonuna. Bir planım var.",
      "puanlar": {
       "ornek_b": 1
      },
      "sonraki": "plan"
     },
     {
      "metin": "(Selam verip yürümeye devam et)",
      "puanlar": {
       "ornek_a": 1
      },
      "sonraki": ""
     }
    ]
   },
   "merak": {
    "metin": "Güzel bir cevap. Al, şu feneri yanına al; ileride işine yarayabilir.",
    "secenekler": [
     {
      "metin": "Teşekkür ederim!",
      "puanlar": {},
      "sonraki": "",
      "odul": "Fener"
     }
    ]
   },
   "plan": {
    "metin": "Plan iyidir. İleride kapılarla karşılaşacaksın; dikkatli seç.",
    "secenekler": [
     {
      "metin": "Tamam, sağ ol.",
      "puanlar": {},
      "sonraki": ""
     }
    ]
   }
  }
 },
 "diyaloglar/bekleyen.json": {
  "surum": 1,
  "id": "bekleyen",
  "not": "ÖRNEK konuşma: metinler ve puanlar yer tutucudur.",
  "baslangic": "bas",
  "dugumler": {
   "bas": {
    "metin": "Arkadaşımı bekliyorum ama geç kaldı. Sence beklemeli miyim, yoksa gitmeli miyim?",
    "secenekler": [
     {
      "metin": "Biraz daha bekle, bir sebebi vardır.",
      "puanlar": {
       "ornek_a": 1
      },
      "sonraki": ""
     },
     {
      "metin": "Ona bir mesaj atıp sor.",
      "puanlar": {
       "ornek_b": 1
      },
      "sonraki": ""
     },
     {
      "metin": "Git, zamanına değer ver.",
      "puanlar": {
       "ornek_c": 1
      },
      "sonraki": ""
     }
    ]
   }
  }
 },
 "diyaloglar/yoldan_gecen.json": {
  "surum": 1,
  "id": "yoldan_gecen",
  "not": "ÖRNEK konuşma: yolda dolaşan kişiler için kısa sohbet. Metinler yer tutucudur.",
  "baslangic": "selam",
  "dugumler": {
   "selam": {
    "metin": "Merhaba. Bir şey mi soracaktın?",
    "secenekler": [
     {
      "metin": "Yolun sonunda ne var?",
      "puanlar": {},
      "sonraki": "son"
     },
     {
      "metin": "Sadece selam vermek istedim.",
      "puanlar": {},
      "sonraki": "selam_ver"
     },
     {
      "metin": "(Bir şey söylemeden yürü)",
      "puanlar": {},
      "sonraki": ""
     }
    ]
   },
   "son": {
    "metin": "Bilmiyorum, ben de hiç sonuna kadar gitmedim. Anlatırsın belki.",
    "secenekler": [
     {
      "metin": "Tamam, görüşürüz.",
      "puanlar": {},
      "sonraki": ""
     }
    ]
   },
   "selam_ver": {
    "metin": "Selam! İyi yolculuklar.",
    "secenekler": [
     {
      "metin": "Sana da.",
      "puanlar": {},
      "sonraki": ""
     }
    ]
   }
  }
 }
};

// 2026-11-26: oyuncunun yeni alanları (bankta oturma, omuz kamerası) — oyundaki karakterler.json'dan.
ORNEK_ICERIK["karakterler.json"].oyuncu.oturma = {"not": "Bankta oturma (Park Life). Oyuncu banka yürür, arkasını döner, geçiş animasyonunun 'oturus' bölümüyle oturur; otururken 'beklemeler' sırayla (rastgele) değişir; kalkarken 'kalkis' bölümü oynar. Süreler saniye. Kişiler de aynı ayarları kullanır; oyuncu oturan biriyle konuşunca 'konusma' oynar. Relax_03/04/05 kolu yandaki arkalığa atıyor (bizim banklarda kolun koyacağı yer yok), bu yüzden listede değil.", "gecis_animasyonu": "/Game/Animasyonlar/Fab/Park/PRK_Bench_Sit_Stand_Sit_01_MH", "oturus_baslangici": 19.6, "oturus_sonu": 22.6, "kalkis_baslangici": 3.6, "kalkis_sonu": 6.0, "yaklasma_hizi": 0.75, "animasyon_oturak_yuksekligi": 42, "kalca_geride": 45, "arkaliktan": 12, "kalca_yuksekligi": 11, "diz_payi": 15, "diz_onde": 44, "el_onde": 38, "beklemeler": ["/Game/Animasyonlar/Fab/Park/PRK_Bench_Sit_Relax_01_MH", "/Game/Animasyonlar/Fab/Park/PRK_Bench_Sit_Relax_02_MH"], "konusma": "/Game/Animasyonlar/Fab/Park/PRK_Bench_Sit_Talk_02_MH"};
ORNEK_ICERIK["karakterler.json"].oyuncu.kamera.omuz_kaydirma = [40, 10];

// 2026-11-30: eşya kataloğu (esyalar.json; görevlerin "sahip/ver" adımları ve ödülleri için) — oyundakinden kısaltıldı.
ORNEK_ICERIK["esyalar.json"] = { surum: 1, ekonomi: { baslangic_altin: 60, satis_orani: 0.5 }, esyalar: {
  ekmek: { ad: "Somun ekmek", aciklama: "Fırından yeni çıkmış, iri bir somun.", fiyat: 2, tur: "yiyecek" },
  corek: { ad: "Haşhaşlı çörek", aciklama: "Tatlı, yolda yenecek küçük çörek.", fiyat: 3, tur: "yiyecek" },
  odun: { ad: "Odun", aciklama: "Bir kucak kuru odun.", fiyat: 1, tur: "malzeme" },
} };

// 2026-12-02: strateji kuralları (genel form düzenleyicisi testi için; oyundaki kurallar.json'dan kısaltıldı) ve gizlenmesi gereken
// üretilmiş bir harita ızgarası.
ORNEK_ICERIK["strateji/kurallar.json"] = {"surum": 2, "not": "ÖRNEK DEĞERLER: Strateji katmanının ilk denemesi (Aşama 1). Oranlar, nüfuslar ve arazi çarpanları yer tutucudur; Harun'la birlikte ayarlanacak.", "harita": {"varsayilan": "yesil_vadiler", "tohum": 0, "genislik": 320, "yukseklik": 200, "bolge_sayisi": [24, 36], "kara_orani": 0.42}, "arazi_turleri": [{"id": "ova", "ad": "Ova", "renk": "#8fa65a", "guz_renk": "#b3a75c", "kis_renk": "#8e8a63", "nufus_carpani": 1.0, "hareket_gun": 8, "savunma": 0.0, "verimlilik": 1.2, "agac": 0.025, "agac_turu": 0}, {"id": "orman", "ad": "Orman", "renk": "#3d6a2c", "guz_renk": "#9a6b2c", "kis_renk": "#5b5243", "nufus_carpani": 0.7, "hareket_gun": 12, "savunma": 0.15, "verimlilik": 0.8, "agac": 0.85, "agac_turu": 0}], "nufus": {"en_az": 3000, "en_cok": 14000}, "yonetim": {"not": "ÖRNEK: konsey koltukları, etkileri ve vasal sadakati yer tutucu (Aşama 6).", "konsey": [{"id": "sansolye", "ad": "Şansölye", "nitelik": "diplomasi", "aciklama": "diplomasi puanı başka ülkelerin bize bakışını iyileştirir"}, {"id": "maresal", "ad": "Mareşal", "nitelik": "askerlik", "aciklama": "askerlik puanı ordularımızı güçlendirir"}], "konsey_yasi": 16}, "birlikler": {"guc": [1.0, 0.9, 1.6]}};
ORNEK_ICERIK["strateji/haritalar/deneme/harita.json"] = { surum: 1, izgara: [[0, 1], [1, 0]] };
// Strateji olayları (Olaylar düzenleyicisi) için örnekler: kataloglar (özellik, afet, karşılaşma, meslek) ve iki olay. ÖRNEK.
Object.assign(ORNEK_ICERIK["strateji/kurallar.json"], {
  kisiler: { ozellikler: [{ id: "cesur", ad: "Cesur", zit: "temkinli" }, { id: "temkinli", ad: "Temkinli", zit: "cesur" }, { id: "comert", ad: "Cömert" }, { id: "hirsli", ad: "Hırslı" }] },
  afetler: [{ id: "kuraklik", ad: "Kuraklık" }, { id: "sel", ad: "Sel" }],
  karsilasmalar: { not: "yolda bir olayın sahne sonucu", eskiya: { ad: "Yol kesenler", kisi: "rakip_savasci", adet: 2 } },
});
ORNEK_ICERIK["strateji/meslekler.json"] = { surum: 1, meslekler: [{ id: "demirci", ad: "Demirci" }, { id: "ciftci", ad: "Çiftçi" }, { id: "tuccar", ad: "Tüccar" }] };
ORNEK_ICERIK["strateji/olaylar.json"] = {
  surum: 3, not: "ÖRNEK: olaylar, metinler ve sonuçlar yer tutucudur. İlk seçenek, oyuncu karar vermezse uygulanan güvenli seçenektir.", cevap_suresi_ay: 1,
  olaylar: [
    { id: "hasat_bayrami", baslik: "Hasat bayramı", metin: "{bolge} halkı hasadı kutlamak için bayram yapmak istiyor.",
      kosullar: { roller: ["bey", "hukumdar"], savasta: false }, aylik_olasilik: 0.028, bekleme_yil: 6,
      secenekler: [
        { metin: "Halk kendi düzenlesin", sonuclar: [{ tur: "memnuniyet", deger: 2 }] },
        { metin: "Bayramı ben karşılarım (40 altın)", sonuclar: [{ tur: "altin", deger: -40 }, { tur: "memnuniyet", deger: 8 }] },
        { metin: "Bayram vergisi koy", sonuclar: [{ tur: "altin", deger: 30 }, { tur: "ozellik_ekle", hedef: "hirsli", olasilik: 0.2 }] },
      ] },
    { id: "yol_eskiya", baslik: "Yol kesenler", metin: "Yolda eşkıyalar önünü kesti.", kosullar: { yolda: true }, aylik_olasilik: 0, bekleme_yil: 1,
      secenekler: [
        { metin: "Kesesini ver", sonuclar: [{ tur: "altin", deger: -10 }] },
        { metin: "Dövüş (3D'de karşılaş)", sonuclar: [{ tur: "sahne", hedef: "eskiya" }] },
      ] },
  ],
};
// Hazır strateji haritası (Senaryo haritası düzenleyicisi) için küçük örnek: 12×8 ızgara, 4 il, 2 ülke. ÖRNEK.
ORNEK_ICERIK["strateji/haritalar/deneme/harita.json"] = {
  surum: 2, genislik: 12, yukseklik: 8, izgara: [[0, 1], [1, 0]],
  iller: Array.from({ length: 96 }, (_, i) => { const x = i % 12, y = Math.floor(i / 12); return x === 0 || x === 11 ? -1 : (y < 4 ? 0 : 2) + (x < 6 ? 0 : 1); }),
};
ORNEK_ICERIK["strateji/haritalar/deneme/senaryo.json"] = {
  surum: 2, id: "deneme", ad: "Deneme haritası", aciklama: "ÖRNEK: dört illik küçük harita.", harita: "strateji/haritalar/deneme/harita.json",
  baslangic: { yil: 1000, ay: 1, gun: 1 }, tarihi_olaylar: [{ id: "savas_1", tur: "savas", yil: 1000, ay: 3, saldiran: "kuzey", savunan: "guney", metin: "Savaş" }],
  ulkeler: [{ id: "kuzey", ad: "Kuzey Beyliği", renk: "#6e8caa", din: "isik", kultur: "elyan" }, { id: "guney", ad: "Güney Krallığı", renk: "#8c2c34", din: "atalar", kultur: "kadesi" }],
  bolgeler: [
    { ad: "Ayvalı", ulke: "kuzey", kultur: "elyan", din: "isik", kaynaklar: ["tahil"], baskent: true, nufus_carpani: 1.5 },
    { ad: "Taşlık", ulke: "kuzey", kultur: "elyan", din: "isik", kaynaklar: ["demir", "tas"] },
    { ad: "Kumsal", ulke: "guney", kultur: "kadesi", din: "atalar", kaynaklar: ["balik"], baskent: true },
    { ad: "Bağlar", ulke: "guney", kultur: "kadesi", din: "atalar", kaynaklar: ["uzum"] },
  ],
};
ORNEK_ICERIK["strateji/kulturler.json"] = { surum: 2,
  dinler: [{ id: "isik", ad: "Işık Kilisesi", renk: "#d8c46a" }, { id: "atalar", ad: "Atalar Yolu", renk: "#8a6a4a" }],
  kulturler: [{ id: "elyan", ad: "Elyan", renk: "#4a8ab0" }, { id: "kadesi", ad: "Kadesi", renk: "#b05a4a" }, { id: "kirvan", ad: "Kirvan", renk: "#5aa060" }] };
ORNEK_ICERIK["strateji/kurallar.json"].kaynaklar = ["demir", "tas", "tahil", "balik", "uzum", "at"].map(id => ({ id, ad: id[0].toUpperCase() + id.slice(1) }));
// Yenilik ağacı (Kurallar → Yenilik ağacı) için örnek: 3 çağ, 6 yenilik. ÖRNEK.
ORNEK_ICERIK["strateji/kurallar.json"].devlet = {
  not: "ÖRNEK: yenilikler ve etkileri yer tutucu.", cag_adlari: ["Kuruluş çağı", "Yükseliş çağı", "Olgunluk çağı"], cag_gecis_orani: 0.6,
  yenilikler: [
    { id: "uc_tarla", ad: "Üç tarla düzeni", cag: 1, maliyet: 120, aciklama: "Tarlalar dönüşümlü ekilir.", etkiler: { nufus_artisi: 0.001 } },
    { id: "uzengi", ad: "Üzengi", cag: 1, maliyet: 140, aciklama: "Atlı savaşçı eyerde sağlam durur.", etkiler: { asker_gucu: 0.05 } },
    { id: "yol_aglari", ad: "Yol ağları", cag: 1, maliyet: 150, etkiler: { ikmal: 0.1, ticaret: 0.05 } },
    { id: "tas_kaleler", ad: "Taş kaleler", cag: 2, maliyet: 220, gerekli: ["yol_aglari"], etkiler: { erzak: 2 } },
    { id: "kusatma_makineleri", ad: "Kuşatma makineleri", cag: 2, maliyet: 240, gerekli: ["uzengi"], etkiler: { kusatma: 0.25 } },
    { id: "zirhli_suvari", ad: "Zırhlı süvari", cag: 3, maliyet: 320, gerekli: ["uzengi", "kusatma_makineleri"], etkiler: { asker_gucu: 0.08 } },
  ],
};

// yerleşim halkı: günlük programlar (Halk sayfası, saat şeridi). Oyundaki dosyanın kısaltılmış kopyası.
ORNEK_ICERIK["yerlesim/halk.json"] = {"surum": 12, "not": "ÖRNEK (Atölye'nin deneme kipi): oyundaki halk.json'ın kısaltılmış kopyası.", "zaman_kaymasi": 0.75, "ciftci_orani": {"mezra": 0.6, "koy": 0.5, "acik_arazi": 0.5, "kale": 0.1, "kasaba": 0.3, "sehir": 0.2, "baskent": 0.15}, "roller": [{"id": "nobetci", "ad": "Nöbetçi", "binalar": ["kisla", "kale_kulesi"], "en_cok": 4, "program": "nobet"}, {"id": "din_gorevlisi", "ad": "Mabet görevlisi", "binalar": ["mabet_buyuk", "mabet_kucuk"], "en_cok": 1, "program": "isci", "satici": {"urunler": ["sifa_otu", "merhem", "kandil"]}}, {"id": "ciftci", "ad": "Çiftçi", "binalar": [], "program": "ciftci"}, {"id": "koylu", "ad": "Köylü", "binalar": [], "program": "koylu"}, {"id": "sehirli", "ad": "Şehirli", "binalar": [], "program": "sehirli"}, {"id": "firinci", "ad": "Fırıncı", "binalar": ["firin"], "en_cok": 1, "program": "evde"}], "programlar": {"isci": [{"saat": 0, "is": "ev", "yer": "ev"}, {"saat": 7, "is": "calis", "yer": "is"}, {"saat": 12, "is": "calis", "yer": "kuyu", "calisma": {"isler": ["konus"], "tek_yer": true, "bak": "sokak"}}, {"saat": 13, "is": "calis", "yer": "is"}, {"saat": 18.5, "is": "calis", "yer": "kuyu", "calisma": {"isler": ["konus"], "tek_yer": true, "bak": "sokak"}}, {"saat": 20.5, "is": "ev", "yer": "ev"}], "nobet": [{"saat": 0, "is": "calis", "yer": "is"}, {"saat": 6, "is": "ev", "yer": "ev"}, {"saat": 9, "is": "devriye", "yer": "is"}, {"saat": 13, "is": "calis", "yer": "is"}, {"saat": 16, "is": "devriye", "yer": "is"}], "ciftci": [{"saat": 0, "is": "ev", "yer": "ev"}, {"saat": 6.5, "is": "calis", "yer": "tarla"}, {"saat": 12, "is": "calis", "yer": "kuyu", "calisma": {"isler": ["konus"], "tek_yer": true, "bak": "sokak"}}, {"saat": 13, "is": "calis", "yer": "tarla"}, {"saat": 18, "is": "calis", "yer": "kuyu", "calisma": {"isler": ["konus"], "tek_yer": true, "bak": "sokak"}}, {"saat": 20, "is": "ev", "yer": "ev"}], "koylu": [{"saat": 0, "is": "ev", "yer": "ev"}, {"saat": 7.5, "is": "calis", "yer": "ev_onu"}, {"saat": 10.5, "is": "calis", "yer": "kuyu", "calisma": {"isler": ["konus"], "tek_yer": true, "bak": "sokak"}}, {"saat": 12, "is": "calis", "yer": "ev_onu"}, {"saat": 16, "is": "calis", "yer": "kuyu", "calisma": {"isler": ["konus"], "tek_yer": true, "bak": "sokak"}}, {"saat": 18, "is": "calis", "yer": "ev_onu"}, {"saat": 21, "is": "ev", "yer": "ev"}], "evde": [{"saat": 0, "is": "ev", "yer": "ev"}, {"saat": 7, "is": "calis", "yer": "ev_onu"}, {"saat": 11.5, "is": "calis", "yer": "kuyu", "calisma": {"isler": ["konus"], "tek_yer": true, "bak": "sokak"}}, {"saat": 13, "is": "calis", "yer": "ev_onu"}, {"saat": 18, "is": "calis", "yer": "kuyu", "calisma": {"isler": ["konus"], "tek_yer": true, "bak": "sokak"}}, {"saat": 20.5, "is": "ev", "yer": "ev"}], "sehirli": [{"saat": 0, "is": "ev", "yer": "ev"}, {"saat": 7.5, "is": "calis", "yer": "ev_onu"}, {"saat": 9, "is": "dolas", "yer": "meydan", "yaricap": 9}, {"saat": 11, "is": "calis", "yer": "kuyu", "calisma": {"isler": ["konus"], "tek_yer": true, "bak": "sokak"}}, {"saat": 12, "is": "calis", "yer": "ev_onu"}, {"saat": 14.5, "is": "dolas", "yer": "meydan", "yaricap": 9}, {"saat": 16.5, "is": "calis", "yer": "kuyu", "calisma": {"isler": ["konus"], "tek_yer": true, "bak": "sokak"}}, {"saat": 18, "is": "calis", "yer": "ev_onu"}, {"saat": 21, "is": "ev", "yer": "ev"}]}, "genel_rol": {"mezra": "koylu", "koy": "koylu", "kale": "sehirli", "kasaba": "sehirli", "sehir": "sehirli", "baskent": "sehirli", "acik_arazi": "koylu"}};
ORNEK_ICERIK["yerlesim/yerlesim.json"] = {"surum": 14, "not": "ÖRNEK (Atölye'nin deneme kipi): oyundaki yerlesim.json'ın yalnız birkaç binası.", "binalar": {"not": "olcu: [cephe (yola bakan kenar), derinlik], yukseklik (m); kultur: kültüre göre ölçü; kategori: ev, ozel, tarim, savunma, su, sus; yuvarlak: taban daire (otağ, kuyu). modeller: kültür (ya da 'hepsi') -> model kimlikleri (yerlesim/modeller.json); modeller_din: din grubu (isik, muhur, gok, atalar) -> model kimlikleri (kültürün kendi 'modeller' listesi varsa o önce gelir); boşsa gri yer tutucu.", "firin": {"ad": "Fırın", "kategori": "ozel", "olcu": [8, 8], "yukseklik": 6}, "kale_kulesi": {"ad": "Kale kulesi (donjon)", "kategori": "savunma", "olcu": [14, 14], "yukseklik": 22}, "kisla": {"ad": "Kışla", "kategori": "savunma", "olcu": [24, 12], "yukseklik": 8}, "mabet_buyuk": {"ad": "Büyük mabet", "kategori": "ozel", "olcu": [20, 30], "yukseklik": 24}, "mabet_kucuk": {"ad": "Mabet", "kategori": "ozel", "olcu": [9, 14], "yukseklik": 12}}};
Object.assign(ORNEK_ICERIK["esyalar.json"].esyalar, {"sifa_otu": {"ad": "Şifa otu demeti", "aciklama": "Kanamayı durdurur; çiğnenir ya da sarılır.", "fiyat": 7, "tur": "sifa"}, "merhem": {"ad": "Merhem", "aciklama": "Şifacının yara merhemi.", "fiyat": 12, "tur": "sifa"}, "kandil": {"ad": "Kandil", "aciklama": "Pişmiş topraktan yağ kandili.", "fiyat": 5, "tur": "alet"}});

// strateji 3B harita: kaleler (Kale krokisi sayfası). Oyundaki dosyanın kısaltılmış kopyası.
ORNEK_ICERIK["strateji/harita3d.json"] = {"surum": 3, "not": "ÖRNEK (Atölye'nin deneme kipi): oyundaki harita3d.json'ın kısaltılmış kopyası (kaleler ve birkaç ayar).", "arazi": {"alt_bolme": 3, "kabartma_cm": 4800, "dag_usu": 1.45}, "yerlesim": {"ev_boy_cm": 150, "kale": {"not": "Baskent kalesi parcalardan: ortada burc, koselerde sur kuleleri, dort yanda kapili sur. konum hucre (+x dogu, +y guney); yaw 0 = kapi guneyde (kameraya donuk).", "yaw": 0, "yaricap_cm": 215, "bayrak_yukseklik_cm": 215, "parcalar": [{"model": "/Game/Tasarim/Modeller/SM_SurKule.SM_SurKule", "olcu": "yukseklik", "boy_cm": 210, "konum": [0, 0]}, {"model": "/Game/Tasarim/Modeller/SM_SurKule.SM_SurKule", "olcu": "yukseklik", "boy_cm": 140, "konum": [-0.6, -0.6]}, {"model": "/Game/Tasarim/Modeller/SM_SurKule.SM_SurKule", "olcu": "yukseklik", "boy_cm": 140, "konum": [0.6, -0.6]}, {"model": "/Game/Tasarim/Modeller/SM_SurKule.SM_SurKule", "olcu": "yukseklik", "boy_cm": 140, "konum": [-0.6, 0.6]}, {"model": "/Game/Tasarim/Modeller/SM_SurKule.SM_SurKule", "olcu": "yukseklik", "boy_cm": 140, "konum": [0.6, 0.6]}, {"model": "/Game/Tasarim/Modeller/SM_KaleKapisi.SM_KaleKapisi", "olcu": "yukseklik", "boy_cm": 115, "konum": [0, 0.6], "yaw": 90}, {"model": "/Game/Tasarim/Modeller/SM_KaleKapisi.SM_KaleKapisi", "olcu": "yukseklik", "boy_cm": 115, "konum": [0, -0.6], "yaw": 90}, {"model": "/Game/Tasarim/Modeller/SM_KaleKapisi.SM_KaleKapisi", "olcu": "yukseklik", "boy_cm": 115, "konum": [0.6, 0], "yaw": 0}, {"model": "/Game/Tasarim/Modeller/SM_KaleKapisi.SM_KaleKapisi", "olcu": "yukseklik", "boy_cm": 115, "konum": [-0.6, 0], "yaw": 0}]}}, "temalar": {"not": "Kultur temalari (anahtar: kulturler.json 'grup'). Il halkinin kulturune gore evler, baskentte ulkenin kalesi. Temada 'evler' ya da 'kale' yoksa yerlesim'dekiler kullanilir (kiyi: varsayilan). Modeller araclar/tema_binalari_uret.py.", "kiyi": {}, "orman": {"ev_boy_cm": 130, "kale": {"yaw": 0, "yaricap_cm": 205, "bayrak_yukseklik_cm": 100, "parcalar": [{"model": "/Game/Strateji/Tema/orman_kale.orman_kale", "olcu": "taban", "boy_cm": 330, "konum": [0, 0]}]}}, "dag": {"kale": {"yaw": 0, "yaricap_cm": 215, "bayrak_yukseklik_cm": 285, "parcalar": [{"model": "/Game/Tasarim/Modeller/SM_SurKule.SM_SurKule", "olcu": "yukseklik", "boy_cm": 280, "konum": [0, 0]}, {"model": "/Game/Tasarim/Modeller/SM_SurKule.SM_SurKule", "olcu": "yukseklik", "boy_cm": 170, "konum": [-0.6, -0.6]}, {"model": "/Game/Tasarim/Modeller/SM_SurKule.SM_SurKule", "olcu": "yukseklik", "boy_cm": 170, "konum": [0.6, -0.6]}, {"model": "/Game/Tasarim/Modeller/SM_SurKule.SM_SurKule", "olcu": "yukseklik", "boy_cm": 170, "konum": [-0.6, 0.6]}, {"model": "/Game/Tasarim/Modeller/SM_SurKule.SM_SurKule", "olcu": "yukseklik", "boy_cm": 170, "konum": [0.6, 0.6]}, {"model": "/Game/Tasarim/Modeller/SM_KaleKapisi.SM_KaleKapisi", "olcu": "yukseklik", "boy_cm": 130, "konum": [0, 0.6], "yaw": 90}, {"model": "/Game/Tasarim/Modeller/SM_KaleKapisi.SM_KaleKapisi", "olcu": "yukseklik", "boy_cm": 130, "konum": [0, -0.6], "yaw": 90}, {"model": "/Game/Tasarim/Modeller/SM_KaleKapisi.SM_KaleKapisi", "olcu": "yukseklik", "boy_cm": 130, "konum": [0.6, 0], "yaw": 0}, {"model": "/Game/Tasarim/Modeller/SM_KaleKapisi.SM_KaleKapisi", "olcu": "yukseklik", "boy_cm": 130, "konum": [-0.6, 0], "yaw": 0}]}}}};
