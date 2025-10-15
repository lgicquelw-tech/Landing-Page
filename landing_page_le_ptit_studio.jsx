export default function LandingLePtitStudio() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/80 selection:text-black">
      {/* ===== Top Bar / Header ===== */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 rounded-xl bg-white/5 ring-1 ring-white/10 backdrop-blur-md items-center justify-center">
              {/* Monogram */}
              <svg viewBox="0 0 24 24" className="h-5 w-5 opacity-80" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 18V6l6 6 6-6v12" />
              </svg>
            </span>
            <span className="font-semibold tracking-tight">Le P’tit Studio</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
            <a href="#realisations" className="hover:text-white">Réalisations</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#process" className="hover:text-white">Process</a>
            <a href="#offres" className="hover:text-white">Offres</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#devis" className="rounded-2xl px-4 py-2 text-sm font-medium bg-white text-black hover:bg-white/90 transition">Commander une création</a>
          </div>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-40" aria-hidden>
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-gradient-to-tr from-white/5 to-white/0 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-white/10 to-white/0 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                Studio créatif pour pros & associations
              </div>
              <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight">
                Des vidéos et visuels <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">qui vendent</span>.
              </h1>
              <p className="mt-4 text-white/70 max-w-xl">
                Le P’tit Studio conçoit des <strong className="text-white">vidéos, réels, photos, illustrations</strong> et du <strong className="text-white">storytelling</strong> qui valorisent votre marque et déclenchent l’action.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#devis" className="rounded-2xl px-5 py-3 text-sm font-medium bg-white text-black hover:bg-white/90 transition">Commander une création</a>
                <a href="#realisations" className="rounded-2xl px-5 py-3 text-sm font-medium border border-white/20 bg-white/0 hover:bg-white/5">Voir nos réalisations</a>
              </div>
              <div className="mt-6 text-xs text-white/50">
                Devis express en 24h • Garantie satisfaction • Délais respectés
              </div>
            </div>
            <div className="relative">
              {/* Vitrine media style glass */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { t: 'Réel Instagram', tag: '0:30', k: 'reel' },
                  { t: 'Film court', tag: '1:00', k: 'film' },
                  { t: 'Illustration', tag: 'Vector', k: 'illu' },
                  { t: 'Shooting Photo', tag: 'Pro', k: 'photo' },
                ].map((c, i) => (
                  <div key={i} className="group relative aspect-[4/3] rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/60">{c.t}</span>
                      <span className="text-[10px] rounded-full bg-white/10 px-2 py-0.5 text-white/60 border border-white/10">{c.tag}</span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 h-1.5 rounded-full bg-white/10">
                      <div className="h-full w-1/2 rounded-full bg-white/50" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Social Proof ===== */}
      <section className="border-y border-white/10 bg-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-xs text-white/60">Ils nous font confiance</p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 opacity-70">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-10 rounded-xl border border-white/10 bg-white/0 backdrop-blur flex items-center justify-center text-white/50 text-xs">
                Logo {i + 1}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Réalisations ===== */}
      <section id="realisations" className="relative py-20">
        <div className="absolute inset-0 -z-10 opacity-30" aria-hidden>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Réalisations</h2>
              <p className="mt-2 text-white/60">Un aperçu de notre savoir-faire. Plus d’exemples sur demande.</p>
            </div>
            <a href="#devis" className="hidden sm:inline-flex rounded-2xl px-4 py-2 text-sm font-medium border border-white/20 hover:bg-white/5">Commander une création</a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Réel produit – 30s', tag: 'Vidéo', k: 'reel1' },
              { title: 'Aftermovie – Événement', tag: 'Vidéo', k: 'event' },
              { title: 'Série portrait – Asso', tag: 'Photo', k: 'photo1' },
              { title: 'Illustrations – Identité', tag: 'Illustration', k: 'illu1' },
              { title: 'Motion typographique', tag: 'Motion', k: 'motion' },
              { title: 'Film court – Marque', tag: 'Film', k: 'film1' },
            ].map((work, i) => (
              <article key={i} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur">
                <div className="aspect-video bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.10),transparent_60%)]" />
                <div className="p-4">
                  <div className="flex items-center gap-2 text-[11px] text-white/60">
                    <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5">{work.tag}</span>
                    <span className="opacity-60">•</span>
                    <span className="opacity-60">{work.k}</span>
                  </div>
                  <h3 className="mt-2 text-sm font-medium">{work.title}</h3>
                </div>
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <button className="rounded-xl px-3 py-2 text-xs font-medium bg-white text-black">Voir</button>
                    <a href="#devis" className="text-xs underline underline-offset-4">Commander ceci</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Services ===== */}
      <section id="services" className="py-20 border-t border-white/10 bg-white/0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Services</h2>
          <p className="mt-2 text-white/60 max-w-2xl">Des formats sobres, modernes et adaptés aux plateformes. Nous livrons clé en main.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                t: 'Vidéos & Réels',
                d: 'Captation, montage, étalonnage, sous-titres. Optimisés pour Instagram, TikTok, YouTube.',
              },
              {
                t: 'Films courts de marque',
                d: 'Narration épurée, plans précis, habillage sonore. Idéal lancement/événement.',
              },
              {
                t: 'Photographie',
                d: 'Portrait, produit, reportage. Direction artistique et retouche soignée.',
              },
              {
                t: 'Illustration & Motion',
                d: 'Illustrations vectorielles, typographie animée, habillages.',
              },
              { t: 'Storytelling', d: 'Scripts, voix-off, lignes éditoriales et hooks qui convertissent.' },
              { t: 'Pack “Asso”', d: 'Formats accessibles et efficaces pour sensibiliser, recruter, lever des fonds.' },
            ].map((s, i) => (
              <div key={i} className="relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <div className="absolute -top-4 -right-4 h-16 w-16 rounded-2xl bg-white/0 border border-white/10 backdrop-blur pointer-events-none" />
                <h3 className="text-lg font-medium">{s.t}</h3>
                <p className="mt-2 text-sm text-white/70">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Process ===== */}
      <section id="process" className="py-20 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Notre process simple</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {[
              { n: '01', t: 'Brief express', d: 'Objectifs, cible, message. 15 minutes.' },
              { n: '02', t: 'Proposition', d: 'Devis clair + planning en 24h.' },
              { n: '03', t: 'Production', d: 'Tournage / création / montage – échanges rapides.' },
              { n: '04', t: 'Livraison', d: 'Fichiers optimisés + déclinaisons multi-plateformes.' },
            ].map((step, i) => (
              <div key={i} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="text-xs text-white/50">{step.n}</div>
                <h3 className="mt-2 font-medium">{step.t}</h3>
                <p className="mt-1 text-sm text-white/70">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Offres & Tarifs ===== */}
      <section id="offres" className="py-20 border-t border-white/10 bg-white/0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Offres & tarifs</h2>
              <p className="mt-2 text-white/60">Transparents et adaptables. Tarifs HT – remises associations.</p>
            </div>
            <div className="text-xs text-white/60 hidden sm:block">-10% pour les associations éligibles</div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[{
              name: 'Découverte',
              price: 'À partir de 390€',
              points: ['1 format au choix (réel / photo / illu)', '1 aller-retour de retouches', 'Livraison sous 3 à 5 jours'],
              tag: 'Rapide',
            },{
              name: 'Pro',
              price: 'À partir de 1 200€',
              points: ['Concept & script inclus', 'Tournage demi-journée', '3 déclinaisons (9:16, 1:1, 16:9)'],
              tag: 'Le plus choisi',
              featured: true,
            },{
              name: 'Impact',
              price: 'Sur devis',
              points: ['Film court / campagne multi-formats', 'Direction artistique complète', 'Sous-titres + habillages animés'],
              tag: 'Sur-mesure',
            }].map((p, i) => (
              <div key={i} className={
                `relative rounded-3xl border p-6 backdrop-blur ${p.featured ? 'bg-white text-black border-white shadow-2xl shadow-white/10' : 'bg-white/5 border-white/10 text-white'}`
              }>
                {p.tag && (
                  <div className={`absolute -top-3 left-6 px-2 py-1 text-[10px] rounded-full border ${p.featured ? 'bg-black/5 border-black/10 text-black/80' : 'bg-white/5 border-white/10 text-white/70'}`}>{p.tag}</div>
                )}
                <h3 className={`text-lg font-semibold ${p.featured ? 'text-black' : 'text-white'}`}>{p.name}</h3>
                <div className={`mt-2 text-2xl font-semibold ${p.featured ? 'text-black' : 'text-white'}`}>{p.price}</div>
                <ul className="mt-4 space-y-2 text-sm">
                  {p.points.map((pt, j) => (
                    <li key={j} className={`flex items-start gap-2 ${p.featured ? 'text-black/80' : 'text-white/80'}`}>
                      <span className={`mt-1 h-1.5 w-1.5 rounded-full ${p.featured ? 'bg-black/60' : 'bg-white/60'}`} /> {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <a href="#devis" className={`inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium border ${p.featured ? 'border-black bg-black text-white hover:bg-black/90' : 'border-white/30 hover:bg-white/10'}`}>
                    Commander
                  </a>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-white/60">Options : voix-off, comédien·ne, studio, déplacement hors zone, livrables supplémentaires.</p>
        </div>
      </section>

      {/* ===== Arguments clés ===== */}
      <section className="py-20 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Pourquoi nous ?</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { t: 'Sobriété qui performe', d: 'Esthétique moderne, messages clairs. Pas d’esbroufe, de l’efficacité.' },
              { t: 'Orienté conversions', d: 'Hooks, CTA, formats courts : tout est pensé pour l’action.' },
              { t: 'Agilité', d: 'Devis en 24h, itérations rapides, livraisons ponctuelles.' },
              { t: 'Adapté pros & assos', d: 'Packs dédiés, remises, respect des contraintes budgétaires.' },
            ].map((a, i) => (
              <div key={i} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <h3 className="font-medium">{a.t}</h3>
                <p className="mt-2 text-sm text-white/70">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq" className="py-20 border-t border-white/10 bg-white/0">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Questions fréquentes</h2>
          <div className="mt-6 space-y-4">
            {[
              {q: 'Quels délais ?', a: 'Selon le format : 3 à 5 jours ouvrés (Découverte), 7 à 14 jours (Pro), sur-mesure pour Impact.'},
              {q: 'Proposez-vous des remises pour les associations ?', a: 'Oui, -10% pour les associations éligibles. Contactez-nous pour vérifier votre éligibilité.'},
              {q: 'Et si je ne valide pas la première version ?', a: 'Un aller-retour de retouches est inclus dans chaque offre. Des retouches supplémentaires sont possibles.'},
              {q: 'Avez-vous des droits musicaux ?', a: 'Nous proposons des licences musicales adaptées à votre usage et vos plateformes.'},
            ].map((f, i) => (
              <details key={i} className="group rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <summary className="cursor-pointer list-none font-medium">
                  <span className="inline-block transition group-open:opacity-70">{f.q}</span>
                </summary>
                <p className="mt-2 text-sm text-white/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Devis / Contact ===== */}
      <section id="devis" className="py-20 border-t border-white/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Devis express</h2>
            <p className="mt-2 text-white/70">Dites-nous l’essentiel, on revient vers vous sous 24h.</p>
            <form className="mt-6 grid grid-cols-1 gap-4">
              <div className="grid gap-2">
                <label className="text-xs text-white/60">Nom / Organisation</label>
                <input className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none placeholder:text-white/30" placeholder="Ex. Assoc. Sportive de Versailles" />
              </div>
              <div className="grid gap-2">
                <label className="text-xs text-white/60">Email</label>
                <input type="email" className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none placeholder:text-white/30" placeholder="vous@exemple.fr" />
              </div>
              <div className="grid gap-2">
                <label className="text-xs text-white/60">Besoin</label>
                <select className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none">
                  <option>Vidéo / Réel</option>
                  <option>Film court</option>
                  <option>Photographie</option>
                  <option>Illustration / Motion</option>
                  <option>Storytelling</option>
                  <option>Autre</option>
                </select>
              </div>
              <div className="grid gap-2">
                <label className="text-xs text-white/60">Brief (rapide)</label>
                <textarea rows={4} className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none placeholder:text-white/30" placeholder="Objectif, public, deadline, livrables…" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button type="button" className="rounded-2xl px-4 py-2 text-sm font-medium bg-white text-black hover:bg-white/90">Envoyer la demande</button>
                <div className="text-xs text-white/60">ou écrivez-nous : <a href="mailto:contact@leptitstudio.fr" className="underline">contact@leptitstudio.fr</a></div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-white/50">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="font-medium text-white">Le P’tit Studio</div>
              <div className="text-xs">Création vidéo, photo, illustration & storytelling</div>
            </div>
            <div className="flex gap-6 text-xs">
              <a href="#services" className="hover:text-white">Services</a>
              <a href="#offres" className="hover:text-white">Tarifs</a>
              <a href="#devis" className="hover:text-white">Commander</a>
            </div>
          </div>
          <div className="mt-8 text-[11px] text-white/40">© {new Date().getFullYear()} Le P’tit Studio. Tous droits réservés.</div>
        </div>
      </footer>
    </div>
  );
}
