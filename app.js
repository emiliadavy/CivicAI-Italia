const $ = (id) => document.getElementById(id);
let it = false,
  page = 0,
  doc = "",
  demo = false,
  report = false,
  gates = [],
  notes = [],
  custom = "",
  values = [12000, 8, 35, 60, 6000, 8000],
  busy = false;
const t = (a, b) => (it ? b : a);
const escapeHTML = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const sample = () =>
  t(
    `Contracting authority: Valleverde Civic Office (fictional, Lombardy)
Subject: AI assistant for drafting replies from approved municipal guidance
Submission deadline: 30 September 2028, 12:00 CEST
Duration: 12 months
Estimated value: EUR 80,000
Mandatory: API integration with the document archive and source citations.
Security: role-based access and audit logs.
GDPR: processing and storage in the EU only.
Eligibility: two comparable references.
Penalty for service interruptions.`,
    `Stazione appaltante: Ufficio civico di Valleverde (fittizio, Lombardia)
Oggetto: assistente IA per redigere risposte basate su linee guida comunali approvate
Termine di presentazione: 30 settembre 2028, ore 12:00 CEST
Durata: 12 mesi
Valore stimato: 80.000 EUR
Obbligatorio: integrazione API con l’archivio documentale e citazioni delle fonti.
Sicurezza: accesso per ruolo e registri di controllo.
GDPR: trattamento e conservazione solo nell’UE.
Requisiti di partecipazione: due referenze analoghe.
Penale per interruzioni del servizio.`,
  );
function skyline() {
  let paths = "";
  for (let j = -5; j <= 5; j++) {
    const x = 218 + j * 23,
      y = 77 + Math.abs(j) * 11;
    paths += `<path d="M${x - 12} 184V${y}l2 -26 2 26 8 -14 8 14 2 -26 2 26V184M${x - 8} 179v-33q8 -21 16 0v33M${x - 5} 129V${y + 9}l5 -9 5 9V129M${x} 135v44"/>`;
  }
  for (const x of [6, 41, 76, 349, 384, 419]) {
    const y = 135 + (x % 19);
    paths += `<path d="M${x} 184v-${184 - y}h34V184m-34 -${184 - y}l6 -7h22l6 7"/>`;
    for (let i = 5; i < 33; i += 9)
      paths += `<path d="M${x + i} 180v-11h5v11m-5 -16v-8h5v8"/>`;
  }
  return `<svg aria-hidden="true" viewBox="0 0 460 190"><circle cx="305" cy="93" r="77" fill="#edb296"/><g stroke="#975535" stroke-width="1.15" fill="#f9f6ef"><path d="M0 184H460M185 104L209 55 218 6 227 55 250 104"/>${paths}<path d="M104 132h229M104 181h229M33 87h64M50 81h55M359 66h70M386 60h30"/></g></svg>`;
}
const rows = (a) =>
  a
    .map(
      ([h, p], i) =>
        `<div class="row"><span>0${i + 1}</span><div><label>${h}</label><p>${p}</p></div></div>`,
    )
    .join("");
const list = (a) =>
  "<dl>" +
  a
    .map(([h, p]) => "<dt>" + h + "</dt><dd>" + escapeHTML(p) + "</dd>")
    .join("") +
  "</dl>";
const btn = (id, label, c = "") =>
  `<button id="${id}" class="${c}">${label}</button>`;
