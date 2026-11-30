/* =====================================================
   AQUÍ ÉS ON POSES EL CONTINGUT DE CADA DIA
   Cada dia té tres coses:
     titol : el títol que surt a dalt de tot
     foto  : el camí de la foto (carpeta "fotos")
     text  : el missatge
   Si un dia no té foto, esborra la línia "foto" o deixa-la buida.
   Si la foto és .png o .jpeg en comptes de .jpg, canvia-ho aquí.
   ===================================================== */

const TITOL_PAGINA = "24 dies fins al Nadal, amb tu";
const SUBTITOL_PAGINA = "Cada dia s’obre una finestra nova.";
const PEU_PAGINA = "Fet amb molt d’amor per a tu ♥";

const DIES = {
  1: {
    titol: "Comença el compte enrere",
    foto: "fotos/1.jpg",
    text: "Bon dia, AMORETTT! Avui comença el compte enrere. Cada dia obriràs una finestra i veuras alguna cosa especial fins arribar a Nadal."
  },
  2: {
    titol: "El dia que ens vam conèixer",
    foto: "fotos/2.jpg",
    text: "Cada dia estem més a prop de fer dos anys junts. Avui et vull recordar el dia que ens vam conèixer. Un d'aquells dies que mai podria oblidar: vam baixar del tren i el primer que vam fer en veure'ns va ser una abraçada amb molts nervis, i les converses tan llargues que només tenien a veure amb el Barça."
  },
  3: {
    titol: "Una cosa que m’encanta de tu",
    foto: "fotos/3.jpg",
    text: "Avui et vull dir una cosa que m’encanta de tu: la teva manera de fer-me somriure, les ganes de viure junts que tens, la teva manera d’estimar-me i moltíssimes coses més que no acabaria mai de dir."
  },
  4: {
    titol: "El nostre primer viatge Polònia",
    foto: "fotos/4.jpg",
    text: "Va ser el millor viatge que he fet mai, era el meu primer viatge amb avió i, a més, viure-ho amb tu... Vam veure i viure moltes coses especials: l'habitació d'hotel junts, les excursions, els camps, les mines i els pobles."
  },
  5: {
    titol: "Anem a Carcassonne!",
    foto: "fotos/5.jpg",
    text: "Avui anem a Carcassonne, un dia especial amb tu... Perquè cada moment al teu costat és un regal."
  },
  6: {
    titol: "Ningú em fa riure com tu",
    foto: "fotos/6.jpg",
    text: "Encara em ric quan penso en els moments que hem rigut junts, que ens feia mal la panxa de tant riure fins que arribis a tenir singlot. Gràcies per fer-me riure tant."
  },
  7: {
    titol: "Dia de pont",
    foto: "fotos/7.jpg",
    text: "Avui és dia de pont, i una de les coses que més m’agraden de nosaltres és que, sempre que tenim un dia de festa o una estoneta lliure, el primer que penses és a voler passar-lo junts, com dos pingüinets."
  },
  8: {
    titol: "Avui fa un any",
    foto: "fotos/8.jpg",
    text: "Avui fa un any que vam pujar fins al castell de Torroella de Montgrí qui ho diria. Encara recordo aquella pujada, les vistes des de dalt de tot i la sensació d'estar allà amb tu, gaudint del moment."
  },
  9: {
    titol: "Gràcies",
    foto: "fotos/9.jpg",
    text: "Gràcies per la tranquil·litat que em dones, i per tot el que m'ajudes i m'apoyes cada dia. Quan estic enfadat o cansat, saber que hi ets i que puc comptar amb tu m'ho fa tot molt més fàcil."
  },
  10: {
    titol: "El que he après amb tu",
    foto: "fotos/10.jpg",
    text: "Amb tu he après a gaudir molt més de les petites coses del dia a dia i a valorar cada moment junts. Soc millor persona des que et conec."
  },
  11: {
    titol: "El meu moment preferit del dia",
    foto: "fotos/11.jpg",
    text: "El meu moment preferit del dia és quan parlem abans d’anar a dormir, amb els llums apagats, i no puc parar de parlar. Des que estem junts, sento que soc millor persona."
  },
  12: {
    titol: "Una promesa petita",
    foto: "fotos/12.jpg",
    text: "Et prometo que et cuinaré molt i molt, com una pingüineta molt petita, i que mai ens perdrem. Ja ho saps perfectament."
  },
  13: {
    titol: "Com ets",
    foto: "fotos/13.jpg",
    text: "M’encanta com fas que cada dia sigui feliç i la manera tan natural que tens de fer-me sentir bé fins i tot quan estic cansat. No canviïs mai, perquè tal com ets ja ho tens tot per fer-me feliç cada dia."
  },
  14: {
    titol: "Les fires",
    foto: "fotos/14.jpg",
    text: "També recordar quan l'any passat vam anar a la Fira d'Espinelves i va estar molt bee. Passejar entre parades, veure tants abets i disfrutar tots dos junts va fer que fos un dia inoblidable."
  },
  15: {
    titol: "El millor record d’aquest any",
    foto: "fotos/15.jpg",
    text: "Si he de triar un record d’aquest any, em quedo amb totssssss! No em puc quedar amb un de sol perquè cada record té la seva cosa especial. I en vull viure moltíssims més amb tu."
  },
  16: {
    titol: "Quan estic content",
    foto: "fotos/16.jpg",
    text: "Quan estic content, l’única persona a qui vull dir-ho és a tu amorrrr."
  },
  17: {
    titol: "L’any que ve",
    foto: "fotos/17.jpg",
    text: "L’any que ve vull que continuem fent mil plans junts i que no deixem mai de passar-nos-ho bé i de gaudir de cada moment que passem l’un al costat de l’altre."
  },
  18: {
    titol: "Ganes del nostre futur",
    foto: "fotos/18.jpg",
    text: "De vegades em paro a pensar en tot el que encara ens queda per viure i en totes les coses que ens queden per fer, i em fa moltíssima il·lusió. Ja tinc ganes que arribin aquells dies en què ens mudem a la nostre casa i puguem viure-hi junts amb els nostres pingüinetssss petits i bonics."
  },
  19: {
    titol: "La mirada",
    foto: "fotos/19.jpg",
    text: "Hi ha dies que no ens calen gaires paraules per entendre’ns. Només amb un gest, una mirada o un somriure ja en hi ha prou per saber el que volem dir"
  },
  20: {
    titol: "Sempre m’ajudes",
    foto: "fotos/20.jpg",
    text: "Gràcies per estar sempre al meu costat, sobretot quan més ho necessito. Ara més que mai, amb la UNI, que ns què passarà, m’ajuda moltíssim tenir algú com tu, que m’acompanya, m’anima i em dona suport en tot moment."
  },
  21: {
    titol: "Les petites coses",
    foto: "fotos/21.jpg",
    text: "El que més m’agrada de nosaltres són les petites coses que fem junts, qualsevol moment senzill en què només estem bé l'un al costat de l'altre.."
  },
  22: {
    titol: "Ja gairebé és Nadal",
    foto: "fotos/22.jpg",
    text: "Ja queda poc! El que més m’agrada d’aquestes festes és poder-les viure amb tu amb la meva nena preciosaa."
  },
  23: {
    titol: "Demà és Nadal",
    foto: "fotos/23.jpg",
    text: "Demà és Nadal i només et vull dir que el millor regal que tinc i tindre cada any ets tu."
  },
  24: {
    titol: "Nit de Nadal",
    foto: "fotos/24.jpg",
    text: "Fa gairebé dos anys que ens vam conèixer i cada dia t’estimo més i més i més. T’estimo perquè ets especial, única i preciosa, perquè tens un cor gegant i perquè, tal com ets, fas que al teu costat sigui millor persona. No canviïs mai, amor meu. Bon Nadal, amorrrrr!!!!"
  }
};