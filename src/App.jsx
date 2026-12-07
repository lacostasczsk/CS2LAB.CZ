import { useEffect, useState } from "react";
import closingBanner from "../assets/CS2_Lab__Cesta_k_vyssimu_ELO.png";

const services = [
  ["01", "Detailní rozbor záznamu", "Rozhodování, pozice, tempo i chyby v jednotlivých kolech."],
  ["02", "Míření a pohyb", "Umístění zaměřovače, zastavení po běhu a kontrola pohybu."],
  ["03", "Mapy a taktické předměty", "Správné pozice, granáty a načasování útoků podle role."],
  ["04", "Herní cit a komunikace", "Rozhodování v průběhu kola, týmová komunikace a předávání informací."],
  ["05", "Individuální plán", "Přednostní oblasti ke zlepšení a jasné cíle do dalších lekcí."],
];

const plans = [
  ["KRÁTKÁ LEKCE", "60 MIN", "Individuální koučování", "400", ["Konkrétní rozbor tvé hry", "Praktická korekce chyb", "Krátký tréninkový plán"], false],
  ["HLOUBKOVÁ LEKCE", "90 MIN", "Individuální koučování", "550", ["Rozbor více situací", "Detailní technická korekce", "Mapy, taktické předměty a herní cit", "Personalizovaný plán"], true],
  ["DLOUHODOBÝ ROZVOJ", "5 HODIN", "Balíček koučování", "1 900", ["Dlouhodobý tréninkový plán", "Průběžná kontrola pokroku", "Úprava chyby po zápasech"], false],
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formNote, setFormNote] = useState("Po odeslání zkopíruješ hotovou zprávu a pošleš ji přes svůj oblíbený kontakt.");
  const [isTermsPage, setIsTermsPage] = useState(() => window.location.pathname === "/obchodni-podminky");

  useEffect(() => {
    const handlePopState = () => setIsTermsPage(window.location.pathname === "/obchodni-podminky");
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (isTermsPage) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.title = "Obchodní podmínky — CS2Lab";
    }
  }, [isTermsPage]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const request = [
      "Ahoj, mám zájem o koučování CS2.",
      "",
      `Jméno: ${data.get("name")?.toString().trim()}`,
      `Aktuální hodnocení: ${data.get("rank")?.toString().trim() || "neuvedeno"}`,
      `Co bych chtěl/a zlepšit: ${data.get("message")?.toString().trim()}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(request);
      setFormNote("Poptávka je zkopírována. Vlož ji do soukromé zprávy.");
    } catch {
      setFormNote("Poptávku se nepodařilo zkopírovat. Zkopíruj prosím pole formuláře ručně.");
    }
  }

  if (isTermsPage) {
      return (
        <>
          <header className="terms-nav">
            <nav className="nav container" aria-label="Navigace obchodních podmínek">
              <a className="brand" href="/" aria-label="CS2Lab — domů"><span className="brand-name">CS2LAB</span></a>
              <a className="nav-cta" href="/">Zpět na hlavní stránku <span>←</span></a>
            </nav>
          </header>
          <main className="terms-page">
            <div className="container terms-content">
              <div className="terms-heading reveal visible">
                <span>CS2LAB</span>
                <h1>Obchodní podmínky</h1>
                <p>Platné od 7. 12. 2026</p>
              </div>

              <article className="terms-section">
                <h2>1. Poskytovatel služeb</h2>
                <p>
                  Služby pod značkou CS2Lab poskytuje osoba dostupná přes profil{" "}
                  <a href="https://discord.com/users/530873991485980685" target="_blank" rel="noopener noreferrer">skybaczz na Discordu</a>.
                </p>
              </article>

              <article className="terms-section">
                <h2>2. Předmět služeb</h2>
                <p>
                  CS2Lab poskytuje individuální koučování, rozbor záznamů zápasů a tréninkové plány.
                  Rozsah, termín a cena jsou vždy potvrzeny před objednáním služby.
                </p>
              </article>

              <article className="terms-section">
                <h2>3. Ceny a objednávka</h2>
                <p>
                  Ceny jsou uvedené v českých korunách a v současném ceníku na hlavní stránce.
                  Objednávka vzniká po vzájemné domluvě termínu, rozsahu lekce a způsobu platby.
                </p>
              </article>

              <article className="terms-section">
                <h2>4. Platba</h2>
                <p>
                  Způsob a případnou zálohu si objednatel a poskytovatel domluví před lekcí.
                  Dokud není platba potvrzena nebo dohodnuta jiná forma rezervace, není termín závazně vyhrazen.
                </p>
              </article>

              <article className="terms-section">
                <h2>5. Zrušení a přeložení lekce</h2>
                <p>
                  Lekci lze zrušit nebo přesunout po vzájemné domluvě. Poskytovatel může přeložit lekci
                  při nečekané překážce a nabídne náhradní termín. Opakované neomluvené absence mohou být účtované.
                </p>
              </article>

              <article className="terms-section">
                <h2>6. Práva spotřebitele</h2>
                <p>
                  U služeb, které jsou poskytované ve stanoveném termínu, může platit výjimka z práva
                  odstoupit ode smlouvy uzavřené na dálku. Práva spotřebitele se řídí platnou českou právní úpravou.
                </p>
              </article>

              <article className="terms-section">
                <h2>7. Povinnosti účastníka</h2>
                <p>
                  Účastník dodá požadované záznamy, odkazy nebo informace pravdivě a v dostatečné kvalitě.
                  Koučování nenahrazuje profesionální psychologickou, zdravotní nebo jinou odbornou pomoc.
                </p>
              </article>

              <article className="terms-section">
                <h2>8. Omezení odpovědnosti</h2>
                <p>
                  Koučování poskytuje praktické rady a doporučení. Výsledek nelze garantovat, protože hodnocení,
                  výkonnost a pokrok závisí na schopnostech i aktivitě účastníka. Poskytovatel není odpovědný za výpadek
                  platforem třetích stran, například FACEITu, Steamu nebo Discordu.
                </p>
              </article>

              <article className="terms-section">
                <h2>9. Reklamace a stížnosti</h2>
                <p>
                  V případě nejasností nebo reklamace se účastník ozve poskytovateli co nejdříve.
                  Reklamaci je možné řešit přes Discord, kdy obě strany společně ověří důvod a navrhnou nápravu.
                </p>
              </article>

              <article className="terms-section">
                <h2>10. Kontaktní údaje a platnost</h2>
                <p>
                  O jakékoli dotazy se lze obrátit přes{" "}
                  <a href="https://discord.com/users/530873991485980685" target="_blank" rel="noopener noreferrer">Discord profil skybaczz</a>.
                  Tyto obchodní podmínky mohou být aktualizované; platná verze je vždy tato, zveřejněná na této stránce.
                </p>
              </article>
            </div>
          </main>
          <footer>
            <div className="container footer-inner">
              <a className="brand" href="/" aria-label="Zpět na domovskou stránku"><span className="brand-name">CS2LAB</span></a>
              <p>Individuální koučování CS2</p>
              <a href="/">Zpět na hlavní stránku ↑</a>
            </div>
          </footer>
        </>
      );
  }

  return (
    <>
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Hlavní navigace">
          <a className="brand" href="#top" aria-label="CS2Lab — domů"><span className="brand-name">CS2LAB</span></a>
          <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen((open) => !open)}>
            <span /><span /><span className="sr-only">Otevřít menu</span>
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`} id="nav-links">
            <a href="#about" onClick={() => setMenuOpen(false)}>O koučování</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Co nabídnu</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>Ceník</a>
            <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Domluvit lekci <span>↗</span></a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid container">
            <div className="hero-copy">
              <div className="eyebrow reveal"><span className="status-dot" /> Přijetí nových hráčů</div>
              <h1 className="reveal">Hraj <span>chytřeji.</span><br />Rankuj <span className="outline-text">rychleji.</span></h1>
              <p className="hero-lead reveal">Individuální koučování CS2 zaměřené na tvou konkrétní hru. Bez obecných rad — poznáš slabiny, opravíš je a postupuješ nahoru.</p>
              <div className="hero-actions reveal">
                <a className="button button-primary" href="#pricing">Zobrazit ceník <span>↓</span></a>
                <a className="text-link" href="#about">Jak to funguje <span>→</span></a>
              </div>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="container about-grid">
            <div className="section-heading reveal"><span className="section-index">01</span><p>KOUČOVÁNÍ PŘÍMO NA TVOJI HRU</p></div>
            <div className="about-copy reveal">
              <h2>Každý hráč má jiný problém. <span>Řešení musí být individuální.</span></h2>
              <p>V lekcích nenabízím obecné rady z videí. Pracujeme s tvými záznamy zápasů, konkrétními situacemi a chybami, které ti brzdí při postupování.</p>
            </div>
          </div>
          <div className="container process-grid">
            {[
              ["01", "▶", "Pošleš záznam", "Vybereme zápasy, na kterých ukazuješ své typické rozhodování i chyby."],
              ["02", "◎", "Analyzujeme", "Společně projdeme klíčové situace a najdeme věci, které mohou být lepší."],
              ["03", "↗", "Dáš to do praxe", "Získáš jasný tréninkový plán a konkrétní cíle pro další zápasy."],
            ].map(([number, icon, title, text]) => (
              <article className="process-card reveal" key={number}><span>{number}</span><div className="process-icon" aria-hidden="true">{icon}</div><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>

        <section className="services section" id="services">
          <div className="container">
            <div className="section-heading reveal"><span className="section-index">02</span><p>CO MOHU NABÍDNOUT</p></div>
            <div className="services-layout">
              <h2 className="reveal">Všechny části hry.<br /><span>Jedna jasná cesta.</span></h2>
              <div className="service-list">
                {services.map(([number, title, text]) => (
                  <article className="service-row reveal" key={number}><span className="service-number">{number}</span><h3>{title}</h3><p>{text}</p></article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pricing section" id="pricing">
          <div className="container">
            <div className="pricing-heading reveal">
              <div className="section-heading"><span className="section-index">03</span><p>CENÍK</p></div>
              <h2>Vyber si tempo,<br /><span>které ti sedí.</span></h2>
            </div>
            <div className="price-grid">
              {plans.map(([label, duration, title, price, features, featured]) => (
                <article className={`price-card reveal ${featured ? "featured" : ""}`} key={title + duration}>
                  {featured && <div className="popular">NEJOBLÍBENĚJŠÍ</div>}
                  <div className="price-head"><span>{label}</span><span>{duration}</span></div>
                  <h3>{title}</h3>
                  <div className="price"><strong>{price}</strong><span>Kč</span></div>
                  <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <a className={`button ${featured ? "button-primary" : "button-dark"}`} href="#contact">{duration === "5 HODIN" ? "Vybrat balíček" : "Vybrat lekci"} <span>↗</span></a>
                </article>
              ))}
            </div>
            <div className="demo-banner reveal">
              <div><span>ROZBOR DEMA</span><h3>Detailní rozbor s vysvětlením chyb</h3></div>
              <div className="demo-price"><strong>400 Kč</strong><a href="#contact">Objednat <span>→</span></a></div>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy reveal">
              <div className="section-heading"><span className="section-index">04</span><p>V PŘÍPADĚ ZÁJMU</p></div>
              <p>
                Neváhej mi napsat soukromou zprávu nebo mě kontaktovat na Discordu:{" "}
                <a href="https://discord.com/users/530873991485980685" target="_blank" rel="noopener noreferrer"><strong>skybaczz</strong></a>.
                <br /><br />
                Společně se podíváme na tvoji hru, najdeme slabiny a domluvíme se, která forma koučování pro tebe bude nejvhodnější.
                Pomůžu ti zlepšit individuální dovednosti, herní přehled i rozhodování, abys posunul svůj FACEIT ELO,
                Premier rating i matchmaking rank na vyšší úroveň.
              </p>
            </div>
            <form className="contact-form reveal" onSubmit={handleSubmit}>
              <label><span>Tvoje jméno</span><input type="text" name="name" autoComplete="name" placeholder="Jak tě mám oslovovat?" required /></label>
              <label><span>Co chceš zlepšit?</span><textarea name="message" rows="4" placeholder="Např. mapy, míření, herní rozhodování..." required /></label>
              <label><span>Aktuální hodnocení</span><input type="text" name="rank" placeholder="Např. Gold Nova II / 1500 ELO na FACEITu" /></label>
              <button className="button button-primary" type="submit">Připravit poptávku <span>↗</span></button>
              <p className="form-note" aria-live="polite">{formNote}</p>
            </form>
          </div>
        </section>
      </main>

      <section className="closing-banner" aria-label="CS2Lab — cesta k vyššímu ELO">
        <div className="closing-banner-image">
          <img
            src={closingBanner}
            alt="CS2 Lab: Turn mistakes into ELO. Zlepšení herního citu, přesnější míření, lepší rozhodování a vyšší rank. Kontaktuj skybaczz na Discordu."
            loading="lazy"
            decoding="async"
          />
          <span className="closing-banner-hint" aria-hidden="true">
            <span className="closing-banner-hint-label">Kliknout zde</span>
            <span className="closing-banner-hint-arrow">↓</span>
          </span>
          <a
            className="closing-banner-hotspot"
            href="https://discord.com/users/530873991485980685"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kontaktuj skybaczz na Discordu"
            title="Kontaktuj skybaczz na Discordu"
          />
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <a className="brand" href="#top" aria-label="Zpět nahoru"><span className="brand-name">CS2LAB</span></a>
          <p>Individuální koučování CS2</p>
          <div className="footer-links">
            <a href="/obchodni-podminky">Obchodní podmínky</a>
            <a href="#top">Zpět nahoru ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
