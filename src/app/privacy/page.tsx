export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F5F5F5] py-12 px-6">
      <div className="max-w-4xl mx-auto text-[#1a1f4e]">
        <h1 className="text-3xl font-bold mb-8">INFORMATIVA SULLA PROTEZIONE DEI DATI PERSONALI (PRIVACY POLICY)</h1>
        <p className="text-sm mb-8">(Conforme Regolamento UE 2016/679 – GDPR)<br />Data ultimo aggiornamento: 26 Gennaio 2026</p>
        
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">1. Titolare del Trattamento</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Titolare:</strong> Vivarium S.r.l.</li>
            <li><strong>Sede Legale:</strong> Via Montello 18, 40131, Bologna (BO)</li>
            <li><strong>Email di contatto:</strong> info@vivariumai.co</li>
            <li><strong>Paese:</strong> Italia (UE)</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">2. Tipologie di Dati Raccolti</h2>
          <p className="mb-4">Giada AI Nutritional Coach raccoglie esclusivamente i dati forniti volontariamente dall&apos;utente tramite Telegram:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Dati identificativi e di contatto:</strong> Nome, nickname, UserID Telegram, email (se fornita), lingua, fuso orario.</li>
            <li><strong>Dati personali e biometrici (Art. 9 GDPR):</strong> Sesso biologico, data di nascita, peso, altezza, circonferenze, frequenza cardiaca, VO2max, BMR, dati da wearable (se forniti).</li>
            <li><strong>Dati su salute e stile di vita (Dati Particolari – Art. 9 GDPR):</strong> Condizioni mediche, obiettivi fisici/nutrizionali, piani di allenamento/nutrizione, esperienza sportiva, note aggiuntive.</li>
          </ul>
          <p className="mt-4">Questi dati, in particolare i dati particolari (Art. 9 GDPR), sono trattati solo con il tuo consenso esplicito.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">3. Finalità del Trattamento</h2>
          <p className="mb-2">I dati sono trattati per:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Fornire risposte e piani informativi personalizzati.</li>
            <li>Migliorare l&apos;accuratezza e le funzionalità del servizio (tramite analisi aggregata/pseudonimizzata).</li>
            <li>Garantire il corretto funzionamento e la sicurezza del servizio.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">4. Base Giuridica</h2>
          <p className="mb-4">Il trattamento si basa sul Consenso esplicito dell&apos;utente (Art. 6(1)(a) e Art. 9(2)(a) GDPR) per tutti i dati, e sull&apos;esecuzione del servizio richiesto (Art. 6(1)(b) GDPR) per i dati strettamente necessari.</p>
          <p><strong>Revoca del Consenso:</strong> Puoi revocare il consenso in qualsiasi momento inviando una richiesta a info@vivariumai.co.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">5. Modalità di Trattamento</h2>
          <p className="mb-4">Il trattamento dei tuoi dati personali avviene attraverso strumenti digitali e procedure automatizzate, gestite tramite una catena di servizi interconnessi. Adottiamo misure di sicurezza tecniche e organizzative per proteggere i dati dalla distruzione accidentale o illecita, dalla perdita, dall&apos;alterazione, dalla divulgazione o dall&apos;accesso non autorizzati. Queste misure includono, ma non si limitano a:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Sicurezza dei fornitori principali:</strong> Ci affidiamo a fornitori di servizi leader nel settore, come n8n (per l&apos;automazione dei flussi e dei processi backend), Cloudflare (per l&apos;archiviazione, la gestione dei dati e l&apos;infrastruttura cloud), Gemini (come motore di intelligenza artificiale) e Make.com (per l&apos;integrazione e l&apos;orchestrazione dei messaggi tra i servizi). Tutti questi fornitori implementano misure di sicurezza avanzate, inclusi protocolli di sicurezza per la trasmissione dei dati, protezione dell&apos;infrastruttura e dei database, e sono vincolati da accordi contrattuali conformi al GDPR (Data Processing Agreement – DPA).</li>
            <li><strong>Crittografia dei dati:</strong> I tuoi dati sono protetti tramite crittografia durante la trasmissione (es. comunicazioni tra te e Giada AI e tra i nostri fornitori) e, ove applicabile, a riposo sui sistemi di archiviazione utilizzati (es. Cloudflare).</li>
            <li><strong>Controlli di accesso rigorosi:</strong> L&apos;accesso ai dati è limitato secondo il principio del minimo privilegio. Solo il personale autorizzato e strettamente necessario può accedere ai dati, esclusivamente per le finalità definite.</li>
            <li><strong>Monitoraggio e protezione delle connessioni:</strong> Utilizziamo sistemi di monitoraggio, logging e protezione delle connessioni per garantire l&apos;integrità e la sicurezza dei flussi di dati tra Telegram, n8n, Cloudflare, Gemini, Make e gli altri servizi integrati.</li>
            <li><strong>Procedure di backup e ripristino:</strong> Ci affidiamo alle procedure di backup, resilienza e disaster recovery offerte dai nostri fornitori di infrastruttura cloud (in particolare Cloudflare), per garantire la disponibilità e la continuità del servizio.</li>
            <li><strong>Formazione del personale:</strong> Il personale coinvolto nel trattamento dei dati è formato periodicamente sulle migliori pratiche di sicurezza e protezione dei dati personali.</li>
          </ul>
          <p className="mt-4">Considerata la natura sensibile dei dati trattati (Art. 9 GDPR), manteniamo un livello di sicurezza elevato e costantemente aggiornato, tramite un&apos;attenta selezione e gestione dei fornitori.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">6. Condivisione dei Dati</h2>
          <p className="mb-4">I tuoi dati personali NON vengono venduti, noleggiati o ceduti a terzi per scopi di marketing o commerciali.</p>
          <p className="mb-4">I dati possono essere condivisi esclusivamente con i seguenti soggetti terzi, che agiscono in qualità di Responsabili del Trattamento (Data Processors), vincolati da accordi contrattuali conformi al GDPR (DPA):</p>
          
          <h3 className="font-bold mt-4 mb-2">Piattaforma di Messaggistica</h3>
          <p className="mb-4"><strong>Telegram:</strong> Giada AI opera tramite la piattaforma Telegram. I messaggi inviati e ricevuti transitano attraverso i server di Telegram, che agisce come fornitore della piattaforma di comunicazione. Ti invitiamo a consultare la Privacy Policy di Telegram per maggiori informazioni sul loro trattamento dei dati.</p>
          
          <h3 className="font-bold mt-4 mb-2">Piattaforme di Integrazione e Automazione</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li><strong>n8n:</strong> Utilizziamo n8n per l&apos;automazione dei flussi backend, la gestione delle logiche operative e il coordinamento dei processi tra i diversi componenti del servizio Giada AI.</li>
            <li><strong>Make.com:</strong> Make.com è utilizzato per integrare e orchestrare i flussi di messaggi e dati tra Telegram, n8n, Gemini e gli altri servizi del sistema.</li>
          </ul>
          
          <h3 className="font-bold mt-4 mb-2">Fornitore di Intelligenza Artificiale</h3>
          <p className="mb-4"><strong>Gemini (Google):</strong> Utilizziamo Gemini come motore di intelligenza artificiale per l&apos;elaborazione delle richieste e la generazione delle risposte di Giada AI. I dati testuali e i parametri necessari (es. informazioni biometriche e obiettivi) possono essere trasmessi a Gemini esclusivamente per fornire il servizio richiesto. Il trattamento avviene secondo le configurazioni di sicurezza adottate dal Titolare e nel rispetto del GDPR.</p>
          
          <h3 className="font-bold mt-4 mb-2">Gestione Dati e Infrastruttura Cloud</h3>
          <p className="mb-4"><strong>Cloudflare:</strong> Utilizziamo Cloudflare per l&apos;archiviazione, la gestione dei dati e l&apos;infrastruttura cloud del servizio Giada AI, inclusa la protezione dell&apos;infrastruttura, la sicurezza delle connessioni e la gestione dei database.</p>
          
          <h3 className="font-bold mt-4 mb-2">Comunicazioni Email</h3>
          <p className="mb-4"><strong>Mailchimp:</strong> Mailchimp è utilizzato come canale di comunicazione email per inviare comunicazioni informative e di servizio agli utenti che forniscono il proprio indirizzo email. Mailchimp agisce come Responsabile del Trattamento ed è vincolato da DPA conformi al GDPR.</p>
          
          <p>I dati non sono diffusi pubblicamente.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">7. Trasferimento Extra-UE</h2>
          <p className="mb-4">Poiché alcuni fornitori (es. Google/Gemini, Cloudflare, Make, Mailchimp) operano a livello globale, i dati personali potrebbero essere trattati anche al di fuori dell&apos;UE/SEE.</p>
          <p className="mb-2">In tali casi, il trasferimento avviene nel rispetto del Capo V del GDPR tramite:</p>
          <ul className="list-disc pl-6 space-y-1 mb-4">
            <li>Decisioni di adeguatezza (es. EU–US Data Privacy Framework, se applicabile)</li>
            <li>Clausole Contrattuali Standard (SCCs), integrate da misure supplementari (crittografia, limitazione degli accessi)</li>
          </ul>
          <p>Puoi richiedere maggiori informazioni sulle garanzie adottate contattando il Titolare.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">8. Conservazione dei Dati</h2>
          <p className="mb-2">I dati sono conservati:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Finché l&apos;account è attivo.</li>
            <li>In caso di inattività prolungata (oltre 12 mesi), i dati particolari saranno pseudonimizzati o cancellati.</li>
            <li>Fino a richiesta di cancellazione (tutti i dati saranno cancellati, salvo obblighi legali).</li>
            <li>Massimo 24 mesi dall&apos;ultima interazione significativa per dati non attivi.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">9. Diritti dell&apos;Utente</h2>
          <p className="mb-2">Hai il diritto di:</p>
          <ul className="list-disc pl-6 space-y-1 mb-4">
            <li>Accedere ai tuoi dati.</li>
            <li>Rettificare dati inesatti.</li>
            <li>Cancellare i tuoi dati (&quot;diritto all&apos;oblio&quot;).</li>
            <li>Limitare il trattamento.</li>
            <li>Richiedere la portabilità dei dati.</li>
            <li>Opporti al trattamento.</li>
            <li>Revocare il consenso in qualsiasi momento.</li>
          </ul>
          <p>Per esercitare questi diritti, invia una richiesta all&apos;indirizzo email del Titolare (info@vivariumai.co).</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">10. Reclami</h2>
          <p>Se ritieni che il trattamento dei tuoi dati violi il GDPR, puoi presentare reclamo all&apos;Autorità Garante per la Protezione dei Dati Personali del tuo Paese UE. Per l&apos;Italia, l&apos;autorità competente è il Garante per la Protezione dei Dati Personali (www.garanteprivacy.it).</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">11. Modifiche</h2>
          <p>La presente informativa può essere aggiornata. Ti informeremo in caso di modifiche rilevanti (es. via email o tramite il servizio) prima che entrino in vigore. L&apos;uso continuato del servizio dopo le modifiche implica l&apos;accettazione.</p>
        </section>
      </div>
    </main>
  );
}