function render() {
  document.documentElement.lang = it ? "it" : "en";
  let names = it
    ? ["Analisi gare", "Strategia cliente", "Profilo"]
    : ["Tender intelligence", "Account strategy", "About me"];
  document.querySelector("nav").innerHTML = names
    .map((n, i) => btn("n" + i, n))
    .join("");
  function toggle(id, on, fn) {
    $(id).setAttribute("aria-pressed", on);
    $(id).onclick = () => {
      if (busy) return;
      fn();
      render();
      $(id).focus();
    };
  }
  names.forEach((_, i) => toggle("n" + i, page === i, () => (page = i)));
  for (const l of ["en", "it"])
    toggle(l, it === (l === "it"), () => {
      it = l === "it";
      if (demo) doc = sample();
    });
  $("hero").innerHTML =
    skyline() +
    "<em>" +
    t("Italian public sector", "Settore pubblico italiano") +
    " · " +
    (page === 2 ? "Portfolio" : t("Local demo", "Demo locale")) +
    "</em><h1>" +
    (page === 2 ? "Emiliia Davydova" : names[page]) +
    "</h1><p>" +
    [
      t(
        "Review a procurement document and decide whether to pursue the bid.",
        "Esamina i documenti di gara e valuta se partecipare.",
      ),
      t(
        "Turn a customer need into a pilot with measurable outcomes.",
        "Trasforma un’esigenza del cliente in un progetto pilota misurabile.",
      ),
      t(
        "Enterprise sales & international business development",
        "Vendite enterprise e sviluppo commerciale internazionale",
      ),
    ][page] +
    "</p>";
  document.querySelector("footer").textContent =
    "© Emiliia Davydova · " +
    t(
      "Independent portfolio. No affiliation with Anthropic. Local rules only, no live Claude analysis.",
      "Portfolio indipendente. Nessuna affiliazione con Anthropic. Solo regole locali, nessuna analisi in tempo reale con Claude.",
    );
  [tender, account, about][page]();
}
function reset() {
  report = false;
  gates = [];
  notes[0] = undefined;
  demo = false;
}
function tender() {
  $("work").innerHTML =
    `<div class="grid"><article><div class="bar"><h2>${t("Tender document", "Documento di gara")}</h2>${btn("example", t("Try an example", "Prova un esempio"), "link")}</div><label for="doc">${demo ? t("Fictional example", "Esempio fittizio") : t("Source text", "Testo originale")}</label><textarea id="doc" maxlength="400000" placeholder="${t("Paste a notice or specification here…", "Incolla qui un bando o un capitolato…")}"></textarea><small>PDF / TXT · 10 MB · ${t("Text only, up to 100 pages", "Solo testo, fino a 100 pagine")}</small><div class="actions">${btn("run", t("Analyse tender →", "Analizza gara →"), "primary")}${btn("upload", t("↑ Upload file", "↑ Carica file"))}<input type="file" id="file" accept=".txt,.pdf" hidden>${btn("clear", t("Clear", "Cancella"), "link")}</div><div role="status" id="msg"></div></article><article class="tone"><em>${t("Your report", "Il tuo rapporto")}</em>${rows(
      it
        ? [
            ["Dati della gara", "Controlla scadenze, valore e requisiti."],
            [
              "Decisione commerciale",
              "Verifica sei criteri prima di partecipare.",
            ],
            ["Piano d’azione", "Modifica ed esporta le raccomandazioni."],
          ]
        : [
            ["Tender facts", "Check deadlines, value and requirements."],
            ["Bid decision", "Verify six criteria before committing."],
            ["Action plan", "Edit and export recommendations."],
          ],
    )}<small>${t("Files stay in this tab. Refreshing clears your work.", "I file restano in questa scheda. Ricaricando perdi il lavoro.")}</small></article></div><div id="result" tabindex="-1"></div>`;
  $("doc").value = doc;
  $("doc").oninput = (e) => {
    reset();
    doc = e.target.value;
    $("result").replaceChildren();
    $("msg").textContent = "";
    document.querySelector("[for=doc]").textContent = t(
      "Source text",
      "Testo originale",
    );
  };
  $("clear").onclick = () => {
    reset();
    doc = "";
    tender();
    $("doc").focus();
  };
  $("example").onclick = () => {
    reset();
    demo = true;
    doc = sample();
    report = true;
    tender();
    show();
  };
  $("run").onclick = () => {
    if (!doc.trim())
      return ($("msg").textContent = t(
        "Add text first.",
        "Inserisci prima il testo.",
      ));
    report = true;
    analyse();
    show();
  };
  $("upload").onclick = () => $("file").click();
  $("file").onchange = readFile;
  if (report) analyse();
}
function show() {
  $("result").focus();
  $("result").scrollIntoView();
}
async function readFile(e) {
  const f = e.target.files[0];
  if (!f) return;
  busy = true;
  document
    .querySelectorAll("button,textarea,input")
    .forEach((x) => (x.disabled = true));
  $("msg").textContent = t("Reading…", "Lettura…");
  let task;
  try {
    if (f.size > 10000000) throw Error();
    let s = "";
    if (/\.txt$/i.test(f.name)) s = await f.text();
    else if (/\.pdf$/i.test(f.name)) {
      const mod = await import("./lib/pdf.min.mjs");
      mod.GlobalWorkerOptions.workerSrc = new URL(
        "./lib/pdf.worker.min.mjs",
        location.href,
      ).href;
      task = mod.getDocument({
        data: await f.arrayBuffer(),
        isEvalSupported: false,
        useSystemFonts: true,
      });
      const pdf = await task.promise;
      if (pdf.numPages > 100) throw Error();
      for (let i = 1; i <= pdf.numPages; i++) {
        let content = await (await pdf.getPage(i)).getTextContent();
        s +=
          content.items.map((x) => x.str + (x.hasEOL ? "\n" : " ")).join("") +
          "\n";
        if (s.length > 400000) throw Error();
      }
    }
    if (!s.trim() || s.length > 400000 || s.includes("\0")) throw Error();
    reset();
    doc = s;
    tender();
    $("msg").textContent = t(
      "Check extracted text for missing pages or columns.",
      "Verifica eventuali pagine o colonne mancanti.",
    );
  } catch {
    $("msg").textContent = t(
      "Cannot read file. Paste text or use a smaller searchable PDF or UTF-8 TXT (400,000 characters maximum).",
      "File non leggibile. Incolla il testo o usa un PDF ricercabile più piccolo o TXT UTF-8 (massimo 400.000 caratteri).",
    );
  } finally {
    task?.destroy();
    busy = false;
    document
      .querySelectorAll("button,textarea,input")
      .forEach((x) => (x.disabled = false));
    $("file").value = "";
  }
}
function editor(rec) {
  return (
    '<label for="notes">' +
    t(
      "Commercial next steps · editable",
      "Prossime azioni commerciali · modificabili",
    ) +
    '</label><textarea id="notes">' +
    escapeHTML(notes[page] ?? rec) +
    '</textarea><div class="actions">' +
    btn("save", t("Download report ↓", "Scarica rapporto ↓"), "primary") +
    (page
      ? ""
      : btn("transfer", t("Build account plan →", "Crea piano cliente →"))) +
    "</div>"
  );
}
function bind() {
  $("notes").oninput = (e) => (notes[page] = e.target.value);
  $("save").onclick = () => {
    let a = document.createElement("a");
    const controls = document.querySelectorAll(
      "#result button,#result textarea,#result input",
    );
    controls.forEach((x) => (x.hidden = true));
    let body = Array.from(document.querySelectorAll("#result article"))
      .map((x) => x.innerText)
      .join("\n");
    controls.forEach((x) => (x.hidden = false));
    if (page)
      body =
        $("customer").value +
        "\n" +
        discovery
          .map(
            (v, i) =>
              $("d" + i).parentNode.firstChild.textContent +
              " — " +
              (v || t("Unknown", "Da verificare")),
          )
          .join("\n") +
        "\n" +
        body;
    let data = [
      "CivicAI Italia · " + $("hero").innerText,
      body,
      $("notes").value,
      document.querySelector("footer").innerText,
    ].join("\n\n");
    a.href = URL.createObjectURL(
      new Blob([data], { type: "text/plain;charset=utf-8" }),
    );
    a.download = "CivicAI-" + (page ? "account" : "tender") + ".txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  };
}
function analyse() {
  let lines = doc
    .split(/\n|(?<=[.!?;])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  let fields = [
    [
      "Contracting authority",
      "Stazione appaltante",
      /contracting authority|buyer|municipality|stazione appaltante|amministrazione aggiudicatrice|comune di/i,
    ],
    [
      "Subject",
      "Oggetto",
      /subject|scope|oggetto|affidamento|description|descrizione/i,
    ],
    [
      "Submission deadline",
      "Termine di presentazione",
      /deadline|due date|submit by|scadenza|termine|entro il/i,
    ],
    ["Duration", "Durata", /duration|durata|\d+\s*(months|years|mesi|anni)/i],
    [
      "Estimated value",
      "Valore stimato",
      /budget|estimated value|importo|valore|base d.asta|€|\beur\b/i,
    ],
    [
      "Technical obligations",
      "Obblighi tecnici",
      /must|required|mandatory|technical|obblig|deve|dovr|tecnic|integra|\bapi\b/i,
    ],
    [
      "Security & compliance",
      "Sicurezza e conformità",
      /secur|sicur|iso\s*27|encrypt|cifratur|conform|compliance|audit|acn\b/i,
    ],
    [
      "Privacy & sovereignty",
      "Privacy e sovranità",
      /gdpr|privacy|residen|sovereign|sovran|personal data|dati personali|storage|localizzazione/i,
    ],
    [
      "Eligibility",
      "Ammissibilità",
      /eligib|qualification|reference|partecipazione|referenz|fatturato|turnover|esclusione/i,
    ],
    [
      "Exposure",
      "Rischi",
      /penal|liabil|responsabil|sla\b|garanz|guarantee|risk|risch/i,
    ],
  ];
  let hits = fields.map(([a, b, r]) => [
    t(a, b),
    lines
      .filter((x) => r.test(x))
      .slice(0, 4)
      .map((x) => (x.length > 450 ? x.slice(0, 450) + "…" : x))
      .join("\n"),
  ]);
  let absent = t(
    "No match · verify manually",
    "Nessuna corrispondenza · verifica manuale",
  );
  let api = /\bapi\b|integra/i.test(doc),
    ai =
      /\b(ai|ia|llm|claude|gpt)\b|generativ|language model|intelligenza artificiale/i.test(
        doc,
      );
  let fit = !ai
    ? t(
        "No clear AI signal. Confirm the use case before proposing Claude.",
        "Nessun segnale IA chiaro. Verifica il caso d’uso prima di proporre Claude.",
      )
    : api
      ? t(
          "Evaluate Claude API for embedded workflows. Test authentication, citations and latency.",
          "Valuta Claude API per flussi integrati. Verifica autenticazione, citazioni e latenza.",
        )
      : t(
          "Explore Claude Enterprise for internal staff work. Validate admin controls and content access.",
          "Valuta Claude Enterprise per il lavoro interno. Verifica controlli amministrativi e accesso ai contenuti.",
        );
  let checks = it
    ? [
        "Termine ancora aperto e tempi sufficienti",
        "Ammissibilità e referenze confermate",
        "Requisiti tecnici obbligatori soddisfatti",
        "Sicurezza, GDPR e localizzazione approvati",
        "Esigenza IA e vantaggio competitivo verificati",
        "Margine, budget e capacità di consegna confermati",
      ]
    : [
        "Deadline open with enough time to bid",
        "Eligibility and references confirmed",
        "Mandatory technical requirements met",
        "Security, GDPR and residency approved",
        "AI need and competitive advantage validated",
        "Margin, budget and delivery capacity confirmed",
      ];
  $("result").innerHTML =
    "<article><em>" +
    t("Source review", "Esame del testo") +
    (demo ? t(" · Fictional", " · Fittizio") : "") +
    "</em><h2>" +
    t("Tender evidence", "Evidenze di gara") +
    "</h2><p>" +
    t(
      "Keyword matches only. Up to four excerpts per field. Check context, negations and amendments against the original. No facts independently verified.",
      "Solo corrispondenze per parole chiave. Fino a quattro estratti per voce. Controlla contesto, negazioni e rettifiche sull’originale. Nessuna verifica indipendente.",
    ) +
    "</p>" +
    "<p>" +
    t("Fields with possible evidence", "Voci con possibili evidenze") +
    " · " +
    hits.filter((x) => x[1]).length +
    "/10</p>" +
    list(hits.map(([h, p]) => [h, p || absent])) +
    "</article><article><h2>" +
    t("Bid qualification", "Valutazione della gara") +
    "</h2><p>" +
    t(
      "Tick only verified conditions. Each is worth one point. All first four gates and at least five points are required to bid. Unknowns count as zero.",
      "Seleziona solo condizioni verificate. Un punto ciascuna. Servono le prime quattro e almeno cinque punti per partecipare. Le incognite valgono zero.",
    ) +
    "</p>" +
    checks
      .map(
        (s, i) =>
          '<label class="row"><input type="checkbox" ' +
          (gates[i] ? "checked" : "") +
          ">" +
          s +
          "</label>",
      )
      .join("") +
    '<p class="score" id="score" aria-live="polite"></p><small id="open"></small></article><article><h2>' +
    t("Commercial hypotheses", "Ipotesi commerciali") +
    "</h2>" +
    list([
      ["Claude", fit],
      [
        t("Partner & risks", "Partner e rischi"),
        t(
          "Screen a public-sector integrator for references and archive access. Price SLA exposure and confirm subprocessors before committing.",
          "Valuta un integratore per la PA con referenze e accesso agli archivi. Stima i rischi SLA e verifica i sub-responsabili prima di impegnarti.",
        ),
      ],
    ]) +
    editor(
      t(
        "Ask procurement for written clarification on missing terms. Review the mandatory checklist with legal and security. Compare delivery cost with expected margin.",
        "Chiedi chiarimenti scritti sulle condizioni mancanti. Verifica i requisiti con legale e sicurezza. Confronta costi di consegna e margine previsto.",
      ),
    ) +
    "</article>";
  function score() {
    let n = gates.filter(Boolean).length,
      ok = n >= 5 && [0, 1, 2, 3].every((i) => gates[i]);
    $("score").textContent =
      n +
      "/6 · " +
      (ok ? t("Bid", "Partecipa") : t("No-bid", "Non partecipare"));
    $("open").textContent =
      t("To verify: ", "Da verificare: ") +
      (checks.filter((x, i) => !gates[i]).join(" · ") || "—");
  }
  document.querySelectorAll("[type=checkbox]").forEach(
    (el, i) =>
      (el.onchange = () => {
        gates[i] = el.checked;
        score();
      }),
  );
  score();
  bind();
  $("transfer").onclick = () => {
    discovery = ["", "", ""];
    custom = demo
      ? ""
      : hits
          .slice(0, 2)
          .map((x) => x[1])
          .join("\n")
          .trim() || doc.slice(0, 400);
    notes[1] = undefined;
    page = 1;
    render();
    window.scrollTo(0, 0);
  };
}
let discovery = ["", "", ""];
function account() {
  let labels = it
    ? [
        "Pratiche annue",
        "Minuti risparmiati per pratica",
        "Costo orario (€)",
        "Adozione (%)",
        "Implementazione (€)",
        "Servizio annuo (€)",
      ]
    : [
        "Cases per year",
        "Minutes saved per case",
        "Hourly cost (€)",
        "Adoption (%)",
        "Implementation (€)",
        "Annual service (€)",
      ];
  let prompts = it
    ? [
        "Esigenze confermate e fonti",
        "Tecnologie, IA e concorrenti",
        "Decisori verificati e percorso di acquisto",
      ]
    : [
        "Confirmed needs and sources",
        "Technology, AI and competitors",
        "Verified buyers and purchasing route",
      ];
  $("work").innerHTML =
    '<div id="result"><article><div class="bar"><em>' +
    t("Account brief", "Scheda cliente") +
    "</em>" +
    btn("fiction", t("Load fictional case", "Carica caso fittizio"), "link") +
    '</div><label for="customer">' +
    t(
      "Customer profile · edit to assess another account",
      "Profilo cliente · modifica per valutare un altro ente",
    ) +
    '</label><textarea id="customer"></textarea><div id="plan"></div></article><article><em>' +
    t("Illustrative economics", "Simulazione economica") +
    "</em><h2>" +
    t("First-year return", "Rendimento del primo anno") +
    '</h2><div class="nums">' +
    labels
      .map(
        (l, i) =>
          "<label>" +
          l +
          '<input type="number" step="any" min="0" max="' +
          (i === 3 ? 100 : 100000000) +
          '" value="' +
          values[i] +
          '"></label>',
      )
      .join("") +
    '</div><div id="roi" aria-live="polite"></div></article><article id="edit"></article></div>';
  $("customer").value =
    custom ||
    t(
      "Valleverde Civic Office · Fictional Lombardy municipality. Staff draft replies from an archive of municipal guidance.",
      "Ufficio civico di Valleverde · Comune fittizio lombardo. Gli addetti preparano risposte da un archivio di linee guida comunali.",
    );
  $("fiction").onclick = () => {
    custom = "";
    discovery = ["", "", ""];
    notes[1] = undefined;
    account();
  };
  $("customer").oninput = (e) => {
    let first = !custom;
    custom = e.target.value || " ";
    if (first) {
      notes[1] = undefined;
      plan();
    }
  };
  function plan() {
    $("plan").innerHTML =
      "<p>" +
      (custom
        ? t(
            "User input · unverified. Record evidence with dates. The pilot below is a hypothesis.",
            "Dati inseriti senza verifica. Registra le fonti con data. Il progetto seguente è un’ipotesi.",
          )
        : t(
            "Fictional exercise only. No verified buyer, need, supplier, funding or open tender.",
            "Solo esercizio fittizio. Nessun acquirente, bisogno, fornitore, finanziamento o bando verificato.",
          )) +
      "</p>" +
      prompts
        .map(
          (l, i) =>
            "<label>" +
            l +
            '<textarea id="d' +
            i +
            '" placeholder="' +
            t("Unknown", "Da verificare") +
            '">' +
            escapeHTML(discovery[i]) +
            '</textarea></label><p id="copy' +
            i +
            '">' +
            escapeHTML(discovery[i]) +
            "</p>",
        )
        .join("") +
      list(
        it
          ? [
              [
                "Qualificazione · esplorativa",
                "Verifica volume, ritardi e costo delle revisioni. Procedi solo con responsabile, fondi, tempistiche e percorso di acquisto documentati.",
              ],
              [
                "Ipotesi di valore",
                "Confronta Claude API per bozze con citazioni con ricerca manuale, modelli esistenti e assistente del fornitore attuale. Valuta Claude Enterprise per consultazione interna.",
              ],
              [
                "Interlocutori e canale",
                "Coinvolgi responsabile del servizio, RTD, DPO e RUP. Verifica con l’ufficio acquisti eventuali accordi ARIA o Consip e procedure su Sintel. Valuta un integratore qualificato.",
              ],
              [
                "Pilota proposto · quattro settimane",
                "Integra un archivio autorizzato in sola lettura. Su 100 richieste sintetiche confronta le risposte alla procedura attuale con revisione umana. Avanza solo con tempi ridotti del 20%, citazioni corrette almeno al 95%, nessun aumento degli errori sostanziali e zero fughe di dati.",
              ],
            ]
          : [
              [
                "Qualification · discovery",
                "Measure backlog, volume and review costs. Advance only with a documented sponsor, funding, timeline and purchasing route.",
              ],
              [
                "Value hypothesis",
                "Compare Claude API for cited drafts against manual search, templates and the incumbent assistant. Consider Claude Enterprise for internal research.",
              ],
              [
                "Buying group and route",
                "Engage the service owner, digital lead, privacy officer and procurement lead. Check ARIA or Consip framework coverage and Sintel procedures with purchasing. Assess a qualified integrator.",
              ],
              [
                "Proposed four-week pilot",
                "Connect a read-only approved archive. Have staff review 100 synthetic requests against current practice. Require 20% faster review, at least 95% citation accuracy, no increase in material errors and zero data leaks.",
              ],
            ],
      );
    prompts.forEach((_, i) => {
      $("copy" + i).hidden = true;
      $("d" + i).oninput = (e) => {
        discovery[i] = e.target.value;
        $("copy" + i).textContent = discovery[i];
      };
    });
    $("edit").innerHTML = editor(
      t(
        "Interview the service owner about review time. Secure a baseline and sponsor. Agree exit criteria with privacy and procurement before a pilot.",
        "Intervista il responsabile sui tempi di revisione. Conferma dati iniziali e sponsor. Concorda i criteri di uscita con privacy e acquisti prima del pilota.",
      ),
    );
    bind();
  }
  plan();
  let inputs = [...document.querySelectorAll(".nums input")];
  function calc() {
    if (inputs.some((x) => !x.value || !x.validity.valid))
      return ($("roi").textContent = t(
        "Enter non-negative values and adoption from 0 to 100.",
        "Inserisci valori non negativi e adozione tra 0 e 100.",
      ));
    values = inputs.map((x) => +x.value);
    let [v, m, h, a, c, r] = values,
      g = (((v * m) / 60) * h * a) / 100,
      k = c + r;
    let eur = (x) =>
      x.toLocaleString(it ? "it-IT" : "en-IE", {
        style: "currency",
        currency: "EUR",
      });
    $("roi").innerHTML =
      "<p>" +
      labels.map((l, i) => l + " " + values[i]).join(" · ") +
      '</p><div class="score">ROI ' +
      (k
        ? (((g - k) / k) * 100).toLocaleString(it ? "it" : "en", {
            maximumFractionDigits: 1,
          }) + "%"
        : "—") +
      "</div>" +
      list([
        [
          t(
            "Capacity value · cases × minutes ÷ 60 × hourly cost × adoption",
            "Valore del tempo · pratiche × minuti ÷ 60 × costo orario × adozione",
          ),
          eur(g),
        ],
        [
          t(
            "Net value · capacity less implementation and service",
            "Valore netto · tempo meno implementazione e servizio",
          ),
          eur(g - k),
        ],
        [
          t(
            "Annual service revenue scenarios · 50% / 100% / 150% of base",
            "Scenari di ricavo annuo del servizio · 50% / 100% / 150% della base",
          ),
          [r / 2, r, r * 1.5].map(eur).join(" / "),
        ],
      ]) +
      "<small>" +
      t(
        "ROI = net value ÷ total first-year cost. Time released is not guaranteed cash savings. Service revenue is illustrative, before partner allocation. No Anthropic pricing assumed.",
        "ROI = valore netto ÷ costo totale del primo anno. Il tempo liberato non garantisce risparmi monetari. Ricavi ipotetici prima della quota partner. Nessuna tariffa Anthropic presunta.",
      ) +
      "</small>";
  }
  inputs.forEach((x) => (x.oninput = calc));
  calc();
}
function about() {
  $("work").innerHTML =
    '<div class="grid"><article><h2>' +
    t("Why I built CivicAI", "Perché ho creato CivicAI") +
    "</h2><p>" +
    t(
      "I built CivicAI Italia with Claude to show how I would approach public-sector sales at Anthropic in Milan. I start with the buyer’s constraints, identify a workflow worth changing and agree how to measure value before proposing a pilot.",
      "Ho creato CivicAI Italia con Claude per mostrare come affronterei le vendite alla PA per Anthropic a Milano. Parto dai vincoli del cliente, individuo un processo da migliorare e concordo come misurare il valore prima di proporre un pilota.",
    ) +
    "</p><p>" +
    t(
      "My background spans complex B2B technology sales, industrial robotics solutions involving KUKA, Carl Zeiss and Leica, relationships with system integrators, international business development, Italian commercial tenders, SaaS and CRM.",
      "Mi occupo di vendite B2B complesse, soluzioni di robotica industriale con KUKA, Carl Zeiss e Leica, relazioni con integratori di sistemi, sviluppo commerciale internazionale, gare commerciali in Italia, SaaS e CRM.",
    ) +
    "</p><small>" +
    t(
      "Fluent Italian and English · Native Russian · Conversational German",
      "Italiano e inglese fluenti · Russo madrelingua · Tedesco conversazionale",
    ) +
    '</small></article><article class="tone"><em>' +
    t(
      "Anthropic in Italy · First 90 days",
      "Anthropic in Italia · Primi 90 giorni",
    ) +
    "</em>" +
    rows(
      it
        ? [
            [
              "Giorni 1–30",
              "Selezionare dieci enti lombardi per esigenze documentate, scadenze e accesso tramite partner.",
            ],
            [
              "Giorni 31–60",
              "Organizzare incontri con responsabili di servizio e integratori. Verificare sponsor, sicurezza e fondi.",
            ],
            [
              "Giorni 61–90",
              "Proporre due piloti misurabili e concordare con gli acquisti date, criteri di successo e decisione finale.",
            ],
          ]
        : [
            [
              "Days 1–30",
              "Prioritise ten Lombardy accounts by documented need, buying window and partner access.",
            ],
            [
              "Days 31–60",
              "Run discovery with service owners and integrators. Validate sponsorship, security and funding.",
            ],
            [
              "Days 61–90",
              "Scope two measurable pilots and agree milestones, success criteria and decision dates with purchasing.",
            ],
          ],
    ) +
    "</article></div>";
}
render();
