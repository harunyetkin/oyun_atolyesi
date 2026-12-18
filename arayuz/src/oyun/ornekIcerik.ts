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

// karakter oluşturma (Karakter oluşturma sayfası: sorular ve görünüm seçenekleri). Oyundaki dosyanın kopyası.
ORNEK_ICERIK["karakter_olusturma.json"] = {"surum": 3, "not": "ÖRNEK: Görünüm seçenekleri gerçek; sorular ve puanlar yer tutucudur (gerçek puanlama Harun'dan gelecek).", "temel_erkek": {"tur": "mh", "ten": "caucasian", "goz": "brown", "sac_rengi": "#3a2a1e", "kirpik": "eyelashes01", "sapka": "", "gozluk": "", "cinsiyet": "erkek", "yas_yil": 28, "boy_cm": 178, "kilo_kg": 76, "sac": "short02", "kas": "eyebrow002", "sakal": "", "takim": "", "ust": "elvs_male_shirt_untucked_bd1", "alt": "punkduck_male_classic_jeans", "ayakkabi": "shoes01", "ayarlar": {"kas": 0.25, "omuz": 0.35, "bel": -0.1, "kalca": -0.2, "gogus_kasi": 0.25, "cene_genislik": 0.35, "cene_cikiklik": 0.2, "kas_yukseklik": -0.2, "boyun": 0.25, "dudak": -0.15}, "cilt": ""}, "temel_kadin": {"tur": "mh", "ten": "caucasian", "goz": "brown", "sac_rengi": "#4a3322", "kirpik": "eyelashes03", "sapka": "", "gozluk": "", "cinsiyet": "kadin", "yas_yil": 26, "boy_cm": 166, "kilo_kg": 58, "sac": "elvs_hazel_hair", "kas": "eyebrow008", "sakal": "", "takim": "", "ust": "punkduck_lace_up_blouse", "alt": "punkduck_female_tight_jeans", "ayakkabi": "toigo_ankle_boots_female", "ayarlar": {"kas": -0.15, "omuz": -0.3, "bel": -0.35, "kalca": 0.3, "gogus": 0.25, "cene_genislik": -0.35, "cene_cikiklik": -0.2, "burun_boyut": -0.3, "burun_genislik": -0.2, "dudak": 0.3, "goz_boyut": 0.15, "kas_yukseklik": 0.15, "boyun": -0.3}, "cilt": "kadin_dogal_makyaj"}, "kategoriler": [{"id": "kimlik", "ad": "Kimlik", "kamera": "beden", "ayarlar": [{"id": "cinsiyet", "ad": "Cinsiyet", "tur": "secim", "hedef": "cinsiyet", "secenekler": [{"deger": "erkek", "ad": "Erkek"}, {"deger": "kadin", "ad": "Kadın"}]}, {"id": "yas", "ad": "Yaş", "tur": "kaydirici", "hedef": "yas_yil", "gosterim": "yil", "min": 18, "max": 80, "varsayilan": 28}, {"id": "boy", "ad": "Boy", "tur": "kaydirici", "hedef": "boy_cm", "gosterim": "cm", "min": 145, "max": 205, "varsayilan": 175}, {"id": "kilo", "ad": "Kilo", "tur": "kaydirici", "hedef": "kilo_kg", "gosterim": "kg", "min": 40, "max": 140, "varsayilan": 72}]}, {"id": "beden", "ad": "Beden", "kamera": "beden", "ayarlar": [{"id": "kas", "ad": "Kaslılık", "tur": "kaydirici", "hedef": "ayarlar.kas", "gosterim": "yuzde", "sol": "Az", "sag": "Çok", "varsayilan": 0.0}, {"id": "omuz", "ad": "Omuz genişliği", "tur": "kaydirici", "hedef": "ayarlar.omuz", "gosterim": "yuzde", "sol": "Dar", "sag": "Geniş", "varsayilan": 0.0}, {"id": "bel", "ad": "Bel", "tur": "kaydirici", "hedef": "ayarlar.bel", "gosterim": "yuzde", "sol": "İnce", "sag": "Kalın", "varsayilan": 0.0}, {"id": "kalca", "ad": "Kalça", "tur": "kaydirici", "hedef": "ayarlar.kalca", "gosterim": "yuzde", "sol": "Dar", "sag": "Geniş", "varsayilan": 0.0}, {"id": "gogus", "ad": "Göğüs", "tur": "kaydirici", "hedef": "ayarlar.gogus", "gosterim": "yuzde", "sol": "Küçük", "sag": "Büyük", "varsayilan": 0.0, "cinsiyet": "kadin"}, {"id": "gogus_kasi", "ad": "Göğüs kası", "tur": "kaydirici", "hedef": "ayarlar.gogus_kasi", "gosterim": "yuzde", "sol": "Az", "sag": "Belirgin", "varsayilan": 0.0, "cinsiyet": "erkek"}, {"id": "boyun", "ad": "Boyun", "tur": "kaydirici", "hedef": "ayarlar.boyun", "gosterim": "yuzde", "sol": "İnce", "sag": "Kalın", "varsayilan": 0.0}]}, {"id": "yuz", "ad": "Yüz", "kamera": "yuz", "ayarlar": [{"id": "yuz_genislik", "ad": "Yüz genişliği", "tur": "kaydirici", "hedef": "ayarlar.yuz_genislik", "gosterim": "yuzde", "sol": "Dar", "sag": "Geniş", "varsayilan": 0.0}, {"id": "yuz_uzunluk", "ad": "Yüz uzunluğu", "tur": "kaydirici", "hedef": "ayarlar.yuz_uzunluk", "gosterim": "yuzde", "sol": "Kısa", "sag": "Uzun", "varsayilan": 0.0}, {"id": "yuz_dolgunluk", "ad": "Yüz dolgunluğu", "tur": "kaydirici", "hedef": "ayarlar.yuz_dolgunluk", "gosterim": "yuzde", "sol": "Zayıf", "sag": "Dolgun", "varsayilan": 0.0}, {"id": "elmacik", "ad": "Elmacık kemikleri", "tur": "kaydirici", "hedef": "ayarlar.elmacik", "gosterim": "yuzde", "sol": "Düz", "sag": "Belirgin", "varsayilan": 0.0}, {"id": "yanak", "ad": "Yanaklar", "tur": "kaydirici", "hedef": "ayarlar.yanak", "gosterim": "yuzde", "sol": "Çökük", "sag": "Dolgun", "varsayilan": 0.0}, {"id": "cene_genislik", "ad": "Çene genişliği", "tur": "kaydirici", "hedef": "ayarlar.cene_genislik", "gosterim": "yuzde", "sol": "Dar", "sag": "Geniş", "varsayilan": 0.0}, {"id": "cene_cikiklik", "ad": "Çene çıkıklığı", "tur": "kaydirici", "hedef": "ayarlar.cene_cikiklik", "gosterim": "yuzde", "sol": "Geride", "sag": "Önde", "varsayilan": 0.0}, {"id": "kulak", "ad": "Kulaklar", "tur": "kaydirici", "hedef": "ayarlar.kulak", "gosterim": "yuzde", "sol": "Küçük", "sag": "Büyük", "varsayilan": 0.0}]}, {"id": "burun_agiz", "ad": "Burun ve ağız", "kamera": "yuz", "ayarlar": [{"id": "burun_boyut", "ad": "Burun büyüklüğü", "tur": "kaydirici", "hedef": "ayarlar.burun_boyut", "gosterim": "yuzde", "sol": "Küçük", "sag": "Büyük", "varsayilan": 0.0}, {"id": "burun_genislik", "ad": "Burun genişliği", "tur": "kaydirici", "hedef": "ayarlar.burun_genislik", "gosterim": "yuzde", "sol": "İnce", "sag": "Geniş", "varsayilan": 0.0}, {"id": "burun_kemer", "ad": "Burun kemeri", "tur": "kaydirici", "hedef": "ayarlar.burun_kemer", "gosterim": "yuzde", "sol": "Düz", "sag": "Kemerli", "varsayilan": 0.0}, {"id": "burun_ucu", "ad": "Burun ucu", "tur": "kaydirici", "hedef": "ayarlar.burun_ucu", "gosterim": "yuzde", "sol": "Aşağı", "sag": "Kalkık", "varsayilan": 0.0}, {"id": "dudak", "ad": "Dudaklar", "tur": "kaydirici", "hedef": "ayarlar.dudak", "gosterim": "yuzde", "sol": "İnce", "sag": "Dolgun", "varsayilan": 0.0}, {"id": "agiz_genislik", "ad": "Ağız genişliği", "tur": "kaydirici", "hedef": "ayarlar.agiz_genislik", "gosterim": "yuzde", "sol": "Dar", "sag": "Geniş", "varsayilan": 0.0}]}, {"id": "gozler", "ad": "Gözler ve kaşlar", "kamera": "yuz", "ayarlar": [{"id": "goz", "ad": "Göz rengi", "tur": "secim", "hedef": "goz", "secenekler": [{"deger": "brown", "ad": "Kahverengi"}, {"deger": "brownlight", "ad": "Açık kahve"}, {"deger": "green", "ad": "Yeşil"}, {"deger": "bluegreen", "ad": "Ela"}, {"deger": "blue", "ad": "Mavi"}, {"deger": "lightblue", "ad": "Açık mavi"}, {"deger": "deepblue", "ad": "Koyu mavi"}, {"deger": "grey", "ad": "Gri"}, {"deger": "ice", "ad": "Buz mavisi"}]}, {"id": "goz_boyut", "ad": "Göz büyüklüğü", "tur": "kaydirici", "hedef": "ayarlar.goz_boyut", "gosterim": "yuzde", "sol": "Küçük", "sag": "Büyük", "varsayilan": 0.0}, {"id": "goz_aciklik", "ad": "Göz açıklığı", "tur": "kaydirici", "hedef": "ayarlar.goz_aciklik", "gosterim": "yuzde", "sol": "Çekik", "sag": "Açık", "varsayilan": 0.0}, {"id": "goz_egim", "ad": "Göz eğimi", "tur": "kaydirici", "hedef": "ayarlar.goz_egim", "gosterim": "yuzde", "sol": "Aşağı", "sag": "Yukarı", "varsayilan": 0.0}, {"id": "kas", "ad": "Kaş şekli", "tur": "secim", "hedef": "kas", "secenekler": [{"deger": "eyebrow001", "ad": "Kaş 1"}, {"deger": "eyebrow002", "ad": "Kaş 2"}, {"deger": "eyebrow003", "ad": "Kaş 3"}, {"deger": "eyebrow004", "ad": "Kaş 4"}, {"deger": "eyebrow005", "ad": "Kaş 5"}, {"deger": "eyebrow006", "ad": "Kaş 6"}, {"deger": "eyebrow007", "ad": "Kaş 7"}, {"deger": "eyebrow008", "ad": "Kaş 8"}, {"deger": "eyebrow009", "ad": "Kaş 9"}, {"deger": "eyebrow010", "ad": "Kaş 10"}, {"deger": "eyebrow011", "ad": "Kaş 11"}, {"deger": "eyebrow012", "ad": "Kaş 12"}]}, {"id": "kas_yukseklik", "ad": "Kaş yüksekliği", "tur": "kaydirici", "hedef": "ayarlar.kas_yukseklik", "gosterim": "yuzde", "sol": "Alçak", "sag": "Yüksek", "varsayilan": 0.0}, {"id": "kirpik", "ad": "Kirpikler", "tur": "secim", "hedef": "kirpik", "secenekler": [{"deger": "eyelashes01", "ad": "Kirpik 1"}, {"deger": "eyelashes02", "ad": "Kirpik 2"}, {"deger": "eyelashes03", "ad": "Kirpik 3"}, {"deger": "eyelashes04", "ad": "Kirpik 4"}]}]}, {"id": "ten_sac", "ad": "Ten, saç ve sakal", "kamera": "yuz", "ayarlar": [{"id": "ten", "ad": "Ten tonu", "tur": "secim", "hedef": "ten", "secenekler": [{"deger": "caucasian", "ad": "Açık"}, {"deger": "asian", "ad": "Orta"}, {"deger": "african", "ad": "Koyu"}]}, {"id": "cilt", "ad": "Cilt (açık tende)", "tur": "secim", "hedef": "cilt", "secenekler": [{"deger": "", "ad": "Doğal"}, {"deger": "erkek_cilli", "ad": "Çilli", "cinsiyet": "erkek"}, {"deger": "erkek_bronz", "ad": "Bronz", "cinsiyet": "erkek"}, {"deger": "erkek_belirgin", "ad": "Belirgin dokulu", "cinsiyet": "erkek"}, {"deger": "erkek_kirli_sakal", "ad": "Kirli sakallı", "cinsiyet": "erkek"}, {"deger": "kadin_cilli", "ad": "Çilli", "cinsiyet": "kadin"}, {"deger": "kadin_bronz", "ad": "Bronz", "cinsiyet": "kadin"}, {"deger": "kadin_dogal_makyaj", "ad": "Doğal makyaj", "cinsiyet": "kadin"}, {"deger": "kadin_makyaj", "ad": "Makyajlı", "cinsiyet": "kadin"}]}, {"id": "sac", "ad": "Saç modeli", "tur": "secim", "hedef": "sac", "secenekler": [{"deger": "", "ad": "Saçsız"}, {"deger": "short01", "ad": "Kısa 1"}, {"deger": "short02", "ad": "Kısa 2"}, {"deger": "short03", "ad": "Kısa 3"}, {"deger": "short04", "ad": "Kısa 4"}, {"deger": "cortu_short_messy_hair", "ad": "Dağınık kısa"}, {"deger": "culturalibre_hair_02", "ad": "Kısa yana"}, {"deger": "culturalibre_hair_05", "ad": "Kısa klasik"}, {"deger": "culturalibre_hair_14", "ad": "Kısa düz"}, {"deger": "elvs_grump_hair", "ad": "Geriye taranmış"}, {"deger": "elvs_short_side_do", "ad": "Yandan ayrık"}, {"deger": "elvs_short_daisy_hair", "ad": "Kısa katlı"}, {"deger": "afro01", "ad": "Afro"}, {"deger": "elvs_micky_afro", "ad": "Afro topuz"}, {"deger": "elvs_braided_rows", "ad": "Örgü sıraları"}, {"deger": "bob01", "ad": "Bob"}, {"deger": "toigo_blunt_bob", "ad": "Düz bob"}, {"deger": "toigo_blunt_bob_with_bangs", "ad": "Kâküllü bob"}, {"deger": "toigo_inverted_bob", "ad": "Ters bob"}, {"deger": "elvs_wavy_bob", "ad": "Dalgalı bob"}, {"deger": "elvs_inverted_curly_bob", "ad": "Kıvırcık bob"}, {"deger": "o4saken_chinesebob01", "ad": "Kâküllü kısa"}, {"deger": "long01", "ad": "Uzun düz"}, {"deger": "culturalibre_hair_01", "ad": "Uzun koyu"}, {"deger": "o4saken_long01", "ad": "Uzun katlı"}, {"deger": "elvs_katherine_hair", "ad": "Uzun dalgalı"}, {"deger": "elvs_hazel_hair", "ad": "Uzun ince"}, {"deger": "elvs_ashley_may_hair", "ad": "Omuz hizası"}, {"deger": "punkduck_alpha7_long", "ad": "Uzun gür"}, {"deger": "punkduck_alpha7_curly", "ad": "Uzun kıvırcık"}, {"deger": "ponytail01", "ad": "At kuyruğu"}, {"deger": "braid01", "ad": "Tek örgü"}, {"deger": "elvs_french_braid_variation", "ad": "Fransız örgüsü"}, {"deger": "elvs_lara_hair", "ad": "Uzun örgü"}, {"deger": "elvs_braid_bun", "ad": "Örgülü topuz"}, {"deger": "elvs_50s_updo", "ad": "Toplu saç"}]}, {"id": "sac_rengi", "ad": "Saç rengi", "tur": "renk", "hedef": "sac_rengi", "secenekler": ["#0f0c0b", "#2a1d15", "#3a2a1e", "#5a3d27", "#7a5634", "#9c7448", "#c39b62", "#dcc092", "#e8dcc0", "#8a3b1c", "#b5532a", "#6e6e6e", "#b8b8b8", "#e6e6e6"]}, {"id": "sakal", "ad": "Sakal ve bıyık", "tur": "secim", "hedef": "sakal", "cinsiyet": "erkek", "secenekler": [{"deger": "", "ad": "Yok"}, {"deger": "wdg_scruffy_beard", "ad": "Kirli sakal", "cinsiyet": "erkek"}, {"deger": "elvs_scruffy_beard1", "ad": "Dağınık sakal", "cinsiyet": "erkek"}, {"deger": "grinsegold_full_beard", "ad": "Tam sakal", "cinsiyet": "erkek"}, {"deger": "grinsegold_beard_sigmund_wip", "ad": "Çember sakal", "cinsiyet": "erkek"}, {"deger": "rehmanpolanski_beard_viking", "ad": "Uzun sakal", "cinsiyet": "erkek"}, {"deger": "grinsegold_moustache", "ad": "Bıyık", "cinsiyet": "erkek"}, {"deger": "rehmanpolanski_moustache_viking", "ad": "Pala bıyık", "cinsiyet": "erkek"}]}, {"id": "sakal_rengi", "ad": "Sakal rengi", "tur": "renk", "hedef": "sakal_rengi", "cinsiyet": "erkek", "secenekler": ["#0f0c0b", "#2a1d15", "#3a2a1e", "#5a3d27", "#7a5634", "#9c7448", "#c39b62", "#8a3b1c", "#6e6e6e", "#b8b8b8", "#e6e6e6"]}]}, {"id": "kiyafet", "ad": "Kıyafet", "kamera": "beden", "ayarlar": [{"id": "ust", "ad": "Üst", "tur": "secim", "hedef": "ust", "secenekler": [{"deger": "elvs_crude_t-shirt_male", "ad": "Tişört", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "joepal_crude_t-shirt_female", "ad": "Tişört", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "toigo_basic_tucked_t-shirt", "ad": "Gri tişört", "puanlar": {}}, {"deger": "namuhekam_male_polo_shirt", "ad": "Polo", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "elvs_male_shirt_untucked_bd1", "ad": "Gömlek", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "elvs_male_shirt_tie_tucked1", "ad": "Gömlek ve kravat", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "elvs_hooded_sweat_jacket1", "ad": "Kapüşonlu", "puanlar": {}}, {"deger": "toigo_fisherman_sweater", "ad": "Balıkçı kazak", "puanlar": {}}, {"deger": "mindfront_knitted_sweater_01", "ad": "Örgü kazak açık", "puanlar": {}}, {"deger": "mindfront_knitted_sweater_02", "ad": "Örgü kazak koyu", "puanlar": {}}, {"deger": "mindfront_lusekofta", "ad": "Desenli hırka", "puanlar": {}}, {"deger": "toigo_camisole_top", "ad": "Askılı", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "toigo_keyhole_tank_top", "ad": "Atlet", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "ews_striped_shirt", "ad": "Çizgili", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "janexx_old_female_sweater", "ad": "Uzun kazak", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "mindfront_cardigan_long_open_front", "ad": "Uzun hırka", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "punkduck_lace_up_blouse", "ad": "Bluz", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "punkduck_off-shoulder_long-sleeve_top", "ad": "Açık omuz", "cinsiyet": "kadin", "puanlar": {}}], "bos_olabilir": true}, {"id": "alt", "ad": "Alt", "tur": "secim", "hedef": "alt", "secenekler": [{"deger": "elvs_jeans_straight_leg", "ad": "Kot", "puanlar": {}}, {"deger": "elvs_jeans_bootcut", "ad": "İspanyol kot", "puanlar": {}}, {"deger": "punkduck_male_classic_jeans", "ad": "Klasik kot", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "punkduck_female_tight_jeans", "ad": "Dar kot", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "cortu_cargo_pants", "ad": "Kargo", "puanlar": {}}, {"deger": "toigo_wool_pants", "ad": "Kumaş pantolon", "puanlar": {}}, {"deger": "elvs_male_trouser", "ad": "Pantolon", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "mindfront_male_trousers_1", "ad": "Pantolon 2", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "mindfront_male_trousers_2", "ad": "Pantolon 3", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "mindfront_female_trousers_1", "ad": "Pantolon", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "elvs_male_trouser_short_1", "ad": "Şort", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "punkduck_female_short_jeans", "ad": "Kot şort", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "cortu_jeans_shorts", "ad": "Kısa şort", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "elvs_pencil_skirt", "ad": "Kalem etek", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "elvs_gored_midi_skirt", "ad": "Midi etek", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "toigo_long_full_skirt", "ad": "Uzun etek", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "punkduck_jeans_skirt", "ad": "Kot etek", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "punkduck_black_mini_skirt", "ad": "Mini etek", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "punkduck_retro_polka_dot_skirt", "ad": "Puantiyeli etek", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "sonicteam998_maria_skirt", "ad": "Açık mavi etek", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "elvs_pleated_plaid_mini_skirt", "ad": "Ekoseli etek", "cinsiyet": "kadin", "puanlar": {}}], "bos_olabilir": true}, {"id": "takim", "ad": "Takım / elbise (üst ve altın yerine)", "tur": "secim", "hedef": "takim", "secenekler": [{"deger": "", "ad": "Yok"}, {"deger": "male_casualsuit01", "ad": "Gömlek ve kot", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "male_casualsuit02", "ad": "Uzun kollu ve kot", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "male_casualsuit03", "ad": "Çizgili gömlek", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "male_casualsuit04", "ad": "Tişört ve kot", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "male_casualsuit05", "ad": "Ceket ve kot", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "male_casualsuit06", "ad": "Beyaz tişört", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "male_elegantsuit01", "ad": "Takım elbise", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "male_worksuit01", "ad": "İş tulumu", "cinsiyet": "erkek", "puanlar": {}}, {"deger": "female_casualsuit01", "ad": "Tişört ve kot", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "female_casualsuit02", "ad": "Tişört ve şort", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "female_elegantsuit01", "ad": "Şık takım", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "female_sportsuit01", "ad": "Spor", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "toigo_shift_dress", "ad": "Düz elbise", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "toigo_halter_dress_knee_length", "ad": "Diz boyu elbise", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "toigo_halter_dress_midi", "ad": "Midi elbise", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "toigo_keyhole_neck_dress", "ad": "Desenli elbise", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "toigo_cut_out_dress", "ad": "Leopar elbise", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "toigo_camisole_dress_with_full_skirt", "ad": "Kloş elbise", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "toigo_bodice_dress_with_lace_ruffle_skirt", "ad": "Çiçekli elbise", "cinsiyet": "kadin", "puanlar": {}}, {"deger": "aethelraed_flapper_dress", "ad": "Retro elbise", "cinsiyet": "kadin", "puanlar": {}}]}]}, {"id": "aksesuar", "ad": "Ayakkabı ve aksesuar", "kamera": "beden", "ayarlar": [{"id": "ayakkabi", "ad": "Ayakkabı", "tur": "secim", "hedef": "ayakkabi", "secenekler": [{"deger": "shoes01", "ad": "Kahve ayakkabı"}, {"deger": "shoes02", "ad": "Spor ayakkabı"}, {"deger": "shoes03", "ad": "Siyah bot"}, {"deger": "shoes04", "ad": "Siyah ayakkabı"}, {"deger": "shoes05", "ad": "Beyaz spor"}, {"deger": "shoes06", "ad": "Lacivert spor"}, {"deger": "mindfront_shoes_oxford_male", "ad": "Klasik", "cinsiyet": "erkek"}, {"deger": "mindfront_shoes_oxford_female", "ad": "Klasik", "cinsiyet": "kadin"}, {"deger": "toigo_ankle_boots_male", "ad": "Bot", "cinsiyet": "erkek"}, {"deger": "toigo_ankle_boots_female", "ad": "Bot", "cinsiyet": "kadin"}, {"deger": "culturalibre_male_boots", "ad": "Uzun bot", "cinsiyet": "erkek"}, {"deger": "culturalibre_sneakers", "ad": "Basketbol"}, {"deger": "punkduck_running_shoes_01", "ad": "Koşu"}, {"deger": "punkduck_tennis_shoes", "ad": "Tenis"}, {"deger": "punkduck_comfortable_sneakers", "ad": "Rahat spor"}, {"deger": "callharvey3d_harvey_saddleshoes1", "ad": "İki renkli"}, {"deger": "toigo_ballet_flats", "ad": "Babet", "cinsiyet": "kadin"}, {"deger": "toigo_flats", "ad": "Leopar babet", "cinsiyet": "kadin"}, {"deger": "toigo_stiletto_booties", "ad": "Topuklu bot", "cinsiyet": "kadin"}, {"deger": "dressupdoc_sandals1", "ad": "Sandalet", "cinsiyet": "kadin"}]}, {"id": "sapka", "ad": "Şapka", "tur": "secim", "hedef": "sapka", "secenekler": [{"deger": "", "ad": "Yok"}, {"deger": "fedora01", "ad": "Fötr"}, {"deger": "jujube_newsboy_cap", "ad": "Kasket"}, {"deger": "aethelraed_unraed_cloche_hat", "ad": "Kloş şapka", "cinsiyet": "kadin"}]}, {"id": "gozluk", "ad": "Gözlük", "tur": "secim", "hedef": "gozluk", "secenekler": [{"deger": "", "ad": "Yok"}, {"deger": "kwnet_at_optical_glasses", "ad": "Gözlük"}, {"deger": "frankyaye_glasses_library_male", "ad": "Kalın çerçeve"}, {"deger": "spamrakuen_tbm_glasses_frames_01", "ad": "Siyah çerçeve"}, {"deger": "spamrakuen_sagerfrogs_glasses_01", "ad": "Renkli camlı"}, {"deger": "spamrakuen_sagerfrogs_glasses_03", "ad": "Çerçevesiz"}, {"deger": "toigo_round_glasses_leopard", "ad": "Yuvarlak"}]}]}], "adimlar": [{"id": "ekipman", "soru": "Yola çıkarken yanına ne alırsın?", "secenekler": [{"id": "harita", "ad": "Bir harita", "puanlar": {"ornek_b": 1}}, {"id": "kitap", "ad": "Bir kitap", "puanlar": {"ornek_a": 1}}, {"id": "hicbir_sey", "ad": "Hiçbir şey, ne olursa", "puanlar": {"ornek_c": 1}}]}, {"id": "tarz", "soru": "Kıyafet seçerken en çok neye dikkat edersin?", "secenekler": [{"id": "rahatlik", "ad": "Rahatlığa", "puanlar": {"ornek_a": 1}}, {"id": "duzgunluk", "ad": "Düzgün görünmeye", "puanlar": {"ornek_b": 1}}, {"id": "farklilik", "ad": "Farklı olmaya", "puanlar": {"ornek_c": 1}}]}]};

