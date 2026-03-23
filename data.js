// ====== CHECKOUT SALES DATA (Eduzz) — 08/03 a 22/03/2026 ======
const checkoutSales = [
  {id:98213045,date:"22/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Jurandir Bispo da Silva Junior",utm_source:"link_biojLj69c00e06deba4fca0b91f809",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683",state:""},
  {id:98212703,date:"22/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Alice Santos Araujo",utm_source:"FBjLj69c009a36e9c466cef45e5db",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 10 - 4 anos de faculdade|120243657376170683::PAZXh0bgNhZW0BMABhZGlkAasxELxT3YtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAadJ3KRQKraycJK8LhoTMItIlyE7E1dVCA46vQnWeJzqrdAx5VIMcdXOn-DjIQ_aem_VB1QN0xuAX2Lz3Cz4cGJQg::",state:""},
  {id:98212360,date:"22/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Daniel Henrique Salles",utm_source:"FBjLj69bd4b48a0cc652573d4fe04",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 12 - revolução mkt|120243771458380683::PAZXh0bgNhZW0BMABhZGlkAasxErY_F_tzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAadcH-WafVT0yKDpzalLmWy5ku8uxDRnahFs69AIZCiSXLqMLVAba6DBGjnF-A_aem_fnag-JrvNEAmQpwMwcVI9w::",state:"CE"},
  {id:98205792,date:"22/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Juliana de Almeida Ferreira",utm_source:"FBjLj69bfd60e40916ef50cdfb1da",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasxELxJfUtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAae_InzynUSdNIFUkpYwhHxrOvAfCu_kUcV_sfCnnxOnlYfAPPCFKq-DFAZi5g_aem_qhsNs4zPRBIhYgl4YQ6T-g::",state:""},
  {id:98204151,date:"22/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Herika Rocha",utm_source:"FBjLj69bfc3ed1e71067b5965b37b",utm_campaign:"15/03/2026 -  Evento Pago — PV 3|120243631731800683",utm_medium:"00 - aberto 25-54|120243631731780683",utm_content:"Vídeo - 06 - Carro o que é Closer digital|120243657454480683::PAZXh0bgNhZW0BMABhZGlkAasxELyEintzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaf_T62t4x2vmequsnk7qSjuSlm2sL9wqCljzrMviKPXHP2ydgPwqac75nfBjg_aem_JfNYOZAz8gxbeH8ICI2cCA::",state:"AL"},
  {id:98202946,date:"22/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Fabrício dos Santos Nascimento",utm_source:"FBjLj69bf76f1791e45389d38481b",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasxELxJfUtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAafyu0NNou6VAXPRybOw-hKdrm4pO-p2nPaz_n1-jSzNj1IeAacQa7oXodclAg_aem_8uEuZIIVmweF56OxgiCWNg::",state:""},
  {id:98202273,date:"22/03/2026",value:5.90,ganhoLiquido:3.41,method:"Pix",client:"Fábio Espindola Paranhos",utm_source:"",utm_campaign:"",utm_medium:"",utm_content:"",state:"SP"},
  {id:98200514,date:"21/03/2026",value:5.90,ganhoLiquido:3.41,method:"Pix",client:"Tainara Cassiano Batista",utm_source:"",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98198442,date:"21/03/2026",value:5.90,ganhoLiquido:3.41,method:"Pix",client:"Clara Freitas Dourado",utm_source:"",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98198094,date:"21/03/2026",value:5.90,ganhoLiquido:3.41,method:"Pix",client:"Patrícia Juliana de Goveia",utm_source:"",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98198036,date:"21/03/2026",value:5.90,ganhoLiquido:3.41,method:"Pix",client:"HEROTILDE MARQUES",utm_source:"",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98193568,date:"21/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Isac Carlos Araujo Barbosa",utm_source:"FBjLj69beefbad468990140c19a34",utm_campaign:"15/03/2026 -  Evento Pago — PV 3|120243631731800683",utm_medium:"00 - aberto 25-54|120243631731780683",utm_content:"Vídeo - 06 - Carro o que é Closer digital|120243657454480683::PAYW9leAQrzwJleHRuA2FlbQEwAGFkaWQBqzEQvISKe3NydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp3HHYoeCpIuiuj7Xwq7ISi_Qhk-10tJYpUSXSSsMZ15RouHT0NpTh5sPzMrC_aem_HA7cgQnf-PRyBhuQdUgWZg::",state:""},
  {id:98188692,date:"21/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Gabriel Teixeira Ramos da Silva",utm_source:"FBjLj69bec5cad468990140b3ec53",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasxELxJfUtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAadE-WlivadwZV1yYjmTuaw8eRTy1vas5Rotnpv-Yt5A3RTXMSwj7nx2PnjjIQ_aem_c3z_-Qh0IFlfZrbQ2q2VuQ::",state:"RJ"},
  {id:98173438,date:"20/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Joseane Souza Oliveira",utm_source:"FBjLj69bded4c105aa22eec4da09e",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 10 - 4 anos de faculdade|120243657376170683::PAZXh0bgNhZW0BMABhZGlkAasxELxT3YtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAael3_OMau3w5MpCb0DdRj7TCMPcfytUKH_QZWVmxriWv523t5vSqHVyV7t0-A_aem_cFoKtJExsBzfudpcPC5y9Q::",state:""},
  {id:98172049,date:"20/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Thiago Gama",utm_source:"org_yt_closer_high_ticketjLj69bde4504287d186876c6a49",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98170742,date:"20/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Adrielly Eduarda bezerra Messias",utm_source:"FBjLj69bdd7188bf63a3a3432350e",utm_campaign:"15/03/2026 -  Evento Pago — PV 3|120243631731800683",utm_medium:"00 - aberto 25-54|120243631731780683",utm_content:"Vídeo - 06 - Carro o que é Closer digital|120243657454480683::PAZXh0bgNhZW0BMABhZGlkAasxELyEintzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaeF67oAEJRe84tdhbzCWgYut3W6fM1iZsByM3VGEHl74dboozST5TJ9TZHEpQ_aem_UMEbH0JFt7uSletSlQxTMA::",state:"RN"},
  {id:98170512,date:"20/03/2026",value:19.90,ganhoLiquido:17.41,method:"Credito",client:"Ana Carla da Silva",utm_source:"link_biojLj69bdd325728fda4326ad934b",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98169157,date:"20/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Nicolas Ayrton Soler",utm_source:"FBjLj69ba9ed5c2f7cf8c929bfd57",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasxELxJfUtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAafX7xID8kJ8jf4TfwRpIGWkuCa4ZErAz3PW6aDo0Wu2GzYgwvbsZ0DzGvDb1g_aem_XVSA7gLyM6PnrbOmiKR1dQ::",state:""},
  {id:98168625,date:"20/03/2026",value:19.90,ganhoLiquido:17.41,method:"Credito",client:"Renan Manerich",utm_source:"FBjLj69bdba054e75877046adc145",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasxELxJfUtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAacFQL0uN-g4sG7xnk_EJyhnoz_hku024BZkSl6OHDN2Aai9Mdu6BasInoS0vw_aem_ZzsCU71xHwUOE7BOa_24Aw::",state:""},
  {id:98167128,date:"20/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Ana Paula Rodrigues Galvão",utm_source:"FBjLj69bda7e4d5373ba402c493ed",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasxELxJfUtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaea3F41igqPGRFgDhNt4xgD0Rynlo3CowUGwpGIjSVbLY6ksvtDH-ThADxzIg_aem_yxxkijWZS5Bzg0bVpxtlIg::",state:"MA"},
  {id:98158543,date:"20/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Victor Hugo de Souza Silva",utm_source:"link_bio",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98149256,date:"19/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Antonio Delfino Neto",utm_source:"FBjLj69bcaaad9626d004b5e5fd64",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasxELxJfUtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaffL71PURdMtyAZqQ-2Aw9kJKkrUE3Jduf3Fwlgf4vutZw9-Tn0LwL9dihisg_aem_FsDPBE7mzGCyhPZgvno3VQ::",state:"BA"},
  {id:98145300,date:"19/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"João Vitor Zavitoski",utm_source:"link_biojLj69bc753161d7283617d53106",utm_campaign:"",utm_medium:"",utm_content:"",state:"SP"},
  {id:98142291,date:"19/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Erlon Nery Chaves",utm_source:"Lucas",utm_campaign:"",utm_medium:"",utm_content:"",state:"MG"},
  {id:98141357,date:"19/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"José Luciano Oliveira Junior",utm_source:"link_biojLj69bc573ef351462a44c282ba",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98137799,date:"19/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Rayane dos santos silva",utm_source:"Lucas",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98137588,date:"19/03/2026",value:19.90,ganhoLiquido:17.41,method:"Credito",client:"Maisa Ayroso Meier",utm_source:"Zuca",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98134324,date:"19/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Delma Massocato",utm_source:"FBjLj69bc186b418a5d1f8559542b",utm_campaign:"15/03/2026 -  Evento Pago — PV 3|120243631731800683",utm_medium:"00 - aberto 25-54|120243631731780683",utm_content:"Vídeo - 03 - A meta anunciou|120243631731790683::IwZmRpZBZQM-JzK6yCnNiYAfRkVRA__DQ_-RlWZXh0bgNhZW0BMABhZGlkAasw8i9XeLtzcnRjBmFwcF9pZAwzNTA2ODU1MzE3MjgAAR4TQNdBmrrVThP2x6RUKz9rd7tsOiWItgnmwpt43lX-7bGHCNvoWCLH9YJb9w_aem_0-mfYJkqFMyZjhyUi-CGDw::",state:"PR"},
  {id:98125264,date:"19/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Rosimeire Samara Rogeri",utm_source:"FBjLj69bbd4a5bf05a5a09f97716e",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasw8l7xSwtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAac8OUcj5ARI6kqovxifuUZz9BYPTfjO2ZvyT80y6SiG-1tj6NV2YjKJ0tEnTQ_aem_KisbpAWJUxWomrgvudFBvw::",state:"SP"},
  {id:98123555,date:"19/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Hernani Pacobahyba de Oliveira",utm_source:"FBjLj69bbbfdf9f4cd3b99a352f69",utm_campaign:"15/03/2026 -  Evento Pago — PV 3|120243631731800683",utm_medium:"00 - aberto 25-54|120243631731780683",utm_content:"Vídeo - 06 - Carro o que é Closer digital|120243657454480683::PAZXh0bgNhZW0BMABhZGlkAasw-CzeLJtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAadR7cVd_0PqteuXOFR0RI1KyEAUzPj_TaicRLBkpYbEv7Qw6lDd3n-nd2b1ew_aem_Gj1OaDQ0njnymBNQ6xZUdQ::",state:""},
  {id:98116735,date:"18/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Natali Nóbrega de Oliveira",utm_source:"Lucas",utm_campaign:"",utm_medium:"",utm_content:"",state:"SP"},
  {id:98116156,date:"18/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Rejane da Silva Ferreira Guedes",utm_source:"Zuca",utm_campaign:"",utm_medium:"",utm_content:"",state:"MG"},
  {id:98111412,date:"18/03/2026",value:19.90,ganhoLiquido:17.41,method:"Credito",client:"Fabrício Bastos Resende",utm_source:"FBjLj69baf72864feb3b84b81d31b",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::IwZXh0bgNhZW0BMABhZGlkAasw8l7xSwtzcnRjBmFwcF9pZAo2NjI4NTY4Mzc5AAEepWIHbFVtbLK-vFcW11ifclOGFExLVPmDnPbiUXdUhBCICChAMp-hDiR-7No_aem_fWGnfKuMxbK_SVpLPevBaA::",state:""},
  {id:98108512,date:"18/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Paulla Gomes",utm_source:"FBjLj69bad9948ccd3cdca66382c7",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasw8l7xSwtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAadlfypB9u2OAcx4RgDkKPXZZvoA8KqqBVJq9HM5YEfSkuuv1rZbWKVo7ssHCQ_aem_XWM4J93B4nbeyj4qXq0zUA::",state:""},
  {id:98107774,date:"18/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Carla de Oliveira Santos",utm_source:"Lucas",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98087898,date:"17/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Luana Lautenschlaeger",utm_source:"FBjLj69b9e736e9f7b154b849bd78",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasw8l7xSwtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAadxjlnU_mNVIlC1orF91noiUfdxBiQlrOzkabRkooj0zY_vlH3L5yUMqEKxmw_aem_UTmbKxFztLq56uOAclC9aQ::",state:""},
  {id:98085841,date:"17/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Michelly Panceri",utm_source:"link_biojLj69b9d1c6626bd7cec5d55c8f",utm_campaign:"",utm_medium:"",utm_content:"",state:"ES"},
  {id:98084660,date:"17/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Daniella de Lima Lerner Magalhães",utm_source:"FBjLj69b9c4674dd1bb7637301ffb",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasw8l7xSwtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAafxWXZNW6elz4Xb3CPdfnoP4ECTbU5tRH3Zp76kstGa2N_IFzP9wFZjAu2rUg_aem_cSyVTcp4hTiWJaOzQlDfSA::",state:""},
  {id:98082569,date:"17/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Luis Albuquerque",utm_source:"FBjLj69b8359e1cf85aa17f2d7fc3",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PV 2|120243631692390683",utm_medium:"00 - aberto 25-54|120243631692400683",utm_content:"19 - closer frustrado - 19,90|120243631692410683::IwY2xjawQlFOxleHRuA2FlbQEwAGFkaWQBqzDyLKSNu3NydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR7b1jzojSO-0uOjrWWm_NVV8Hq8dwVYFPa8Z5LNGDXDPSJhDJNt-IkFMFOgww_aem_WvB_0uotg0Eo2g8UyC4rbg::",state:"DF"},
  {id:98076427,date:"17/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Eder Antônio Pirajao da Silva",utm_source:"FBjLj69b97a3627396b9291f2a0ea",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasw8l7xSwtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaetjU5JkvM1kh8xOFi6PHCMBkvMqCAgWDMnbVbE90j13CzGIUpdo62FIVhJ6A_aem_SKfIZe1fk0lLE1kS4fbXJQ::",state:"PR"},
  {id:98075032,date:"17/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Gerbson Moreira da Silva",utm_source:"Zuca",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98074717,date:"17/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Francisco de Assis Do Nascimento Moreira",utm_source:"FBjLj69b96e4b4dd1bb763714967a",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasw8l7xSwtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaevZ_CKKtnyMXKxSLuh8IPL-uPl_OLpdRsURQZP3Ek5UyMz-IIzd_6ELSUVYw_aem_745kFfI2aSMKY9XqHdvyeA::",state:""},
  {id:98066754,date:"17/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Dandara Rocha",utm_source:"FBjLj69b9328fca5538025b93da26",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasw8l7xSwtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaf_yBwf5BbGNlB_lFFhmtL42GwKbrIrQ_l_dJ4m1SyTE2OhDuEpHwn5N42bwQ_aem_Lm8t8RfqOsIg32oM324gCg::",state:""},
  {id:98064885,date:"17/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Warley Thiago Souza Gomes",utm_source:"FBjLj69b7bc2fdd4857852fa60ee4",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasw8l7xSwtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaekug1vOxASEL69F4j7P8Himnl2-mkpuHrpbJ-PchD6GcOn-z5GOPt5Lud11Q_aem_JZQnIds8KoRuY7NbaSJZ8Q::",state:"MG"},
  {id:98063987,date:"17/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Alexandre Souza",utm_source:"FBjLj69b8ca6b06e50ea7468a9d7c",utm_campaign:"15/03/2026 -  Evento Pago — PV 3|120243631731800683",utm_medium:"00 - aberto 25-54|120243631731780683",utm_content:"Vídeo - 06 - Carro o que é Closer digital|120243657454480683::PAZXh0bgNhZW0BMABhZGlkAasw-CzeLJtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAae777l5y0q1NmsLmQpT4ObGRb_BEUEgmr6qLe6aLGXsZcJyDHXBEnVHozTdMw_aem_5vyp9hGfm4dKFa4cH93NqQ::",state:""},
  {id:98060494,date:"16/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Daniel Campos Sardinha",utm_source:"FBjLj69b89b7c6134c1ba4cc6f787",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 01 - Se você é gestor|120243536942150683",state:""},
  {id:98055641,date:"16/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"jucilene santos rugeri",utm_source:"FBjLj69b86dc2e776464dff10e27b",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PV 2|120243631692390683",utm_medium:"00 - aberto 25-54|120243631692400683",utm_content:"Vídeo - 01 - Se você é gestor|120243631692450683::PAZXh0bgNhZW0BMABhZGlkAasw8iyruatzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAae2new_kfv6PKEEeScUVBKdNX08AEsTK9tnFu9erT5r91hYDQaHO4ZG8EYhTA_aem_VC6cRr-olC1-NCM6ehlTTw::",state:""},
  {id:98053169,date:"16/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Luana da Silva Brito",utm_source:"FBjLj69b853931987057a285cbb5b",utm_campaign:"15/03/2026 -  Evento Pago — PV 3|120243631731800683",utm_medium:"00 - aberto 25-54|120243631731780683",utm_content:"Vídeo - 01 - Se você é gestor|120243631731770683::PAZXh0bgNhZW0BMABhZGlkAasw8i9R02tzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaf9cqAmXZRuC4l_pkpMV6UPq8yZMqapIjb9JrpNF34aW4wXX1gnwm_hNRtDNQ_aem_nkSfupbQdwH-Jc9Y8-kDHw::",state:"AM"},
  {id:98050557,date:"16/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Mayara da Silva Amorim",utm_source:"FBjLj69b837b092b80ec95ae3a0d7",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 05 - Depoimento + CTA|120243632467130683::PAZXh0bgNhZW0BMABhZGlkAasw8l7xSwtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAacQUfC1gXynycX3hBDPMVohkn_F-dLCx3ArID87adjNMvhtOKZDaEgX7tDkEA_aem_-MTpenkk_QhSv05YzT7uwg::",state:""},
  {id:98045618,date:"16/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Naara Santos",utm_source:"Lucas",utm_campaign:"",utm_medium:"",utm_content:"",state:"RR"},
  {id:98032173,date:"15/03/2026",value:19.90,ganhoLiquido:17.41,method:"Credito",client:"Ana Kalyne Alencar Vieira",utm_source:"FBjLj69b7210d9fdaeb545780101e",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"18 - Estático 08 - R$19,90|120243417867160683::PAZXh0bgNhZW0BMABhZGlkAaswwGLlyXtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaffIZqW41BdwhHFFLTSOho1pIkXEmpD3uZCUaHu0Vm_CIJYBfXupa7c0ypfjw_aem_bcpJ15JzAOUwh-0n3MMnEA::",state:"PE"},
  {id:98023501,date:"15/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Richard Pereira da luz",utm_source:"FBjLj69b3011d58b22a73d0a8ecc4",utm_campaign:"[CTC] [CV] ToFu Evento Pago — PAGINA JEZZ - Story|120243426228910683",utm_medium:"00 - aberto 25-54 - Story|120243426228940683",utm_content:"Story - Closer Frustado|120243539996900683::PAZXh0bgNhZW0BMABhZGlkAasw3US2QRtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAacaUJ27roOM9-Djm3j4gThbHxtCJ3FU--TwmCfGgW_W3I80FjbeySlDFmFEUg_aem_8b4vR38wSebuyZEnr6Iwzw::",state:"MA"},
  {id:98022706,date:"15/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Ana Carolina Verones de Oliveira",utm_source:"FBjLj69b6a5b7d5762661cabcf76b",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"18 - Estático 08 - R$19,90|120243417867160683::PAZXh0bgNhZW0BMABhZGlkAaswwGLlyXtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAad8A__qaHZbBsBZTlLw8lI-gPPvdZNF2Xwmw71CUbV5opgFiJMgF1ojwHZbjQ_aem_w47YG0XzjeQcfDLQRB_ezA::",state:""},
  {id:98019344,date:"15/03/2026",value:19.90,ganhoLiquido:17.41,method:"Credito",client:"Artur Costa Alves de Oliveira",utm_source:"link_biojLj69b621102502382d374b177b",utm_campaign:"",utm_medium:"social",utm_content:"link_in_bio::PAZXh0bgNhZW0DMTAwAHNydGMGYXBwX2lkDDI1NjI4MTA0MDU1OAABp1Pk3_xU-q-a-CWU59_Hg1twWIbMAqCz7aaHXA8W7hJXGMk15fegtCI43Ihr_aem_75aWI186sqglAXPsAPptvw::",state:""},
  {id:98011386,date:"14/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Mariano andreetta",utm_source:"FBjLj69b5a378b5ddf51738181caf",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"Vídeo - 03 -|120243538744170683::IwZXh0bgNhZW0BMABhZGlkAasw3Ie9VOtzcnRjBmFwcF9pZAo2NjI4NTY4Mzc5AAEeCOdd5qeJRZt5SaWu27fGvEJmkSNgccrDDfgikzqnIzFtjHrB1E5QxBG9wXE_aem_DYIvpIPG8lWJDzYGARaeqA::",state:""},
  {id:98008314,date:"14/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Liliane Dinora Rodrigues Siqueira",utm_source:"link_biojLj69b57416deb1b6e3561ddd55",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:98003922,date:"14/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Luis Felipe Martins",utm_source:"FBjLj69b545294e4c39053f34a2ef",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"18 - Estático 08 - R$19,90|120243417867160683::PAZXh0bgNhZW0BMABhZGlkAaswwGLlyXtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaf5VDETzckjim6Y58egxz9bUPDs9Q4IuSfd9K1kKl7DNEs3tQMNFHK-ky4gog_aem_Gyk706iIBoxAbxg2PL9SBA::",state:"MA"},
  {id:97993518,date:"13/03/2026",value:19.90,ganhoLiquido:17.41,method:"Credito",client:"Otávio Henrique Ribeiro",utm_source:"FBjLj69b48255f94b9b1ac4b0de96",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"18 - Estático 08 - R$19,90|120243417867160683::IwdGRjcAQfCSRleHRuA2FlbQEwAGFkaWQBqzDAYuXJe3NydGMGYXBwX2lkDDM1MDY4NTUzMTcyOAABHv7z0WBIQCrC8WPy817gtem3AOxHSOrtzJWCrn-d4Wtd8qpoi_v325jaa7Ud_aem_ARRmtrAE-cXlN-MozcsDiA::",state:"SP"},
  {id:97975945,date:"13/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Vitor Carvalho",utm_source:"FBjLj69b3ee5386ceaad4700f35f1",utm_campaign:"[CTC] [CV] ToFu Evento Pago — PAGINA JEZZ - Story|120243426228910683",utm_medium:"00 - aberto 25-54 - Story|120243426228940683",utm_content:"Story - Lógico que você não trabalha|120243426600840683::PAYW9leAQgzj1leHRuA2FlbQEwAGFkaWQBqzDCasszi3NydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABpx8fknKa3T7gNkjHiJnUgX_JhrjL759OJN6BP2OBvEowCa7YQzARvi4qcwD3_aem_P1IOF-dG9T7xdAkbIfpGLw::",state:""},
  {id:97973226,date:"13/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Denise Varone Maia",utm_source:"FBjLj69b38b897577e777c33d005c",utm_campaign:"[CTC] [CV] ToFu Evento Pago — PAGINA JEZZ - Story|120243426228910683",utm_medium:"00 - aberto 25-54 - Story|120243426228940683",utm_content:"Story - Virar Influencer|120243426597710683::PAZXh0bgNhZW0BMABhZGlkAaswwmrFQBtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAae1BcwrQi6S1ToeEPW5-9PJBUGv7Og-6536D6sMAKWG17l9Y-oNDEYEMIB1OA_aem_g-JBzR2uKvPiP7f_ZbCPqw::",state:""},
  {id:97967485,date:"12/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Matheus Marinho da Silva",utm_source:"FBjLj69b34eda91ea33cd41f769f6",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"18 - Estático 08 - R$19,90|120243417867160683::PAaWdyZAQgLidleHRuA2FlbQEwAGFkaWQBqzDAYuXJe3NydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABpzfP3VuN6ta8Pp5_PVS1JXfBMnJy0pCpy4T0kprtxzpYdqlShm_Olah13TF__aem_PULWkw75dSQWZ6RQYPlIWw::",state:"RJ"},
  {id:97944305,date:"12/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Claudia Rakaloski",utm_source:"FBjLj69b285b9442a953d7a2a07bc",utm_campaign:"[CTC] [CV] ToFu Evento Pago — PAGINA JEZZ - Story|120243426228910683",utm_medium:"00 - aberto 25-54 - Story|120243426228940683",utm_content:"Story - Lógico que você não trabalha|120243426600840683::PAZXh0bgNhZW0BMABhZGlkAaswwmrLM4tzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaeWStCYXD_rxlD9voAOE4KUdrFFOPl93Wpsbl3zt5JNCa54wSM8Jtd52vap6g_aem_mfzC8cH4r9sJEBzodllahw::",state:"SC"},
  {id:97928839,date:"11/03/2026",value:19.90,ganhoLiquido:17.41,method:"Pix",client:"Gabriele de Andrade",utm_source:"link_biojLj69b06e0886840b172b33dea1",utm_campaign:"",utm_medium:"",utm_content:"",state:"DF"},
  {id:97925479,date:"11/03/2026",value:27.00,ganhoLiquido:24.51,method:"Pix",client:"Lucas Pimentel Oliveira",utm_source:"link_biojLj69b1912599ee41626223a64c",utm_campaign:"",utm_medium:"",utm_content:"",state:""},
  {id:97924308,date:"11/03/2026",value:27.00,ganhoLiquido:24.51,method:"Credito",client:"Ana Carolina Silva Castro",utm_source:"FBjLj69b16245fa46694cd2d645b6",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243372604340683",utm_medium:"00 - aberto 25-54|120243372604400683",utm_content:"15 - Estática 05 - Lobo de wall|120243372604420683::PAZXh0bgNhZW0BMABhZGlkAaswtg9T8RtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAafOQv9Ef-Trdzdd96gfRQcfmalefOWzy5ACX-WBoZ3NzerQDOdJLQ-xrtyExQ_aem_xropoSqEAF1b6WLi0emw-A::",state:""},
  {id:97895211,date:"10/03/2026",value:27.00,ganhoLiquido:24.51,method:"Credito",client:"Shirley Araújo de Mello",utm_source:"FBjLj69b03536e44baa6d6af3d78b",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243011690660683",utm_medium:"00 - aberto 25-54|120243011690710683",utm_content:"13 - Estática 05 - Vermelho|120243151651300683::PAZXh0bgNhZW0BMABhZGlkAaswnzOMrKtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAacQNp5-2af88M1OrbH4hXX3YDzPTLEmkxKfMuAaPTZQHLPrtWbuBpPiqUaApw_aem_A0_sn9hAO6GodZf43snYsA::",state:""},
  {id:97861080,date:"09/03/2026",value:27.00,ganhoLiquido:24.51,method:"Pix",client:"Michelle tavares",utm_source:"FBjLj69aec54b115e9bb9f6d449f8",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243011690660683",utm_medium:"00 - aberto 25-54|120243011690710683",utm_content:"19 - Estático 09|120243273634230683::PAZXh0bgNhZW0BMABhZGlkAaswnzqPG6tzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAafgfKqAeUstMY3fIM8qDWm1w3_Z5ayvhQoHTrnofUin_UGYFUvB_szwDw3D2g_aem_amYiS0QR0Aj5wRveECT4OQ::",state:"SC"},
  {id:97861056,date:"09/03/2026",value:27.00,ganhoLiquido:24.51,method:"Pix",client:"Julio Cesar Lauer",utm_source:"FBjLj69aec67eebbda59ed8c60411",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243011690660683",utm_medium:"00 - aberto 25-54|120243011690710683",utm_content:"19 - Estático 09|120243273634230683::PAZXh0bgNhZW0BMABhZGlkAaswnzqPG6tzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAafv_wOusY188zmmOBcgnBRGAyNunllw2u4YKf_Us5m-wkYaoeZW83Es3MFyqw_aem_-ZNXw3CryAlmMQ1wx7Hbkg::",state:""},
  {id:97846575,date:"09/03/2026",value:27.00,ganhoLiquido:24.51,method:"Pix",client:"Leonardo Vitor de Souza",utm_source:"eduzz_rvp_email",utm_campaign:"eduzz_rvp",utm_medium:"eduzz_rvp_sale",utm_content:"08 - Estático 04 - Verde|120243011690700683::PAb21jcAQYe1RleHRuA2FlbQEwAGFkaWQBqzBh1Bo-C3NydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp72OFO0186FwqowMei56ysyqsXzw40vb9S9hIN4xmM_PVAlyBq_g4TVCMQ5x_aem_CLLdbcSF4lXLx--NL3f1tw::",state:"SP"},
  {id:97845781,date:"08/03/2026",value:27.00,ganhoLiquido:24.51,method:"Pix",client:"Barbara iohana Francisco da Silva",utm_source:"FBjLj69ac1563ef2408248b3cc3ad",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243011690660683",utm_medium:"00 - aberto 25-54|120243011690710683",utm_content:"13 - Estática 05 - Vermelho|120243151651300683::PAZXh0bgNhZW0BMABhZGlkAaswnzOMrKtzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAadieHXPgzd-XFh8yE9yKQHrYMGz9zn5yydZUlwYO8YsOLgT8A3m6tgRz-WwRw_aem_dBBBFSs464v6-tTBZLNXhg::",state:""},
  {id:97844979,date:"08/03/2026",value:27.00,ganhoLiquido:24.51,method:"Credito",client:"Eloara Beatriz Araújo Louly",utm_source:"FBjLj69add85e09a872ebb44c8080",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243011690660683",utm_medium:"00 - aberto 25-54|120243011690710683",utm_content:"14 - Estática 06 - Laranja|120243151713150683::PAZXh0bgNhZW0BMABhZGlkAaswnzOyDvtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAadidOg7ZL-iPIfhxeMDuZtBQftJoG6BS0Es3XAacbOzrGdx3c5oeukt9LZ0bA_aem_bPA_KGXry0ZPFKsEZQvzgg::",state:""},
  {id:97844185,date:"08/03/2026",value:27.00,ganhoLiquido:24.51,method:"Pix",client:"Vanessa Barbosa Souza",utm_source:"FBjLj69ab582ad2e1e6c7ce9badf7",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243011690660683",utm_medium:"00 - aberto 25-54|120243011690710683",utm_content:"13 - Estática 05 - Vermelho|120243151651300683::PAZXh0bgNhZW0BMABhZGlkAaswnzOMrKtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaeJxb1iuM_kAgOjYNawXB6BtqfysgHSbg0qOx7mORVx5DSji3FUBlyV9TcpLg_aem_Kk1pVKqMDqzwKx35gSLkWw::",state:"RJ"},
  {id:97841151,date:"08/03/2026",value:27.00,ganhoLiquido:24.51,method:"Pix",client:"Elaine de Paula Pianura",utm_source:"FBjLj69ada891326ea2fdb4bb81e9",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243011690660683",utm_medium:"00 - aberto 25-54|120243011690710683",utm_content:"19 - Estático 09|120243273634230683::PAZXh0bgNhZW0BMABhZGlkAaswnzqPG6tzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAafh4VfxV6_tcZAcOyDreeNgfp1aAeejFwaYFy6h3X105ht0veN1Q-I3_2bAHQ_aem_lluks4WXPYTZBgjw0xVeVA::",state:""},
  {id:97840217,date:"08/03/2026",value:27.00,ganhoLiquido:24.51,method:"Pix",client:"Walter Gabriel Faria Amorim",utm_source:"FBjLj69ad9e6c9b5639d6c65fe30e",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243011690660683",utm_medium:"00 - aberto 25-54|120243011690710683",utm_content:"16 - Estito 06|120243273588780683::PAZXh0bgNhZW0BMABhZGlkAaswnztXwttzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaeZVaczrfvQKqg5Mce5Deh1YhtgA6jh825resPEM8NoHGxA7Vb2xt5itG2Lzg_aem_Iphvpu6rcJTtF_YbRc1P3A::",state:""},
  {id:97834303,date:"08/03/2026",value:27.00,ganhoLiquido:24.51,method:"Credito",client:"Felipe Silva Vitor",utm_source:"FBjLj69a998cfb3e8d424ef851c63",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243011690660683",utm_medium:"00 - aberto 25-54|120243011690710683",utm_content:"08 - Estático 04 - Verde|120243011690700683::PAZXh0bgNhZW0BMABhZGlkAaswYdPaALtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAae9pDFq2lEHZE3t8RG0aRAynBkgdV-d1hMJBVvZMfXEZ-mqCRQeVE1JiDGLCw_aem_2P2_C2GQYxPUDVf0ytUVXg::",state:""},
  {id:97832881,date:"08/03/2026",value:27.00,ganhoLiquido:24.51,method:"Pix",client:"Adriana cesario de Santana",utm_source:"FBjLj69ad6e178ef5b8724db201d3",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243011690660683",utm_medium:"00 - aberto 25-54|120243011690710683",utm_content:"08 - Estático 04 - Verde|120243011690700683::PAZXh0bgNhZW0BMABhZGlkAaswYdQaPgtzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAadwpdQgQ_CknX54s_mLKZz8xk_Xq2AcDv1Juo8nbAZKrryqcGRFWWn4ywRS0g_aem_1mUMRxfmcVst-6-RpjnAMA::",state:"DF"},
  {id:97828705,date:"08/03/2026",value:27.00,ganhoLiquido:24.51,method:"Pix",client:"Thaise Gomes",utm_source:"FBjLj69acf9f27dc5f9477f4cb458",utm_campaign:"[Átila] 02/03/2026 -  Evento Pago — PAGINA JEZZ|120243011690660683",utm_medium:"00 - aberto 25-54|120243011690710683",utm_content:"08 - Estático 04 - Verde|120243011690700683::PAZXh0bgNhZW0BMABhZGlkAaswYdQ0B5tzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAac3-2hWtkb2Spv8--pRupC2q9IQQ-EWTRFMlmMvAtb7E8p44aor4y6Rtx5V8A_aem_lEc9fuTAm4VoWOaS3-fXUg::",state:"MG"},
];

// ====== FACEBOOK ADS DATA — 08/03 a 22/03/2026 ======
const facebookAds = [
  {ad:"Vídeo - 05 - Depoimento + CTA",adset:"00 - aberto 25-54",spent:1390.11,results:34,cpr:40.89,impressions:34873,reach:22176,roas:0.487},
  {ad:"18 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:877.43,results:13,cpr:67.49,impressions:31219,reach:14359,roas:0.295},
  {ad:"Vídeo - 06 - Carro o que é Closer digital",adset:"00 - aberto 25-54",spent:487.98,results:12,cpr:40.66,impressions:15916,reach:10927,roas:0.489},
  {ad:"19 - Estático 09",adset:"00 - aberto 25-54",spent:438.39,results:3,cpr:146.13,impressions:12064,reach:5658,roas:0.136},
  {ad:"Story - Lógico que você não trabalha",adset:"00 - aberto 25-54 - Story",spent:364.6,results:3,cpr:121.53,impressions:7499,reach:4976,roas:0.164},
  {ad:"Story - Qual impacto teria se seu salário... - v2",adset:"00 - aberto 25-54 - Story",spent:327.87,results:0,cpr:0,impressions:11870,reach:6371,roas:0},
  {ad:"13 - Estática 05 - Vermelho",adset:"00 - aberto 25-54",spent:319.05,results:5,cpr:63.81,impressions:9949,reach:5021,roas:0.312},
  {ad:"Vídeo - 02 - Você sabe a profissão que mais cresce?",adset:"00 - aberto 25-54",spent:189.5,results:0,cpr:0,impressions:3588,reach:2240,roas:0},
  {ad:"16 - Estático 06",adset:"00 - aberto 25-54",spent:157.17,results:1,cpr:157.17,impressions:3765,reach:1686,roas:0.127},
  {ad:"08 - Estático 04 - Verde",adset:"00 - aberto 25-54",spent:130.92,results:3,cpr:43.64,impressions:3857,reach:2971,roas:0.456},
  {ad:"Story - Virar Influencer",adset:"00 - aberto 25-54 - Story",spent:127.24,results:1,cpr:127.24,impressions:3046,reach:1938,roas:0.156},
  {ad:"13 - Estática 05 - Vermelho",adset:"00 - aberto 25-54",spent:123.6,results:1,cpr:123.6,impressions:3599,reach:2713,roas:0.161},
  {ad:"Vídeo - 10 - 4 anos de faculdade",adset:"00 - aberto 25-54",spent:99.47,results:0,cpr:0,impressions:2113,reach:1545,roas:0},
  {ad:"Vídeo - 01 - Se você é gestor",adset:"00 - aberto 25-54",spent:98.41,results:3,cpr:32.8,impressions:1747,reach:1339,roas:0.607},
  {ad:"15 - Estática 05 - Lobo de wall",adset:"00 - aberto 25-54",spent:95.78,results:2,cpr:47.89,impressions:2632,reach:1714,roas:0.416},
  {ad:"19 - closer frustrado - 19,90",adset:"00 - aberto 25-54",spent:91.61,results:0,cpr:0,impressions:1979,reach:1023,roas:0},
  {ad:"Vídeo - 05 - Depoimento + CTA",adset:"00 - aberto 25-54",spent:84.86,results:0,cpr:0,impressions:2158,reach:1963,roas:0},
  {ad:"14 - Estática 06 - Laranja",adset:"00 - aberto 25-54",spent:84.3,results:2,cpr:42.15,impressions:1953,reach:887,roas:0.472},
  {ad:"Vídeo - 08 - Você gastou 04 anos",adset:"00 - aberto 25-54",spent:73.69,results:1,cpr:73.69,impressions:1110,reach:850,roas:0.27},
  {ad:"19 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:70.99,results:0,cpr:0,impressions:1877,reach:852,roas:0},
  {ad:"19 - Estático 09",adset:"00 - aberto 25-54",spent:67.98,results:0,cpr:0,impressions:1356,reach:969,roas:0},
  {ad:"Vídeo - 10 - 4 anos de faculdade",adset:"00 - aberto 25-54",spent:53.91,results:0,cpr:0,impressions:884,reach:702,roas:0},
  {ad:"Vídeo - 10 - 4 anos de faculdade",adset:"00 - aberto 25-54",spent:50.07,results:0,cpr:0,impressions:584,reach:537,roas:0},
  {ad:"Vídeo - 10 - 4 anos de faculdade",adset:"00 - aberto 25-54",spent:47.95,results:3,cpr:15.98,impressions:869,reach:640,roas:1.245},
  {ad:"Vídeo - 10 - 4 anos de faculdade",adset:"00 - aberto 25-54",spent:43.74,results:0,cpr:0,impressions:804,reach:685,roas:0},
  {ad:"Story - Lógico que você ainda não trabalha no digital",adset:"00 - aberto 25-54 - Story",spent:42.17,results:0,cpr:0,impressions:1206,reach:939,roas:0},
  {ad:"Vídeo - 01 - Se você é gestor",adset:"00 - aberto 25-54",spent:40.64,results:2,cpr:20.32,impressions:646,reach:531,roas:0.979},
  {ad:"18 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:36.91,results:0,cpr:0,impressions:1578,reach:1249,roas:0},
  {ad:"15 - Estática 05 - Lobo de wall",adset:"00 - aberto 25-54",spent:36.31,results:2,cpr:18.16,impressions:975,reach:660,roas:1.096},
  {ad:"17 - Estático 07",adset:"00 - aberto 25-54",spent:35.66,results:0,cpr:0,impressions:777,reach:571,roas:0},
  {ad:"16 - Estático 06",adset:"00 - aberto 25-54",spent:33.31,results:0,cpr:0,impressions:854,reach:575,roas:0},
  {ad:"Vídeo - 12 - revolução mkt",adset:"00 - aberto 25-54",spent:31.89,results:1,cpr:31.89,impressions:748,reach:509,roas:0.624},
  {ad:"Vídeo - 11 Miriam",adset:"00 - aberto 25-54",spent:30.75,results:0,cpr:0,impressions:669,reach:506,roas:0},
  {ad:"Vídeo - 08 - Você gastou 04 anos",adset:"00 - aberto 25-54",spent:30.52,results:0,cpr:0,impressions:483,reach:384,roas:0},
  {ad:"08 - Estático 04 - Verde",adset:"00 - aberto 25-54",spent:28.13,results:0,cpr:0,impressions:627,reach:474,roas:0},
  {ad:"Vídeo - 05 - Flávio Augusto",adset:"00 - aberto 25-54",spent:28.08,results:0,cpr:0,impressions:383,reach:321,roas:0},
  {ad:"Vídeo - 04 - Closer digital + Vídeo da Miriam",adset:"00 - aberto 25-54",spent:26.43,results:0,cpr:0,impressions:391,reach:308,roas:0},
  {ad:"Vídeo - 11 - Isso ou aquilo",adset:"00 - aberto 25-54",spent:23.45,results:0,cpr:0,impressions:425,reach:321,roas:0},
  {ad:"Vídeo - 02 - Você sabe a profissão que mais cresce?",adset:"00 - aberto 25-54",spent:23.32,results:0,cpr:0,impressions:472,reach:413,roas:0},
  {ad:"Vídeo - 06 - Carro o que é Closer digital",adset:"00 - aberto 25-54",spent:22.52,results:0,cpr:0,impressions:642,reach:605,roas:0},
  {ad:"Vídeo - 07 - 500 reais",adset:"00 - aberto 25-54",spent:21.13,results:0,cpr:0,impressions:264,reach:239,roas:0},
  {ad:"Story - Closer Frustado",adset:"00 - aberto 25-54 - Story",spent:20.92,results:1,cpr:20.92,impressions:473,reach:355,roas:0.951},
  {ad:"18 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:18.15,results:0,cpr:0,impressions:596,reach:497,roas:0},
  {ad:"Vídeo - 01 - Se você é gestor",adset:"00 - aberto 25-54",spent:16.79,results:2,cpr:8.39,impressions:307,reach:267,roas:2.37},
  {ad:"Story - Lógico que você ainda não trabalha no digital - 02",adset:"00 - aberto 25-54 - Story",spent:16.08,results:0,cpr:0,impressions:298,reach:239,roas:0},
  {ad:"19 - closer frustrado - 19,90",adset:"00 - aberto 25-54",spent:15.53,results:0,cpr:0,impressions:500,reach:331,roas:0},
  {ad:"Vídeo - 09 - Você ganha pouco",adset:"00 - aberto 25-54",spent:13.24,results:0,cpr:0,impressions:216,reach:164,roas:0},
  {ad:"18 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:13.11,results:0,cpr:0,impressions:666,reach:639,roas:0},
  {ad:"Vídeo - 11 Miriam",adset:"00 - aberto 25-54",spent:12.51,results:0,cpr:0,impressions:334,reach:259,roas:0},
  {ad:"Vídeo - 02 - Você sabe a profissão que mais cresce?",adset:"00 - aberto 25-54",spent:11.78,results:0,cpr:0,impressions:160,reach:147,roas:0},
  {ad:"19 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:11.61,results:0,cpr:0,impressions:223,reach:134,roas:0},
  {ad:"Vídeo - 01 - Se você é gestor",adset:"00 - aberto 25-54",spent:11.48,results:0,cpr:0,impressions:191,reach:163,roas:0},
  {ad:"14 - Estática 06 - Laranja",adset:"00 - aberto 25-54",spent:11.22,results:0,cpr:0,impressions:264,reach:193,roas:0},
  {ad:"Vídeo - 02 - Você sabe a profissão que mais cresce?",adset:"00 - aberto 25-54",spent:10.47,results:0,cpr:0,impressions:135,reach:115,roas:0},
  {ad:"Vídeo - 02 - Você sabe a profissão que mais cresce?",adset:"00 - aberto 25-54",spent:9.8,results:0,cpr:0,impressions:89,reach:85,roas:0},
  {ad:"Vídeo - 03 - A meta anunciou",adset:"00 - aberto 25-54",spent:9.75,results:1,cpr:9.75,impressions:64,reach:56,roas:2.041},
  {ad:"18 - Estático 08",adset:"00 - aberto 25-54",spent:9.64,results:0,cpr:0,impressions:179,reach:150,roas:0},
  {ad:"Vídeo - 08 - Você gastou 04 anos",adset:"00 - aberto 25-54",spent:9.62,results:0,cpr:0,impressions:102,reach:97,roas:0},
  {ad:"Vídeo - 04 - Closer digital + Vídeo da Miriam",adset:"00 - aberto 25-54",spent:9.4,results:0,cpr:0,impressions:141,reach:113,roas:0},
  {ad:"Vídeo - 08 - Você gastou 04 anos",adset:"00 - aberto 25-54",spent:9.17,results:0,cpr:0,impressions:134,reach:114,roas:0},
  {ad:"Vídeo - 06 - Carro o que é Closer digital",adset:"00 - aberto 25-54",spent:8.97,results:0,cpr:0,impressions:194,reach:174,roas:0},
  {ad:"Vídeo - 09 - Você ganha pouco",adset:"00 - aberto 25-54",spent:8.56,results:0,cpr:0,impressions:130,reach:109,roas:0},
  {ad:"Vídeo - 06 - Carro o que é Closer digital",adset:"00 - aberto 25-54",spent:8.25,results:0,cpr:0,impressions:166,reach:151,roas:0},
  {ad:"19 - closer frustrado - 19,90",adset:"00 - aberto 25-54",spent:7.95,results:0,cpr:0,impressions:266,reach:174,roas:0},
  {ad:"Story - Preso em um trabalho que não gosta",adset:"00 - aberto 25-54 - Story",spent:7.32,results:0,cpr:0,impressions:198,reach:157,roas:0},
  {ad:"Story - Você faz 10k por semana...",adset:"00 - aberto 25-54 - Story",spent:7.26,results:0,cpr:0,impressions:158,reach:131,roas:0},
  {ad:"19 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:6.56,results:0,cpr:0,impressions:96,reach:77,roas:0},
  {ad:"Vídeo - 04 - Closer digital + Vídeo da Miriam",adset:"00 - aberto 25-54",spent:5.96,results:0,cpr:0,impressions:103,reach:92,roas:0},
  {ad:"Vídeo - 07 - 500 reais",adset:"00 - aberto 25-54",spent:4.91,results:0,cpr:0,impressions:50,reach:46,roas:0},
  {ad:"19 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:4.87,results:0,cpr:0,impressions:76,reach:60,roas:0},
  {ad:"007 - Estático",adset:"00 - aberto 25-54",spent:4.72,results:0,cpr:0,impressions:124,reach:87,roas:0},
  {ad:"Vídeo - 07 - 500 reais",adset:"00 - aberto 25-54",spent:4.18,results:0,cpr:0,impressions:55,reach:48,roas:0},
  {ad:"19 - closer frustrado - 19,90",adset:"00 - aberto 25-54",spent:4.14,results:0,cpr:0,impressions:55,reach:50,roas:0},
  {ad:"19 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:4.0,results:0,cpr:0,impressions:109,reach:86,roas:0},
  {ad:"17 - Estático 07",adset:"00 - aberto 25-54",spent:3.64,results:0,cpr:0,impressions:94,reach:85,roas:0},
  {ad:"Vídeo - 04 - Closer digital + Vídeo da Miriam",adset:"00 - aberto 25-54",spent:3.58,results:0,cpr:0,impressions:54,reach:48,roas:0},
  {ad:"Vídeo - 04 - Closer digital + Vídeo da Miriam",adset:"00 - aberto 25-54",spent:3.52,results:0,cpr:0,impressions:85,reach:79,roas:0},
  {ad:"Vídeo - 03 - A meta anunciou",adset:"00 - aberto 25-54",spent:3.46,results:0,cpr:0,impressions:59,reach:43,roas:0},
  {ad:"19 - closer frustrado - 19,90",adset:"00 - aberto 25-54",spent:3.16,results:0,cpr:0,impressions:52,reach:40,roas:0},
  {ad:"Vídeo - 07 - 500 reais",adset:"00 - aberto 25-54",spent:3.06,results:0,cpr:0,impressions:44,reach:41,roas:0},
  {ad:"Vídeo - 09 - Você ganha pouco",adset:"00 - aberto 25-54",spent:2.83,results:0,cpr:0,impressions:41,reach:33,roas:0},
  {ad:"Vídeo - 09 - Você ganha pouco",adset:"00 - aberto 25-54",spent:2.76,results:0,cpr:0,impressions:45,reach:36,roas:0},
  {ad:"18 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:2.54,results:0,cpr:0,impressions:118,reach:107,roas:0},
  {ad:"Vídeo - 08 - Você gastou 04 anos",adset:"00 - aberto 25-54",spent:2.44,results:0,cpr:0,impressions:47,reach:37,roas:0},
  {ad:"Vídeo - 01 - Se você é gestor",adset:"00 - aberto 25-54",spent:2.03,results:0,cpr:0,impressions:45,reach:40,roas:0},
  {ad:"012 - Estático",adset:"00 - aberto 25-54",spent:0.66,results:0,cpr:0,impressions:17,reach:12,roas:0},
  {ad:"Vídeo - 03 - A meta anunciou",adset:"00 - aberto 25-54",spent:0.57,results:0,cpr:0,impressions:9,reach:7,roas:0},
  {ad:"004 - Estático",adset:"00 - aberto 25-54",spent:0.56,results:0,cpr:0,impressions:6,reach:6,roas:0},
  {ad:"014 - Estático",adset:"00 - aberto 25-54",spent:0.51,results:0,cpr:0,impressions:13,reach:12,roas:0},
  {ad:"006 - Estático",adset:"00 - aberto 25-54",spent:0.45,results:0,cpr:0,impressions:17,reach:14,roas:0},
  {ad:"18 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:0.45,results:0,cpr:0,impressions:13,reach:12,roas:0},
  {ad:"Vídeo - 02 - Você sabe a profissão que mais cresce?",adset:"00 - aberto 25-54",spent:0.37,results:0,cpr:0,impressions:5,reach:5,roas:0},
  {ad:"Story - Qual impacto teria se seu salario...",adset:"00 - aberto 25-54 - Story",spent:0.36,results:0,cpr:0,impressions:10,reach:10,roas:0},
  {ad:"Vídeo - 04 - Closer digital + Vídeo da Miriam",adset:"00 - aberto 25-54",spent:0.33,results:0,cpr:0,impressions:4,reach:4,roas:0},
  {ad:"003 - Estático",adset:"00 - aberto 25-54",spent:0.3,results:0,cpr:0,impressions:10,reach:7,roas:0},
  {ad:"Vídeo - 06 - Carro o que é Closer digital",adset:"00 - aberto 25-54",spent:0.27,results:0,cpr:0,impressions:2,reach:2,roas:0},
  {ad:"19 - Estático 08 - R$19,90",adset:"00 - aberto 25-54",spent:0.21,results:0,cpr:0,impressions:8,reach:6,roas:0},
  {ad:"Vídeo - 03 - A meta anunciou",adset:"00 - aberto 25-54",spent:0.18,results:0,cpr:0,impressions:6,reach:6,roas:0},
  {ad:"011- Estático",adset:"00 - aberto 25-54",spent:0.17,results:0,cpr:0,impressions:6,reach:3,roas:0},
  {ad:"Vídeo - 09 - Você ganha pouco",adset:"00 - aberto 25-54",spent:0.12,results:0,cpr:0,impressions:5,reach:5,roas:0},
  {ad:"Vídeo - 03 - A meta anunciou",adset:"00 - aberto 25-54",spent:0.08,results:0,cpr:0,impressions:5,reach:4,roas:0},
  {ad:"010 - Estático",adset:"00 - aberto 25-54",spent:0.06,results:0,cpr:0,impressions:5,reach:4,roas:0},
  {ad:"005 - Vídeo",adset:"00 - aberto 25-54 — Vídeo",spent:0.03,results:0,cpr:0,impressions:3,reach:3,roas:0},
  {ad:"005 - Estático",adset:"00 - aberto 25-54",spent:0.01,results:0,cpr:0,impressions:1,reach:1,roas:0},
  {ad:"015 - Estático",adset:"00 - aberto 25-54",spent:0.01,results:0,cpr:0,impressions:1,reach:1,roas:0},
  {ad:"002 - Video",adset:"00 - aberto 25-54 — Vídeo",spent:0.0,results:0,cpr:0,impressions:1,reach:1,roas:0},
  {ad:"06 - Estático 02",adset:"00 - aberto 25-54",spent:0.0,results:0,cpr:0,impressions:1,reach:1,roas:0},
];

// ====== GENDER CLASSIFICATION (by first name) ======
const femaleNames = new Set([
  'adriana','adrielly','alice','ana','barbara','bárbara','carla','clara','claudia','cláudia','dandara','daniella','delma','denise','elaine','eloara','gabriele','herika','hérika','herotilde','joseane','jucilene','juliana','liliane','luana','maisa','mayara','michelle','michelly','naara','natali','patrícia','patricia','paulla','rayane','rejane','rosimeire','shirley','tainara','thaise','vanessa'
]);
const maleNames = new Set([
  'alexandre','antonio','antônio','artur','daniel','eder','éder','erlon','fabrício','fabricio','fábio','fabio','felipe','francisco','gabriel','gerbson','hernani','isac','joão','joao','josé','jose','julio','júlio','jurandir','leonardo','lucas','luis','luís','mariano','matheus','nicolas','otávio','otavio','renan','richard','thiago','victor','vitor','walter','warley'
]);

function classifyGender(clientName) {
  const firstName = clientName.trim().split(/\s+/)[0].toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const firstNameOriginal = clientName.trim().split(/\s+/)[0].toLowerCase();

  if (femaleNames.has(firstNameOriginal) || femaleNames.has(firstName)) return 'F';
  if (maleNames.has(firstNameOriginal) || maleNames.has(firstName)) return 'M';

  if (firstName.endsWith('a')) return 'F';
  if (firstName.endsWith('o') || firstName.endsWith('os') || firstName.endsWith('on')) return 'M';

  return 'N/D';
}

// ====== CLASSIFICATION LOGIC — 3 canais ======
function classifySource(sale) {
  // 1. Convite: ganho líquido = 3.41 (oferta Convite R$9,90)
  if (sale.ganhoLiquido === 3.41) return 'Convite';

  const src = (sale.utm_source || '').toLowerCase().trim();
  const campaign = (sale.utm_campaign || '').toLowerCase().trim();

  // 2. Campanhas pagas do Facebook = Tráfego Pago
  if (campaign.includes('evento pago') || campaign.includes('[\u00e1tila]') || campaign.includes('[ctc]')) return 'Tráfego Pago';

  // 3. UTM sources do Facebook/Instagram = Tráfego Pago
  if (src.startsWith('fb') || src.startsWith('instagram_') || src.startsWith('facebook_')) return 'Tráfego Pago';

  // 4. Nomes de vendedores/afiliados = Orgânico
  const organicKeywords = ['lucas','zuca','kelvin','gabriel','jez','jazz','organico','orgânico'];
  for (const kw of organicKeywords) {
    if (src === kw || src.startsWith(kw)) return 'Orgânico';
  }

  // 5. Link bio SEM campanha paga = Orgânico
  if (src.startsWith('link_bio') && !campaign) return 'Orgânico';

  // 6. Orgânico YouTube
  if (src.includes('org_yt')) return 'Orgânico';

  // 7. Eduzz recuperação = Orgânico
  if (src.startsWith('eduzz_rvp')) return 'Orgânico';

  // 8. Sem UTM ou qualquer outro = Tráfego Pago
  return 'Tráfego Pago';
}

// Process all sales
checkoutSales.forEach(sale => {
  sale.channel = classifySource(sale);
  sale.gender = classifyGender(sale.client);
  const parts = sale.date.split('/');
  sale.dateObj = new Date(parseInt(parts[2]), parseInt(parts[1])-1, parseInt(parts[0]));
  sale.dateISO = sale.dateObj.toISOString().split('T')[0];
});

// Sort by date
checkoutSales.sort((a, b) => a.dateObj - b.dateObj);

// Calculate totals
const totalFBSpent = facebookAds.reduce((s, a) => s + a.spent, 0);
const totalImpressions = facebookAds.reduce((s, a) => s + a.impressions, 0);
const totalReach = facebookAds.reduce((s, a) => s + a.reach, 0);