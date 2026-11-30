import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  Clock3,
  House,
  MapPin,
  Menu,
  ShieldCheck,
  Wrench,
  X,
  Zap,
  CircleCheck,
  Handshake,
  Quote,
} from "lucide-react";
import { siWhatsapp } from "simple-icons";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL, buildQuoteUrl, validateQuote, serviceNames } from "@/lib/whatsapp";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={siWhatsapp.path} />
    </svg>
  );
}
function ContactButton({
  children = "Solicitar orçamento",
  variant = "brand",
  className = "",
}: {
  children?: React.ReactNode;
  variant?: "brand" | "hero" | "glass" | "whatsapp";
  className?: string;
}) {
  return (
    <Button asChild variant={variant} className={className}>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {children}
      </a>
    </Button>
  );
}
const navigation = [
  ["inicio", "Início"],
  ["servicos", "Serviços"],
  ["sobre", "Sobre"],
  ["diferenciais", "Diferenciais"],
  ["contato", "Contato"],
];
const services = [
  {
    title: "Instalações elétricas",
    image: "instalacao-eletrica",
    text: "Instalação e adequação elétrica para diferentes necessidades.",
    category: "ELÉTRICA",
  },
  {
    title: "Manutenção elétrica",
    image: "manutencao-eletrica",
    text: "Identificação e correção de problemas nas instalações elétricas.",
    category: "ELÉTRICA",
  },
  {
    title: "Elétrica residencial e comercial",
    image: "eletrica-comercial",
    text: "Cuidado com a elétrica da sua casa, comércio ou ambiente de trabalho.",
    category: "ELÉTRICA",
  },
  {
    title: "Ar condicionado",
    image: "ar-condicionado",
    text: "Instalação de equipamentos split e inverter para o seu conforto.",
    category: "COMPLEMENTAR",
  },
  {
    title: "Portões eletrônicos",
    image: "portao-eletronico",
    text: "Instalação de motores e equipamentos para automatização de portões.",
    category: "COMPLEMENTAR",
  },
  {
    title: "Instalações complementares",
    image: "instalacoes-complementares",
    text: "Aquecedores a gás, coifas, chuveiros, torneiras elétricas e hidráulica complementar.",
    category: "COMPLEMENTAR",
  },
];
const questions = [
  [
    "Quais serviços a Elétrica Ville oferece?",
    "Instalações e manutenção elétrica, ar condicionado split e inverter, motores para portões, aquecedores a gás, coifas, chuveiros, torneiras elétricas e serviços hidráulicos complementares.",
  ],
  [
    "A empresa atende residências e estabelecimentos comerciais?",
    "Sim. A Elétrica Ville realiza serviços elétricos em ambientes residenciais, comerciais e industriais.",
  ],
  [
    "Como solicitar um orçamento?",
    "Preencha o formulário ou entre em contato pelo WhatsApp (47) 99932 9371. Conte o que você precisa para conversar sobre o orçamento.",
  ],
  [
    "A empresa realiza instalações de ar condicionado?",
    "Sim, realizamos instalação de equipamentos de ar condicionado split e inverter.",
  ],
  [
    "A Elétrica Ville atende em outras cidades além de Joinville?",
    "Entre em contato pelo WhatsApp para consultar a disponibilidade de atendimento na sua região.",
  ],
];
function QuoteForm() {
  const [error, setError] = useState<string | null>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const data = {
      name: String(values.get("name") ?? ""),
      phone: String(values.get("phone") ?? ""),
      service: String(values.get("service") ?? ""),
      message: String(values.get("message") ?? ""),
    };
    const validation = validateQuote(data);
    setError(validation);
    if (validation) return;
    window.open(buildQuoteUrl(data), "_blank", "noopener,noreferrer");
  }
  return (
    <form className="quote-form" onSubmit={submit}>
      <div className="form-heading">
        <span className="form-icon">
          <Zap size={20} />
        </span>
        <span>VAMOS CONVERSAR</span>
      </div>
      <h2>Solicite um orçamento</h2>
      <p>Conte o que você precisa e converse diretamente com a Elétrica Ville.</p>
      <label htmlFor="quote-name">
        Seu nome
        <input
          id="quote-name"
          name="name"
          autoComplete="name"
          placeholder="Como podemos chamar você?"
          required
          minLength={2}
        />
      </label>
      <label htmlFor="quote-phone">
        WhatsApp
        <input
          id="quote-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="(47) 99999-9999"
          required
        />
      </label>
      <label htmlFor="quote-service">
        Tipo de serviço
        <span className="select-wrap">
          <select id="quote-service" name="service" required defaultValue="">
            <option value="" disabled>
              Selecione o serviço
            </option>
            {serviceNames.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <ChevronDown size={16} />
        </span>
      </label>
      <label htmlFor="quote-message">
        Como podemos ajudar?
        <textarea
          id="quote-message"
          name="message"
          placeholder="Conte um pouco sobre o serviço..."
          required
          minLength={5}
          rows={3}
        />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" variant="brand" className="form-submit">
        <WhatsAppIcon />
        Enviar solicitação
        <ArrowUpRight size={17} />
      </Button>
      <span className="form-note">
        <ShieldCheck size={13} /> Atendimento direto pelo WhatsApp
      </span>
    </form>
  );
}
export function VilleSite() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <header className={`site-header ${scrolled || menuOpen ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <a href="#inicio" aria-label="Elétrica Ville — início" className="logo">
            <img
              src={`/images/logo-${scrolled || menuOpen ? "escuro" : "claro"}.png`}
              alt="Elétrica Ville — Instalações e manutenção"
              width={700}
              height={160}
            />
          </a>
          <nav className="desktop-nav" aria-label="Menu principal">
            {navigation.map(([id, title]) => (
              <a key={id} href={`#${id}`}>
                {title}
              </a>
            ))}
          </nav>
          <ContactButton
            variant={scrolled || menuOpen ? "brand" : "glass"}
            className="header-cta"
          />
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Menu celular">
            {navigation.map(([id, title]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {title}
                <ArrowUpRight size={18} />
              </a>
            ))}
            <ContactButton />
          </nav>
        )}
      </header>
      <main>
        <section id="inicio" className="hero">
          <img
            className="hero-photo"
            src="/images/eletrica-ville-hero.jpg"
            alt="Mãos de profissional realizando manutenção em um quadro de distribuição elétrica"
            width={1672}
            height={941}
            fetchPriority="high"
          />
          <div className="hero-overlay" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow hero-eyebrow">
                <span className="small-rule" />
                ELÉTRICA EM JOINVILLE, SC
              </span>
              <h1>
                Quando a instalação precisa funcionar,
                <br />
                <span>
                  conte com quem
                  <br className="desktop-break" /> faz bem feito.
                </span>
              </h1>
              <p>
                Serviços elétricos e instalações para sua casa ou empresa, com atenção aos detalhes,
                pontualidade e cuidado em cada etapa.
              </p>
              <div className="hero-actions">
                <ContactButton variant="hero" />
                <Button asChild variant="glass">
                  <a href="#servicos">
                    Conhecer serviços
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
              <div className="hero-trust">
                <span>
                  <CircleCheck /> Atendimento direto
                </span>
                <span>
                  <MapPin /> Joinville e região*
                </span>
              </div>
              <span className="region-note">*Consulte a disponibilidade para a sua região.</span>
            </div>
            <QuoteForm />
          </div>
          <div className="hero-bottom">
            <div className="container">
              <span>SEGURANÇA EM CADA CONEXÃO.</span>
              <span>RESIDENCIAL · COMERCIAL · INDUSTRIAL</span>
            </div>
          </div>
        </section>
        <section className="quick-section container" aria-label="Áreas de atuação">
          <div className="quick-grid">
            {[
              {
                icon: House,
                title: "Elétrica residencial",
                text: "Mais segurança para a sua casa.",
              },
              {
                icon: Building2,
                title: "Elétrica comercial",
                text: "Sua empresa em pleno funcionamento.",
              },
              {
                icon: Wrench,
                title: "Instalações e manutenção",
                text: "Cuidado do início ao acabamento.",
              },
            ].map((item, i) => (
              <a href="#servicos" className="quick-card" key={item.title}>
                <div className="quick-top">
                  <item.icon />
                  <span>0{i + 1}</span>
                </div>
                <h3>{item.title}</h3>
                <div className="quick-bottom">
                  <p>{item.text}</p>
                  <ArrowUpRight />
                </div>
              </a>
            ))}
          </div>
        </section>
        <section id="sobre" className="about-section section-space">
          <div className="container about-grid">
            <div className="about-images reveal">
              <img
                className="about-main"
                src="/images/analise-eletrica.jpg"
                alt="Profissional analisando uma instalação elétrica"
                loading="lazy"
                width={412}
                height={412}
              />
              <img
                className="about-secondary"
                src="/images/profissional-tablet.jpg"
                alt="Profissional de costas, com capacete e tablet, inspecionando instalações"
                loading="lazy"
                width={412}
                height={412}
              />
              <div className="image-label">
                <ShieldCheck />
                <span>
                  ATENÇÃO AOS DETALHES.
                  <br />
                  <strong>DO INÍCIO AO FIM.</strong>
                </span>
              </div>
              <small>Fotografias ilustrativas.</small>
            </div>
            <div className="about-copy reveal">
              <span className="eyebrow">SOBRE A ELÉTRICA VILLE</span>
              <h2>Qualidade no serviço começa com atenção aos detalhes.</h2>
              <p>
                A Elétrica Ville oferece serviços de instalação e manutenção elétrica, além de
                soluções complementares para residências e empresas.
              </p>
              <p>
                Cada atendimento começa entendendo a necessidade do cliente, para oferecer um
                serviço adequado ao que realmente precisa ser feito.
              </p>
              <div className="about-checks">
                <span>
                  <Check /> Instalações residenciais, comerciais e industriais
                </span>
                <span>
                  <Check /> Cuidado com a execução e o acabamento
                </span>
                <span>
                  <Check /> Contato direto, do orçamento ao serviço
                </span>
              </div>
              <ContactButton />
            </div>
          </div>
        </section>
        <section id="servicos" className="services-section section-space">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <span className="eyebrow">O QUE FAZEMOS</span>
                <h2>
                  Soluções para sua
                  <br />
                  casa ou empresa.
                </h2>
              </div>
              <p>
                Da instalação elétrica à instalação de equipamentos, encontre o serviço que você
                precisa.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-card reveal"
                  key={service.title}
                >
                  <div className="service-image">
                    <img
                      src={`/images/${service.image}.jpg`}
                      alt={service.title}
                      loading="lazy"
                      width={412}
                      height={412}
                    />
                    <span>{service.category}</span>
                  </div>
                  <div className="service-body">
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <span className="service-link">
                      <WhatsAppIcon />
                      Solicitar orçamento
                      <ArrowUpRight />
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <p className="photo-disclaimer">Imagens ilustrativas dos serviços.</p>
          </div>
        </section>
        <section className="feature-panels" aria-label="Soluções elétricas">
          {[
            {
              title: "Elétrica residencial",
              image: "eletrica-residencial",
              text: "Para cuidar do que importa: a segurança e o conforto da sua casa.",
            },
            {
              title: "Elétrica comercial",
              image: "eletrica-comercial",
              text: "Instalações que acompanham as necessidades do seu negócio.",
            },
            {
              title: "Instalações e manutenção",
              image: "instalacao-eletrica",
              text: "Da nova instalação à correção de problemas, atenção em cada detalhe.",
            },
          ].map((panel, i) => (
            <article className={`feature-panel panel-${i}`} key={panel.title}>
              <img
                src={`/images/${panel.image}.jpg`}
                alt={panel.title}
                loading="lazy"
                width={412}
                height={412}
              />
              <div className="panel-overlay" />
              <div className="panel-content">
                <span className="panel-number">0{i + 1} /</span>
                <h3>{panel.title}</h3>
                <p>{panel.text}</p>
                <ContactButton variant="glass">
                  Vamos conversar
                  <ArrowUpRight />
                </ContactButton>
              </div>
            </article>
          ))}
        </section>
        <section id="diferenciais" className="difference-section section-space">
          <div className="container">
            <div className="center-heading reveal">
              <span className="eyebrow">A DIFERENÇA ESTÁ NO CUIDADO</span>
              <h2>
                Um serviço bem executado
                <br />
                faz diferença.
              </h2>
            </div>
            <div className="difference-grid">
              {[
                {
                  icon: Clock3,
                  title: "Pontualidade",
                  text: "Compromisso com o atendimento e respeito ao seu tempo.",
                },
                {
                  icon: ShieldCheck,
                  title: "Qualidade na execução",
                  text: "Atenção aos detalhes e cuidado na realização de cada serviço.",
                },
                {
                  icon: Handshake,
                  title: "Atendimento direto",
                  text: "Contato para entender sua necessidade e orientar a solicitação.",
                },
                {
                  icon: CircleCheck,
                  title: "Preço justo",
                  text: "Uma proposta adequada ao serviço que você precisa.",
                },
              ].map((item) => (
                <div className="difference-item reveal" key={item.title}>
                  <item.icon />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="reviews-section section-space">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <span className="eyebrow">QUEM CONTRATA, RECOMENDA</span>
                <h2>
                  A satisfação de
                  <br />
                  quem já contratou.
                </h2>
              </div>
              <p>O cuidado com o serviço também aparece nas palavras dos clientes.</p>
            </div>
            <div className="reviews-grid">
              {[
                "Ótimo profissional pontualidade excelente preço justo.",
                "Serviço de qualidade e sempre pontual!",
                "Ótimo profissional ótimo atendimento melhor que encontrei sem dúvidas.",
              ].map((text) => (
                <figure className="review-card reveal" key={text}>
                  <Quote />
                  <blockquote>“{text}”</blockquote>
                  <figcaption>
                    <span className="review-line" />
                    Avaliação de cliente no Google
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section className="process-section section-space">
          <div className="container">
            <div className="center-heading reveal">
              <span className="eyebrow">SIMPLES, DO PRIMEIRO CONTATO</span>
              <h2>
                Seu orçamento começa
                <br />
                com uma conversa.
              </h2>
            </div>
            <div className="process-grid">
              {[
                { title: "Entre em contato", text: "Explique o serviço que precisa realizar." },
                {
                  title: "Apresente sua necessidade",
                  text: "Compartilhe as informações para entendermos melhor a solicitação.",
                },
                {
                  title: "Converse sobre o orçamento",
                  text: "O atendimento continua diretamente pelo WhatsApp.",
                },
              ].map((item, i) => (
                <div className="process-item reveal" key={item.title}>
                  <span>0{i + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="faq-section section-space">
          <div className="container faq-grid">
            <div className="reveal">
              <span className="eyebrow">TIRE SUAS DÚVIDAS</span>
              <h2>
                Antes de começar,
                <br />
                vamos esclarecer.
              </h2>
              <p>Não encontrou a resposta que precisa?</p>
              <ContactButton>Fale com a Elétrica Ville</ContactButton>
            </div>
            <div className="faq-list reveal">
              {questions.map(([question, answer], i) => (
                <div className={`faq-item ${openFaq === i ? "open" : ""}`} key={question}>
                  <Button
                    variant="ghost"
                    className="faq-trigger"
                    aria-expanded={openFaq === i}
                    aria-controls={`faq-answer-${i}`}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {question}
                    <ChevronDown />
                  </Button>
                  <div className="faq-answer" id={`faq-answer-${i}`} hidden={openFaq !== i}>
                    <p>{answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="contato" className="contact-section">
          <div className="container contact-grid">
            <div>
              <span className="eyebrow">PODE CONTAR COM A ELÉTRICA VILLE</span>
              <h2>
                Precisa de um serviço elétrico?
                <br />
                Vamos conversar.
              </h2>
              <p>Explique o que você precisa e solicite seu orçamento.</p>
            </div>
            <div className="contact-right">
              <ContactButton variant="hero">
                Falar pelo WhatsApp
                <ArrowUpRight />
              </ContactButton>
              <a className="contact-number" href="tel:+5547999329371">
                (47) 99932 9371
              </a>
              <span>
                <MapPin size={16} /> Joinville, Santa Catarina
              </span>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#inicio" className="logo">
              <img src="/images/logo-claro.png" alt="Elétrica Ville" width={700} height={160} />
            </a>
            <p>
              Instalações e manutenção elétrica.
              <br />
              Segurança e cuidado em cada conexão.
            </p>
            <span>
              <MapPin size={15} /> Joinville, Santa Catarina
            </span>
          </div>
          <div>
            <h3>Navegue</h3>
            {navigation.map(([id, title]) => (
              <a href={`#${id}`} key={id}>
                {title}
              </a>
            ))}
          </div>
          <div>
            <h3>Nossos serviços</h3>
            {serviceNames.map((name) => (
              <a href="#servicos" key={name}>
                {name}
              </a>
            ))}
          </div>
          <div>
            <h3>Vamos conversar</h3>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-whatsapp"
            >
              <WhatsAppIcon />
              (47) 99932 9371
            </a>
            <a href="tel:+5547999329371">
              Ligar para a Elétrica Ville
              <ArrowUpRight size={14} />
            </a>
            <p>
              Solicite seu orçamento
              <br />
              diretamente pelo WhatsApp.
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Elétrica Ville. Todos os direitos reservados.</span>
          <span>FEITO PARA CONECTAR.</span>
        </div>
      </footer>
      <Button asChild variant="whatsapp" size="icon" className="floating-whatsapp">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Elétrica Ville pelo WhatsApp"
          title="Falar pelo WhatsApp"
        >
          <WhatsAppIcon />
        </a>
      </Button>
    </>
  );
}