/** Özelleştirilebilir insanların parça adları (oyundaki varliklar/insanlar_mh/bilgi.json'dan; karakter oluşturma açılır listeleri). */
export const ORNEK_INSAN_PARCALARI: Record<string, string[]> = {"erkek": ["alt_cortu_cargo_pants", "alt_elvs_jeans_bootcut", "alt_elvs_jeans_straight_leg", "alt_elvs_male_trouser", "alt_elvs_male_trouser_short_1", "alt_mindfront_male_trousers_1", "alt_mindfront_male_trousers_2", "alt_punkduck_male_classic_jeans", "alt_toigo_wool_pants", "ayakkabi_callharvey3d_harvey_saddleshoes1", "ayakkabi_culturalibre_male_boots", "ayakkabi_culturalibre_sneakers", "ayakkabi_mindfront_shoes_oxford_male", "ayakkabi_punkduck_comfortable_sneakers", "ayakkabi_punkduck_running_shoes_01", "ayakkabi_punkduck_tennis_shoes", "ayakkabi_shoes01", "ayakkabi_shoes02", "ayakkabi_shoes03", "ayakkabi_shoes04", "ayakkabi_shoes05", "ayakkabi_shoes06", "ayakkabi_toigo_ankle_boots_male", "gozluk_frankyaye_glasses_library_male", "gozluk_kwnet_at_optical_glasses", "gozluk_spamrakuen_sagerfrogs_glasses_01", "gozluk_spamrakuen_sagerfrogs_glasses_03", "gozluk_spamrakuen_tbm_glasses_frames_01", "gozluk_toigo_round_glasses_leopard", "kas_eyebrow001", "kas_eyebrow002", "kas_eyebrow003", "kas_eyebrow004", "kas_eyebrow005", "kas_eyebrow006", "kas_eyebrow007", "kas_eyebrow008", "kas_eyebrow009", "kas_eyebrow010", "kas_eyebrow011", "kas_eyebrow012", "kirpik_eyelashes01", "kirpik_eyelashes02", "kirpik_eyelashes03", "kirpik_eyelashes04", "sac_afro01", "sac_bob01", "sac_braid01", "sac_cortu_short_messy_hair", "sac_culturalibre_hair_01", "sac_culturalibre_hair_02", "sac_culturalibre_hair_05", "sac_culturalibre_hair_14", "sac_elvs_50s_updo", "sac_elvs_ashley_may_hair", "sac_elvs_braid_bun", "sac_elvs_braided_rows", "sac_elvs_french_braid_variation", "sac_elvs_grump_hair", "sac_elvs_hazel_hair", "sac_elvs_inverted_curly_bob", "sac_elvs_katherine_hair", "sac_elvs_lara_hair", "sac_elvs_micky_afro", "sac_elvs_short_daisy_hair", "sac_elvs_short_side_do", "sac_elvs_wavy_bob", "sac_long01", "sac_o4saken_chinesebob01", "sac_o4saken_long01", "sac_ponytail01", "sac_punkduck_alpha7_curly", "sac_punkduck_alpha7_long", "sac_short01", "sac_short02", "sac_short03", "sac_short04", "sac_toigo_blunt_bob", "sac_toigo_blunt_bob_with_bangs", "sac_toigo_inverted_bob", "sakal_elvs_scruffy_beard1", "sakal_grinsegold_beard_sigmund_wip", "sakal_grinsegold_full_beard", "sakal_grinsegold_moustache", "sakal_rehmanpolanski_beard_viking", "sakal_rehmanpolanski_moustache_viking", "sakal_wdg_scruffy_beard", "sapka_fedora01", "sapka_jujube_newsboy_cap", "takim_male_casualsuit01", "takim_male_casualsuit02", "takim_male_casualsuit03", "takim_male_casualsuit04", "takim_male_casualsuit05", "takim_male_casualsuit06", "takim_male_elegantsuit01", "takim_male_worksuit01", "ust_elvs_crude_t-shirt_male", "ust_elvs_hooded_sweat_jacket1", "ust_elvs_male_shirt_tie_tucked1", "ust_elvs_male_shirt_untucked_bd1", "ust_mindfront_knitted_sweater_01", "ust_mindfront_knitted_sweater_02", "ust_mindfront_lusekofta", "ust_namuhekam_male_polo_shirt", "ust_toigo_basic_tucked_t-shirt", "ust_toigo_fisherman_sweater"], "kadin": ["alt_cortu_cargo_pants", "alt_cortu_jeans_shorts", "alt_elvs_gored_midi_skirt", "alt_elvs_jeans_bootcut", "alt_elvs_jeans_straight_leg", "alt_elvs_pencil_skirt", "alt_elvs_pleated_plaid_mini_skirt", "alt_mindfront_female_trousers_1", "alt_punkduck_black_mini_skirt", "alt_punkduck_female_short_jeans", "alt_punkduck_female_tight_jeans", "alt_punkduck_jeans_skirt", "alt_punkduck_retro_polka_dot_skirt", "alt_sonicteam998_maria_skirt", "alt_toigo_long_full_skirt", "alt_toigo_wool_pants", "ayakkabi_callharvey3d_harvey_saddleshoes1", "ayakkabi_culturalibre_sneakers", "ayakkabi_dressupdoc_sandals1", "ayakkabi_mindfront_shoes_oxford_female", "ayakkabi_punkduck_comfortable_sneakers", "ayakkabi_punkduck_running_shoes_01", "ayakkabi_punkduck_tennis_shoes", "ayakkabi_shoes01", "ayakkabi_shoes02", "ayakkabi_shoes03", "ayakkabi_shoes04", "ayakkabi_shoes05", "ayakkabi_shoes06", "ayakkabi_toigo_ankle_boots_female", "ayakkabi_toigo_ballet_flats", "ayakkabi_toigo_flats", "ayakkabi_toigo_stiletto_booties", "gozluk_frankyaye_glasses_library_male", "gozluk_kwnet_at_optical_glasses", "gozluk_spamrakuen_sagerfrogs_glasses_01", "gozluk_spamrakuen_sagerfrogs_glasses_03", "gozluk_spamrakuen_tbm_glasses_frames_01", "gozluk_toigo_round_glasses_leopard", "kas_eyebrow001", "kas_eyebrow002", "kas_eyebrow003", "kas_eyebrow004", "kas_eyebrow005", "kas_eyebrow006", "kas_eyebrow007", "kas_eyebrow008", "kas_eyebrow009", "kas_eyebrow010", "kas_eyebrow011", "kas_eyebrow012", "kirpik_eyelashes01", "kirpik_eyelashes02", "kirpik_eyelashes03", "kirpik_eyelashes04", "sac_afro01", "sac_bob01", "sac_braid01", "sac_cortu_short_messy_hair", "sac_culturalibre_hair_01", "sac_culturalibre_hair_02", "sac_culturalibre_hair_05", "sac_culturalibre_hair_14", "sac_elvs_50s_updo", "sac_elvs_ashley_may_hair", "sac_elvs_braid_bun", "sac_elvs_braided_rows", "sac_elvs_french_braid_variation", "sac_elvs_grump_hair", "sac_elvs_hazel_hair", "sac_elvs_inverted_curly_bob", "sac_elvs_katherine_hair", "sac_elvs_lara_hair", "sac_elvs_micky_afro", "sac_elvs_short_daisy_hair", "sac_elvs_short_side_do", "sac_elvs_wavy_bob", "sac_long01", "sac_o4saken_chinesebob01", "sac_o4saken_long01", "sac_ponytail01", "sac_punkduck_alpha7_curly", "sac_punkduck_alpha7_long", "sac_short01", "sac_short02", "sac_short03", "sac_short04", "sac_toigo_blunt_bob", "sac_toigo_blunt_bob_with_bangs", "sac_toigo_inverted_bob", "sapka_aethelraed_unraed_cloche_hat", "sapka_fedora01", "sapka_jujube_newsboy_cap", "takim_aethelraed_flapper_dress", "takim_female_casualsuit01", "takim_female_casualsuit02", "takim_female_elegantsuit01", "takim_female_sportsuit01", "takim_toigo_bodice_dress_with_lace_ruffle_skirt", "takim_toigo_camisole_dress_with_full_skirt", "takim_toigo_cut_out_dress", "takim_toigo_halter_dress_knee_length", "takim_toigo_halter_dress_midi", "takim_toigo_keyhole_neck_dress", "takim_toigo_shift_dress", "ust_elvs_hooded_sweat_jacket1", "ust_ews_striped_shirt", "ust_janexx_old_female_sweater", "ust_joepal_crude_t-shirt_female", "ust_mindfront_cardigan_long_open_front", "ust_mindfront_knitted_sweater_01", "ust_mindfront_knitted_sweater_02", "ust_mindfront_lusekofta", "ust_punkduck_lace_up_blouse", "ust_punkduck_off-shoulder_long-sleeve_top", "ust_toigo_basic_tucked_t-shirt", "ust_toigo_camisole_top", "ust_toigo_fisherman_sweater", "ust_toigo_keyhole_tank_top"]};
