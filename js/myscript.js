/* Il programma dovrà chiedere all'utente il numero di chilometri che vuole percorrere e l'età del passeggero.

Sulla base di queste informazioni dovrà calcolare il prezzo totale del viaggio, secondo queste regole:

il prezzo del biglietto è definito in base ai km (0.21 € al km)
va applicato uno sconto del 20% per i minorenni
va applicato uno sconto del 40% per gli over 65.
L'output del prezzo finale va messo fuori in forma umana (con massimo due decimali, per indicare centesimi sul prezzo).
 Questo richiederà un minimo di ricerca.

TIP:
per controllare che la vostra logica sui prezzi funzioni correttamente, provate a verificare quanto segue:

100km, 10 anni => prezzo corretto:  €16.80
100km, 70 anni => prezzo corretto: €12.60 */

let kmDaPercorrere = parseFloat(prompt("Inserisci il numero di chilometri che vuoi percorrere:"));
let etaPasseggero = parseInt(prompt("Inserisci la tua età:"));
const prezzoPerKm = 0.21;

let prezzoBiglietto = kmDaPercorrere * prezzoPerKm; 
let sconto = 0;

if (etaPasseggero < 18) {
    sconto = 0.20;
} else if (etaPasseggero > 65) {
    sconto = 0.40;
}

let prezzoFinale = prezzoBiglietto - (prezzoBiglietto * sconto);
prezzoFinale = prezzoFinale.toFixed(2);
console.log("Il prezzo finale del biglietto è: € " + prezzoFinale);

