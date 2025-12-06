/* 
   Mit csinál ez a fájl?

   1) Automatikusan beírja az aktuális évet a láblécbe.
   2) Mobilon működteti a hamburger menüt.
   3) A Segéd oldalon (guide.html) a „Mutasd” linkekre kattintva
      lépésről-lépésre útmutatót jelenít meg.
   4) A Diák/Fiatal (youth.html) és Felnőtt (adult.html) oldalon
      hasonló lépés-listát mutat, PLUSZ hivatalos linket.
   5) A Kapcsolat oldalon (contact.html) ellenőrzi az űrlapot,
      és piros hibákat ír ki, ha valami hiányzik.
   6) A Kezdőlapra (index.html) egy mini kvíz játékot tesz.
   */

document.addEventListener('DOMContentLoaded', function () {


  const evSpan = document.getElementById('ev');

  if (evSpan) {
    const most = new Date();                  
    const aktualisEv = most.getFullYear();   
    evSpan.textContent = aktualisEv;         
  }



  const menuGomb = document.querySelector('.menu-gomb');   
  const navigacio = document.getElementById('navigacio');  

  if (menuGomb && navigacio) {
    menuGomb.addEventListener('click', function () {
      navigacio.classList.toggle('navigacio--nyitva');
    });
  }

  const utvonal = window.location.pathname;   


  if (utvonal.includes('guide.html')) {

    const lepesekDoboz  = document.getElementById('lepesek-doboz');
    const lepesekCim    = document.getElementById('lepesek-cim');
    const lepesekLeiras = document.getElementById('lepesek-leiras');
    const lepesekLista  = document.getElementById('lepesek-lista');

    if (lepesekDoboz && lepesekCim && lepesekLeiras && lepesekLista) {

      // Ügytípusok és lépések – SEGÉD oldal
      const ugyLepesek = {
        "Személyes iratok": {
          leiras: "Személyi, lakcím, TAJ, adókártya - az alap iratok, amik nélkül nem nagyon lehet ügyet intézni.",
          lepesek: [
            "Készítsd össze a szükséges okmányokat (születési anyakönyvi kivonat, régi személyi, lakcímkártya stb.).",
            "Nézd meg a kormányablak nyitvatartását és foglalj időpontot, ha lehet.",
            "Vidd magaddal a meglévő dokumentumokat és a lakcímet igazoló papírt (pl. bérleti szerződés).",
            "A helyszínen töltsd ki a szükséges nyomtatványokat az ügyintézővel.",
            "Őrizd meg az átvételi elismervényt, és figyeld a postát az új kártyák érkezésekor."
          ]
        },

        "Oktatás és diákügyek": {
          leiras: "Diákigazolvány, NEK, felsőoktatási adminisztráció - az iskolához kapcsolódó ügyek.",
          lepesek: [
            "Kérj NEK-lapot a kormányablakban (fotóval, aláírással).",
            "Az iskola/egyetem felületén add meg a NEK-azonosítót.",
            "Ellenőrizd, hogy az intézmény visszaigazolta-e az igénylést.",
            "Várd meg, amíg elkészül a diákigazolvány, addig használd az ideiglenes igazolást.",
            "Figyeld az iskola e-mailjeit, ha valamilyen adat hiányzik."
          ]
        },

        "Munkaügyek": {
          leiras: "Első munka, adózás, biztosítás - mire figyelj, mielőtt aláírod a szerződést.",
          lepesek: [
            "Ellenőrizd, hogy rendelkezel-e adóazonosító jellel és TAJ számmal.",
            "Olvasd el figyelmesen a munkaszerződést (munkakör, bér, munkaidő).",
            "Győződj meg róla, hogy a munkáltató bejelent a NAV felé.",
            "Kérdezz rá a próbaidő, túlóra és szabadság feltételeire.",
            "Tartsd meg a szerződés egy példányát és a bérpapírokat."
          ]
        },

        "Lakhatás": {
          leiras: "Albérlet, lakcímbejelentés, közüzemi átírás - a költözés adminisztratív része.",
          lepesek: [
            "Köss írásos bérleti szerződést a tulajdonossal.",
            "Kérdezz rá, ki intézi a közüzemi órák átírását.",
            "Jelentsd be az új lakcímet a kormányablaknál (lakcímkártya).",
            "Ellenőrizd a közüzemi számlák nevét és fogyasztási állását.",
            "Őrizd meg a bérleti szerződés és számlák másolatát."
          ]
        },

        "Autóügyek": {
          leiras: "Használt autó vásárlás, átírás, biztosítás - hogy ne érjen meglepetés.",
          lepesek: [
            "Köss adásvételi szerződést hivatalos mintán, négy példányban.",
            "Végeztess eredetiségvizsgálatot a vásárlás után.",
            "Köss kötelező gépjármű-felelősségbiztosítást.",
            "Menj el a kormányablakba/okmányirodába az átírás miatt.",
            "Figyelj az átírási határidőre (általában 15 nap)."
          ]
        }
      };

      const kartyaLinkek = document.querySelectorAll('.kartya-flex .kartya-link');

      kartyaLinkek.forEach(function (link) {
        link.addEventListener('click', function (esemeny) {
          esemeny.preventDefault();

          const kartyaElem = link.closest('.kartya');
          if (!kartyaElem) return;

          const cimElem = kartyaElem.querySelector('h2');
          if (!cimElem) return;

          const cimSzoveg = cimElem.textContent.trim();
          const adat = ugyLepesek[cimSzoveg];

          if (!adat) {
            lepesekCim.textContent = cimSzoveg;
            lepesekLeiras.textContent = "Ehhez az ügytípushoz még nem készült részletes útmutató.";
            lepesekLista.innerHTML = "";
            return;
          }

          lepesekCim.textContent = cimSzoveg;
          lepesekLeiras.textContent = adat.leiras;
          lepesekLista.innerHTML = "";

          adat.lepesek.forEach(function (lepes) {
            const li = document.createElement('li');
            li.textContent = lepes;       
            lepesekLista.appendChild(li);
          });

          lepesekDoboz.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }
  }

 

  const keresoInput = document.getElementById('ugykereso');

  if (keresoInput) {
    const kartyaElemek = document.querySelectorAll('.kartya-flex .kartya');

    keresoInput.addEventListener('input', function () {
      const keresett = keresoInput.value.toLowerCase().trim();

      kartyaElemek.forEach(function (kartya) {
        const szoveg = kartya.textContent.toLowerCase();

        if (!keresett || szoveg.includes(keresett)) {
          kartya.style.display = '';
        } else {
          kartya.style.display = 'none';
        }
      });
    });
  }




  if (utvonal.includes('youth.html')) {

    const lepesekDoboz  = document.getElementById('lepesek-doboz');
    const lepesekCim    = document.getElementById('lepesek-cim');
    const lepesekLeiras = document.getElementById('lepesek-leiras');
    const lepesekLista  = document.getElementById('lepesek-lista');

    if (lepesekDoboz && lepesekCim && lepesekLeiras && lepesekLista) {

      const ugyLepesek = {
        "Diákigazolvány & NEK kártya": {
          leiras: "Így intézed a NEK azonosítót és a diákigazolványt.",
          lepesek: [
            "Kérj NEK-lapot a kormányablakban (fotó, aláírás).",
            "Add meg az iskolai / egyetemi rendszerben a NEK azonosítót.",
            "Ellenőrizd, hogy az intézmény jóváhagyta-e az igénylést.",
            "Használd az ideiglenes diákigazolványt, amíg megérkezik a plasztikkártya.",
            "További infó: <a href=\"https://www.diakigazolvany.hu\" target=\"_blank\">diakigazolvany.hu - hivatalos oldal</a>"
          ]
        },

        "Első bankszámla": {
          leiras: "Lépések az első diákszámla megnyitásához.",
          lepesek: [
            "Válassz bankot, nézd meg a diákszámla feltételeit (díjak, kedvezmények).",
            "Készítsd elő a személyidet, lakcímkártyád, adókártyád.",
            "Foglalj időpontot online vagy menj be a bankfiókba.",
            "Írd alá a szerződést, vedd át a bankkártyát, aktiváld a netbankot.",
            "Példa oldal: <a href=\"https://www.otpbank.hu\" target=\"_blank\">OTP Bank - számlanyitás</a>"
          ]
        },

        "Első munka / diákmeló": {
          leiras: "Mire figyelj az első munka vagy diákmeló előtt.",
          lepesek: [
            "Legyen adóazonosító jeled és TAJ-számod.",
            "Ha diákszövetkezeten keresztül dolgozol, regisztrálj a választott szövetkezetnél.",
            "Olvasd el a szerződést: bér, munkaidő, próbaidő, szabadság.",
            "Győződj meg róla, hogy be vagy jelentve.",
            "Hasznos infó: <a href=\"https://eszja.nav.gov.hu\" target=\"_blank\">NAV - SZJA és munkavállalás</a>"
          ]
        },

        "Egyéb diákügyek": {
          leiras: "Ösztöndíj, kollégium, albérlet - sok különböző ügy ide tartozhat.",
          lepesek: [
            "Írd össze, pontosan miben kérsz segítséget (ösztöndíj, kollégium, albérlet stb.).",
            "Nézd meg az iskola/egyetem honlapján a szabályzatokat és határidőket.",
            "Ha elakadtál, kérdezd a tanulmányi osztályt vagy a HÖK-öt.",
            "Ha így sem megy, írj nekünk a Kapcsolat oldalon.",
            "Kapcsolatfelvétel: <a href=\"contact.html\">Kapcsolat űrlap</a>"
          ]
        }
      };

      const kartyaLinkek = document.querySelectorAll('.kartya-flex .kartya-link');

      kartyaLinkek.forEach(function (link) {
        link.addEventListener('click', function (esemeny) {
          esemeny.preventDefault();

          const kartyaElem = link.closest('.kartya');
          if (!kartyaElem) return;

          const cimElem = kartyaElem.querySelector('h2');
          if (!cimElem) return;

          const cimSzoveg = cimElem.textContent.trim();
          const adat = ugyLepesek[cimSzoveg];

          if (!adat) {
            lepesekCim.textContent = cimSzoveg;
            lepesekLeiras.textContent = "Ehhez az ügytípushoz még nem készült részletes útmutató.";
            lepesekLista.innerHTML = "";
            return;
          }

          lepesekCim.textContent = cimSzoveg;
          lepesekLeiras.textContent = adat.leiras;
          lepesekLista.innerHTML = "";

          adat.lepesek.forEach(function (lepes) {
            const li = document.createElement('li');
            li.innerHTML = lepes;       
            lepesekLista.appendChild(li);
          });

          lepesekDoboz.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }
  }




  if (utvonal.includes('adult.html')) {

    const lepesekDoboz  = document.getElementById('lepesek-doboz');
    const lepesekCim    = document.getElementById('lepesek-cim');
    const lepesekLeiras = document.getElementById('lepesek-leiras');
    const lepesekLista  = document.getElementById('lepesek-lista');

    if (lepesekDoboz && lepesekCim && lepesekLeiras && lepesekLista) {

      const ugyLepesek = {
        "Lakcímkártya, lakcím-bejelentés": {
          leiras: "Költözés után így intézed a lakcím-bejelentést.",
          lepesek: [
            "Köss írásos bérleti szerződést vagy legyen tulajdoni lapod.",
            "Töltsd ki a lakcím-bejelentő lapot (a kormányablakban is segítenek).",
            "Menj be a kormányablakba a szükséges okmányokkal.",
            "Vedd át az új lakcímkártyát, vagy várd meg, amíg postázzák.",
            "Részletek: <a href=\"https://kormanyablak.hu\" target=\"_blank\">kormanyablak.hu - lakcímváltozás</a>"
          ]
        },

        "TB, TAJ, egészségbiztosítás": {
          leiras: "TAJ-kártya, biztosítási jogviszony, egészségügyi ellátás.",
          lepesek: [
            "Ellenőrizd az Ügyfélkapun, rendezett-e a biztosítási jogviszonyod.",
            "Ha külföldről jöttél haza, jelezd a változást a megfelelő hatóságnál.",
            "Ha elveszett a TAJ-kártyád, kérj újat a kormányablaknál.",
            "Rendezéshez kérhetsz segítséget az egészségbiztosítótól (NEAK).",
            "Infó: <a href=\"https://www.neak.gov.hu\" target=\"_blank\">NEAK - társadalombiztosítás</a>"
          ]
        },

        "Autóvásárlás és átírás": {
          leiras: "Használt autó vásárlásakor és átírásakor fontos lépések.",
          lepesek: [
            "Köss adásvételi szerződést hivatalos mintán, négy példányban.",
            "Végeztess eredetiségvizsgálatot a vásárlás után.",
            "Köss kötelező gépjármű-felelősségbiztosítást.",
            "Menj el a kormányablakba/okmányirodába az átírás miatt.",
            "Részletek: <a href=\"https://kormanyablak.hu\" target=\"_blank\">kormanyablak.hu - gépjármű átírás</a>"
          ]
        },

        "Munka, adózás, NAV-ügyek": {
          leiras: "Munkaszerződés, adóbevallás, online ügyintézés az Ügyfélkapun keresztül.",
          lepesek: [
            "Ellenőrizd, hogy a munkáltató bejelentett-e (járulékfizetés).",
            "A személyi jövedelemadó tervezetet nézd át az eSZJA felületen.",
            "Ha vállalkozó vagy, figyeld a bevallási és befizetési határidőket.",
            "Használhatod az Ügyfélkaput és a NAV online felületeit.",
            "Infó: <a href=\"https://nav.gov.hu\" target=\"_blank\">nav.gov.hu - hivatalos oldal</a>"
          ]
        }
      };

      const kartyaLinkek = document.querySelectorAll('.kartya-flex .kartya-link');

      kartyaLinkek.forEach(function (link) {
        link.addEventListener('click', function (esemeny) {
          esemeny.preventDefault();

          const kartyaElem = link.closest('.kartya');
          if (!kartyaElem) return;

          const cimElem = kartyaElem.querySelector('h2');
          if (!cimElem) return;

          const cimSzoveg = cimElem.textContent.trim();
          const adat = ugyLepesek[cimSzoveg];

          if (!adat) {
            lepesekCim.textContent = cimSzoveg;
            lepesekLeiras.textContent = "Ehhez az ügytípushoz még nem készült részletes útmutató.";
            lepesekLista.innerHTML = "";
            return;
          }

          lepesekCim.textContent = cimSzoveg;
          lepesekLeiras.textContent = adat.leiras;
          lepesekLista.innerHTML = "";

          adat.lepesek.forEach(function (lepes) {
            const li = document.createElement('li');
            li.innerHTML = lepes;      
            lepesekLista.appendChild(li);
          });

          lepesekDoboz.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }
  }




  const urlap = document.getElementById('kapcsolat-urlap');
  const hibakDoboz = document.getElementById('urlap-hibak');

  if (urlap && hibakDoboz) {

    urlap.addEventListener('submit', function (esemeny) {
      esemeny.preventDefault(); // ne küldje el az űrlapot azonnal

      hibakDoboz.innerHTML = "";   // előző hibák törlése

      // Mezők lekérése
      const nevInput       = document.getElementById('nev');
      const emailInput     = document.getElementById('email');
      const telefonInput   = document.getElementById('telefon');
      const uzenetInput    = document.getElementById('uzenet');
      const ugytipusSelect = document.getElementById('ugytipus');
      const celcsoportRadio = document.querySelector('input[name="celcsoport"]:checked');

      const hibak = [];

      // 1) Név
      const nevErtek = nevInput.value.trim();
      if (!nevErtek) {
        hibak.push("Kérlek add meg a neved.");
      } else if (nevErtek.length < 3) {
        hibak.push("A név legalább 3 karakter hosszú legyen.");
      }

      // 2) E-mail
      const emailErtek = emailInput.value.trim();
      if (!emailErtek) {
        hibak.push("Kérlek add meg az e-mail címed.");
      } else if (!emailErtek.includes("@") || !emailErtek.includes(".")) {
        hibak.push("Az e-mail cím formátuma nem tűnik valósnak.");
      }

      // 3) Telefon – magyar formátum ellenőrzése
      const telefonErtek = telefonInput.value.trim();

      // szóköz, kötőjel eltávolítás
      const tisztitott = telefonErtek.replace(/[\s\-]/g, "");

      if (!telefonErtek) {
        hibak.push("Kérlek add meg a telefonszámod.");
      } else if (/[a-zA-Z]/.test(telefonErtek)) {
        hibak.push("A telefonszám nem tartalmazhat betűt.");
      }
      // +36-tal kezdődik
      else if (/^\+36\d{8,9}$/.test(tisztitott)) {
      }
      // 06-tal kezdődik
      else if (/^06\d{8,9}$/.test(tisztitott)) {
      }
      // sima mobil: 20 / 30 / 31 / 70 + 7 számjegy
      else if (/^(20|30|31|70)\d{7}$/.test(tisztitott)) {
      } else {
        hibak.push("Kérlek adj meg érvényes magyar telefonszámot (pl. +36 30 123 4567).");
      }

      // 4) Célcsoport
      if (!celcsoportRadio) {
        hibak.push("Kérlek válaszd ki, hogy diák vagy felnőtt számára intézed az ügyet.");
      }

      // 5) Ügytípus
      if (!ugytipusSelect.value) {
        hibak.push("Kérlek válaszd ki, milyen típusú ügyben kérsz segítséget.");
      }

      // 6) Üzenet
      const uzenetErtek = uzenetInput.value.trim();
      if (!uzenetErtek) {
        hibak.push("Kérlek írd le röviden, miben kérsz segítséget.");
      } else if (uzenetErtek.length < 10) {
        hibak.push("Az üzenet legalább 10 karakter hosszú legyen, hogy érthető legyen a problémád.");
      }

      // Ha van hiba → lista
      if (hibak.length > 0) {
        const lista = document.createElement('ul');

        hibak.forEach(function (uzenet) {
          const li = document.createElement('li');
          li.textContent = "• " + uzenet;
          lista.appendChild(li);
        });

        hibakDoboz.appendChild(lista);
        return;
      }

      const siker = document.createElement('p');
      siker.textContent = "Köszönjük! Az üzeneted rögzítettük - ez egy minta űrlap, ténylegesen nem kerül elküldésre.";
      siker.style.color = "#166534";

      hibakDoboz.appendChild(siker);
      urlap.reset();
    });
  }





  const kvizKartya        = document.getElementById('ugy-kviz');
  const kvizKerdesSzoveg  = document.getElementById('kviz-kerdes-szoveg');
  const kvizValaszokDoboz = document.getElementById('kviz-valaszok');
  const kvizEredmeny      = document.getElementById('kviz-eredmeny');
  const kvizGomb          = document.getElementById('kviz-gomb');

  if (kvizKartya && kvizKerdesSzoveg && kvizValaszokDoboz && kvizEredmeny && kvizGomb) {

    const kerdesek = [
      {
        kerdes: "Első bankszámlát akar nyitni egy 17 éves diák. Hol érdemes kezdenie?",
        valaszok: [
          { szoveg: "Megkér egy ismerőst, hogy a saját számláját használhassa.", helyes: false },
          { szoveg: "Utánaolvas egy diákszámlának és bemegy egy bankfiókba.",      helyes: true  },
          { szoveg: "Vesz egy prepaid telefont és arra kéri a fizetését.",        helyes: false }
        ]
      },
      {
        kerdes: "Lakcímváltozáskor mit NEM szabad kihagyni?",
        valaszok: [
          { szoveg: "A lakcím bejelentését a kormányablaknál.",                   helyes: true  },
          { szoveg: "A Netflix előfizetés átírását új címre.",                    helyes: false },
          { szoveg: "A telefonod háttérképének cseréjét az új lakás fotójára.",   helyes: false }
        ]
      },
      {
        kerdes: "Melyik lépés tartozik az autóvásárlás és átírás folyamatába?",
        valaszok: [
          { szoveg: "Eredetiségvizsgálat elvégeztetése.",                         helyes: true  },
          { szoveg: "A rendszám lefestése otthon, festékszóróval.",              helyes: false },
          { szoveg: "Az autó nevének bejegyzése a személyid hátoldalára.",        helyes: false }
        ]
      },
      {
        kerdes: "Mikor kell bejelentened a lakcímváltozást a költözés után?",
        valaszok: [
          { szoveg: "Minél hamarabb, de legkésőbb 1 munkanapon belül.", helyes: false },
          { szoveg: "30 napon belül.",                              helyes: true  },
          { szoveg: "Csak ha a szomszéd szól, hogy zavarja a csengőhang.", helyes: false }
        ]
      },
      {
        kerdes: "Mit kell tenned, ha elveszett a személyi igazolványod?",
        valaszok: [
          { szoveg: "Bejelenteni a kormányablakban és újat igényelni.", helyes: true },
          { szoveg: "Megvárni, hátha hazajön magától.",                  helyes: false },
          { szoveg: "Semmit, majd az állam megoldja.",                  helyes: false }
        ]
      },
      {
        kerdes: "Melyik adat NEM szerepel a lakcímkártyán?",
        valaszok: [
          { szoveg: "A lakcímed.",                         helyes: false },
          { szoveg: "A személyi igazolványod száma.",      helyes: false },
          { szoveg: "A vércsoportod.",                     helyes: true  }
        ]
      },
      {
        kerdes: "Mi az Ügyfélkapu legfontosabb funkciója?",
        valaszok: [
          { szoveg: "Online ügyintézés állami szolgáltatásokhoz.",     helyes: true  },
          { szoveg: "Chatelés más állampolgárokkal.",                   helyes: false },
          { szoveg: "Automatikus adóelkerülés bekapcsolása.",           helyes: false }
        ]
      },
      {
        kerdes: "Melyik szám tartozik a TAJ-számhoz?",
        valaszok: [
          { szoveg: "11 számjegy, három részben.",            helyes: true  },
          { szoveg: "4 számjegy + két betű.",                 helyes: false },
          { szoveg: "Csak a születési év + hónap.",           helyes: false }
        ]
      },
      {
        kerdes: "Melyik irat szükséges AUTÓ átírásakor?",
        valaszok: [
          { szoveg: "Adásvételi szerződés.",            helyes: true  },
          { szoveg: "Születési anyakönyvi kivonat.",    helyes: false },
          { szoveg: "Középiskolai bizonyítvány.",        helyes: false }
        ]
      },
      {
        kerdes: "Melyik ügyet intézheted el otthonról, Ügyfélkapun keresztül?",
        valaszok: [
          { szoveg: "SZJA-bevallás beadása.",               helyes: true  },
          { szoveg: "Új útlevél azonnali kiállítása.",       helyes: false },
          { szoveg: "Autó műszaki vizsgáztatása.",           helyes: false }
        ]
      }
    ];



    let aktualisIndex = 0;
    let pontszam = 0;

    function mutatKerdes() {
      const k = kerdesek[aktualisIndex];

      kvizKerdesSzoveg.textContent = k.kerdes;
      kvizValaszokDoboz.innerHTML = "";
      kvizEredmeny.textContent = "";

      k.valaszok.forEach(function (valasz, i) {
        const gomb = document.createElement('button');
        gomb.className = 'gomb gomb-masodlagos';
        gomb.textContent = valasz.szoveg;
        gomb.addEventListener('click', function () {
          kezeliValaszt(valasz.helyes);
        });
        kvizValaszokDoboz.appendChild(gomb);
      });
    }

    function kezeliValaszt(helyes) {
      if (helyes) {
        pontszam++;
      }
      aktualisIndex++;

      if (aktualisIndex < kerdesek.length) {
        mutatKerdes();
      } else {
        mutatEredmeny();
      }
    }

  function mutatEredmeny() {
    kvizKerdesSzoveg.textContent = "Kész is vagyunk.";

    kvizValaszokDoboz.innerHTML = "";
    kvizEredmeny.style.color = "#111827";

    let uzenet = `Eredményed: ${pontszam} / ${kerdesek.length}. `;

    if (pontszam === kerdesek.length) {
      uzenet += "Kiválóan teljesítettél: minden válaszod helyes. Jól átlátod az alapvető ügyintézési helyzeteket.";
    } else if (pontszam >= 7) {
      uzenet += "Nagyon jó eredmény. A legtöbb alapvető ügyintézési lépést magabiztosan ismered.";
    } else if (pontszam >= 4) {
      uzenet += "Közepes eredmény. Az alapok egy része rendben van, de érdemes átnézned a Segéd oldalt, hogy még átláthatóbb legyen a rendszer.";
    } else if (pontszam >= 1) {
      uzenet += "Néhány részletet már ismersz, de több területen bizonytalan a kép. A Segéd oldal lépésről lépésre végigvezet a legfontosabb ügyeken.";
    } else {
      uzenet += "Úgy tűnik, jelenleg még kevés információd van ezekről a helyzetekről. A Segéd oldal segít abban, hogy átlátható, biztonságos legyen számodra az ügyintézés.";
    }

    kvizEredmeny.textContent = uzenet;
  }

    function ujrainditKvizt() {
      aktualisIndex = 0;
      pontszam = 0;
      mutatKerdes();
    }

    kvizGomb.addEventListener('click', function () {
      ujrainditKvizt();
    });

    ujrainditKvizt();
  }

});