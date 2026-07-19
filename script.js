// Costante SPREAD
const SPREAD = 0.0347;

// PUN di fallback (€/MWh) → li convertiamo in €/kWh quando servono
const PUN_FALLBACK = {
  "2026-01": 132.66,
  "2026-02": 111.78,
  "2026-03": 113.13,
  "2026-04": 143.40,
  "2026-05": 119.35,
  "2026-06": 118.50
};

// Mesi disponibili (come nel Python)
const MESI = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06"];

// Popola le combo dei mesi (se vuoi farlo da JS)
function initMesi() {
  const m1 = document.getElementById("mese1");
  const m2 = document.getElementById("mese2");
  MESI.forEach(m => {
    const o1 = document.createElement("option");
    o1.value = m;
    o1.textContent = m;
    m1.appendChild(o1);

    const o2 = document.createElement("option");
    o2.value = m;
    o2.textContent = m;
    m2.appendChild(o2);
  });
}

// Funzione principale di calcolo (equivalente a calcola() in Python)
function calcola() {
  const output = document.getElementById("output");   // tipo <textarea> o <pre>
  if (output) {
    output.value = "";
  }

  // Legge i mesi selezionati
  const m1 = document.getElementById("mese1").value;
  const m2 = document.getElementById("mese2").value;

  if (!m1 || !m2) {
    alert("Seleziona entrambi i mesi.");
    return;
  }

  // PUN in €/MWh → conversione in €/kWh (diviso 1000)
  const pun1_mwh = PUN_FALLBACK[m1];
  const pun2_mwh = PUN_FALLBACK[m2];

  const pun1 = pun1_mwh / 1000.0;
  const pun2 = pun2_mwh / 1000.0;

  // Media PUN
  const media = (pun1 + pun2) / 2.0;

  // Prezzo NWG finale €/kWh
  const prezzo_nwg_kwh = media + SPREAD;

  // Consumo fatturato kWh
  const consumo = parseFloat(document.getElementById("consumo").value || "0");

  // Segnalazioni dirette (ogni diretta = 10 € di sconto)
  const dirette = parseInt(document.getElementById("dirette").value || "0", 10);
  const sconto = dirette * 10.0;

  // Totale bolletta NWG
  const totale_nwg = (prezzo_nwg_kwh * consumo) - sconto;

  // Aggiorna campo bolletta NWG
  const bolField = document.getElementById("bolletta_nwg");
  if (bolField) {
    bolField.value = totale_nwg.toFixed(2);
  }

  // Output dettagliato (come out2 nel Python)
  if (output) {
    let txt = "";
    txt += `PUN mese 1 (${m1}): ${pun1.toFixed(5)} €/kWh\n`;
    txt += `PUN mese 2 (${m2}): ${pun2.toFixed(5)} €/kWh\n`;
    txt += `Media PUN: ${media.toFixed(5)} €/kWh\n`;
    txt += `Spread NWG: ${SPREAD} €/kWh\n`;
    txt += `Prezzo NWG finale: ${prezzo_nwg_kwh.toFixed(5)} €/kWh\n`;
    txt += `\nConsumo fatturato: ${consumo} kWh\n`;
    txt += `Sconto segnalazioni dirette: -${sconto.toFixed(2)} €\n`;
    txt += `\nBolletta NWG: ${totale_nwg.toFixed(2)} €\n`;
    output.value = txt;
  }
}

// Inizializza le combo mesi quando la pagina è pronta
document.addEventListener("DOMContentLoaded", initMesi);
