import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Clock3, Heart, Leaf, Sparkles } from 'lucide-react';

const PRECO = '6.999 Kz';
const CHECKOUT_URL = '';
const VSL_1 = '2h9ejmb5g6';
const VSL_2 = 's3sjiyzmfk';

const questions = [
  {
    id: 'focus',
    eyebrow: 'O teu ponto de partida',
    title: 'O que gostarias de melhorar na tua rotina?',
    subtitle: 'Escolhe as opções que fazem mais sentido para ti.',
    type: 'multi',
    options: ['Ter refeições mais organizadas', 'Ter mais energia no dia a dia', 'Beber água com mais regularidade', 'Dormir melhor', 'Movimentar-me mais', 'Cuidar melhor de mim']
  },
  {
    id: 'day',
    eyebrow: 'O teu dia',
    title: 'Como é normalmente o teu dia?',
    subtitle: 'Escolhe a opção mais próxima da tua realidade.',
    type: 'single',
    options: ['Passo grande parte do dia sentado', 'Estou muitas horas de pé', 'Tenho um dia fisicamente activo', 'Cuido da casa ou da família', 'A minha rotina muda bastante']
  },
  {
    id: 'meals',
    eyebrow: 'Alimentação',
    title: 'Como costuma ser a tua rotina de refeições?',
    type: 'single',
    options: ['Tenho horários relativamente certos', 'Às vezes salto refeições', 'Como em horários muito diferentes', 'Depende muito do trabalho ou dos estudos']
  },
  {
    id: 'food',
    eyebrow: 'Pequenos hábitos',
    title: 'Com que frequência incluis frutas e vegetais nas refeições?',
    type: 'single',
    options: ['Todos ou quase todos os dias', 'Algumas vezes por semana', 'De vez em quando', 'Quero começar a incluir mais']
  },
  {
    id: 'water',
    eyebrow: 'Hidratação',
    title: 'Lembras-te de beber água ao longo do dia?',
    type: 'single',
    options: ['Sim, com regularidade', 'Às vezes esqueço-me', 'Só quando sinto sede', 'Gostava de criar esse hábito']
  },
  {
    id: 'sleep',
    eyebrow: 'Descanso',
    title: 'Como avalias o teu descanso?',
    type: 'single',
    options: ['Tenho uma rotina de sono regular', 'Durmo a horas diferentes', 'Nem sempre descanso o suficiente', 'Quero melhorar a minha rotina nocturna']
  },
  {
    id: 'movement',
    eyebrow: 'Movimento',
    title: 'Que lugar o movimento ocupa na tua semana?',
    type: 'single',
    options: ['Caminho ou movimento-me quase todos os dias', 'Faço alguma actividade durante a semana', 'Movimento-me pouco neste momento', 'Quero encontrar uma forma simples de começar']
  },
  {
    id: 'barrier',
    eyebrow: 'O que te dificulta?',
    title: 'O que torna mais difícil manter hábitos consistentes?',
    type: 'multi',
    options: ['Falta de tempo', 'Rotina de trabalho ou estudos', 'Não saber por onde começar', 'Organização das refeições', 'Falta de motivação', 'Orçamento limitado']
  },
  {
    id: 'fruit',
    eyebrow: 'Alimentos do dia a dia',
    title: 'Que alimentos costumas ter disponíveis em casa?',
    subtitle: 'Podes escolher mais do que um.',
    type: 'multi',
    options: ['Banana', 'Laranja', 'Manga', 'Ananás', 'Mamão', 'Tomate', 'Couve', 'Outros alimentos da época']
  }
];

const generalTips = [
  'Organiza uma rotina simples de refeições, respeitando a tua fome e as tuas necessidades.',
  'Mantém água acessível durante o dia e cria lembretes que funcionem para ti.',
  'Escolhe momentos agradáveis para caminhar ou fazer movimentos de que gostes.',
];

function App() {
  const [step, setStep] = useState(-1);
  const [name, setName] = useState('');
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);

  const total = questions.length + 1;
  const progress = step < 0 ? 0 : Math.min(100, Math.round(((step + 1) / total) * 100));
  const current = questions[step - 1];

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => {
      setLoading(false);
      setStep(questions.length + 1);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [loading]);

  const firstName = name.trim().split(/\s+/)[0] || 'Olá';

  const toggle = (option) => {
    setSelected((old) => old.includes(option) ? old.filter((x) => x !== option) : [...old, option]);
  };

  const continueFromQuestion = () => {
    if (!current || selected.length === 0) return;
    setAnswers((old) => ({ ...old, [current.id]: current.type === 'multi' ? selected : selected[0] }));
    setSelected([]);
    setStep((s) => s + 1);
  };

  const chooseSingle = (option) => {
    setAnswers((old) => ({ ...old, [current.id]: option }));
    setSelected([]);
    setStep((s) => s + 1);
  };

  const goBack = () => {
    if (loading) return;
    if (step > 0) {
      setStep((s) => s - 1);
      const previous = questions[step - 2];
      setSelected(previous?.type === 'multi' ? (answers[previous.id] || []) : []);
    }
  };

  const habits = useMemo(() => {
    const tips = [...generalTips];
    if (answers.sleep?.includes('horas diferentes') || answers.sleep?.includes('descanso')) {
      tips[0] = 'Experimenta criar um horário de descanso que seja realista para a tua rotina.';
    }
    if (answers.water?.includes('esqueço') || answers.water?.includes('começar')) {
      tips[1] = 'Deixa uma garrafa de água num local visível para te lembrares de beber ao longo do dia.';
    }
    if (answers.movement?.includes('pouco') || answers.movement?.includes('começar')) {
      tips[2] = 'Começa por incluir pequenas pausas de movimento que sejam confortáveis e adequadas ao teu dia.';
    }
    return tips;
  }, [answers]);

  const openCheckout = () => {
    if (CHECKOUT_URL) window.location.href = CHECKOUT_URL;
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand"><span className="brand-mark"><Leaf size={18} /></span><span>oi connect</span></div>
        <span className="top-note"><Clock3 size={14} /> 1 minuto</span>
      </header>

      {step >= 0 && step <= questions.length && (
        <div className="progress-wrap" aria-label={`Progresso: ${progress}%`}>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
          <span>{progress}%</span>
        </div>
      )}

      <section className="content">
        {step === -1 && (
          <div className="intro screen-enter">
            <div className="hero-icon"><Heart size={34} strokeWidth={1.8} /></div>
            <span className="eyebrow">UM NOVO COMEÇO, AO TEU RITMO</span>
            <h1>Pequenos hábitos. Mais <em>equilíbrio</em> no teu dia a dia.</h1>
            <p className="lead">Responde a algumas perguntas e descobre ideias simples para construíres uma rotina mais equilibrada, um dia de cada vez.</p>
            <div className="trust-row"><span><CheckCircle2 size={16} /> Simples e prático</span><span><CheckCircle2 size={16} /> Sem julgamentos</span></div>
            <button className="primary-btn" onClick={() => setStep(0)}>Começar <ArrowRight size={19} /></button>
            <p className="fine-print">Leva cerca de 1 minuto. As respostas ficam nesta experiência.</p>
          </div>
        )}

        {step === 0 && (
          <div className="question-screen screen-enter">
            <img className="quiz-hero-image" src={`${import.meta.env.BASE_URL}oi-connect-hero.svg`} alt="Ilustração roxa inspirada num jardim japonês, com bebida de frutos e flores" />
            <span className="eyebrow">ANTES DE COMEÇARMOS</span>
            <h1>Como te podemos chamar?</h1>
            <p className="lead">Vamos usar o teu nome para tornar a experiência mais próxima.</p>
            <label className="input-label" htmlFor="name">O teu nome</label>
            <input id="name" className="name-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Escreve o teu nome" autoComplete="given-name" />
            <button className="primary-btn" disabled={!name.trim()} onClick={() => setStep(1)}>Continuar <ArrowRight size={19} /></button>
          </div>
        )}

        {step >= 1 && step <= questions.length && current && (
          <div className="question-screen screen-enter" key={current.id}>
            {step === 1 && <img className="quiz-hero-image question-hero" src={`${import.meta.env.BASE_URL}oi-connect-hero.svg`} alt="Jardim japonês em tons roxos com bebida de frutos e flores" />}
            <span className="eyebrow">{current.eyebrow}</span>
            <h1>{step === 1 ? `${firstName}, ${current.title.charAt(0).toLowerCase() + current.title.slice(1)}` : current.title}</h1>
            {current.subtitle && <p className="lead">{current.subtitle}</p>}
            <div className="options-list">
              {current.options.map((option) => {
                const isSelected = current.type === 'multi' ? selected.includes(option) : selected[0] === option;
                return (
                  <button className={`option-btn ${isSelected ? 'selected' : ''}`} key={option} onClick={() => current.type === 'multi' ? toggle(option) : chooseSingle(option)}>
                    <span>{option}</span><span className="option-indicator">{isSelected && <Check size={16} />}</span>
                  </button>
                );
              })}
            </div>
            {current.type === 'multi' && <button className="primary-btn" disabled={selected.length === 0} onClick={continueFromQuestion}>Continuar <ArrowRight size={19} /></button>}
            <p className="fine-print">{current.type === 'multi' ? 'Podes escolher várias opções.' : 'Escolhe a opção que melhor representa a tua realidade.'}</p>
          </div>
        )}

        {step === questions.length + 1 && (
          <div className="result-screen screen-enter">
            <div className="result-icon"><Sparkles size={30} /></div>
            <span className="eyebrow">A TUA REFLEXÃO INICIAL</span>
            <h1>{firstName}, cada pequeno passo conta.</h1>
            <p className="lead">Com base nas tuas respostas, aqui ficam três ideias gerais para começares a organizar uma rotina mais equilibrada.</p>
            <div className="tips-list">
              {habits.map((tip, index) => <div className="tip-card" key={tip}><span>{String(index + 1).padStart(2, '0')}</span><p>{tip}</p></div>)}
            </div>
            <p className="disclaimer">Estas são sugestões gerais de bem-estar, não uma avaliação médica nem um plano de tratamento. Adapta os hábitos às tuas necessidades e procura orientação profissional quando necessário.</p>
            <button className="primary-btn" onClick={() => setStep(questions.length + 2)}>Ver apresentação <ArrowRight size={19} /></button>
          </div>
        )}

        {step === questions.length + 2 && (
          <div className="video-screen screen-enter">
            <span className="eyebrow">OI CONNECT · APRESENTAÇÃO 1/2</span>
            <h1>Pequenos hábitos, ao teu ritmo.</h1>
            <p className="lead">Conhece a proposta e a abordagem do guia.</p>
            <div className="wistia-frame"><iframe src={`https://fast.wistia.net/embed/iframe/${VSL_1}?seo=false&videoFoam=true`} title="Mini VSL 1" allow="autoplay; fullscreen" allowFullScreen /></div>
            <button className="primary-btn" onClick={() => setStep(questions.length + 3)}>Continuar <ArrowRight size={19} /></button>
          </div>
        )}

        {step === questions.length + 3 && (
          <div className="video-screen screen-enter">
            <span className="eyebrow">OI CONNECT · APRESENTAÇÃO 2/2</span>
            <h1>Constrói uma rotina mais equilibrada.</h1>
            <p className="lead">Vê a segunda parte da apresentação antes de conheceres o guia.</p>
            <div className="wistia-frame"><iframe src={`https://fast.wistia.net/embed/iframe/${VSL_2}?seo=false&videoFoam=true`} title="Mini VSL 2" allow="autoplay; fullscreen" allowFullScreen /></div>
            <button className="primary-btn" onClick={() => setStep(questions.length + 4)}>Conhecer o guia <ArrowRight size={19} /></button>
          </div>
        )}

        {step === questions.length + 4 && (
          <div className="offer-screen screen-enter">
            <div className="offer-art"><div className="offer-circle"><Leaf size={42} /></div><span className="floating-leaf leaf-one">✦</span><span className="floating-leaf leaf-two">✧</span></div>
            <span className="eyebrow">OI CONNECT · GUIA DIGITAL</span>
            <h1>{firstName}, organiza os teus próximos 30 dias.</h1>
            <p className="lead">Um guia prático para te ajudar a criar uma rotina com mais intenção, sem complicações nem promessas milagrosas.</p>
            <div className="included">
              <h2>O que vais encontrar</h2>
              {['Ideias simples para organizar refeições', 'Sugestões para criar o hábito de beber água', 'Propostas de movimento leve e adaptável', 'Lista de organização semanal'].map((item) => <div className="included-row" key={item}><CheckCircle2 size={18} />{item}</div>)}
            </div>
            <div className="price-card"><span>ACESSO AO GUIA DIGITAL</span><strong>{PRECO}</strong><small>Pagamento único</small></div>
            <button className="primary-btn" onClick={openCheckout} disabled={!CHECKOUT_URL}>Quero conhecer o guia <ArrowRight size={19} /></button>
            {!CHECKOUT_URL && <p className="fine-print">O checkout será activado quando o endereço de pagamento estiver configurado.</p>}
            <p className="disclaimer">Conteúdo educativo e geral. Não substitui aconselhamento médico, nutricional ou psicológico. Não promete resultados específicos.</p>
          </div>
        )}


      </section>

      {step > 0 && step <= questions.length && (
        <button className="back-btn" onClick={goBack}><ArrowLeft size={16} /> Voltar</button>
      )}
      <footer className="footer">OI CONNECT <span>•</span> CUIDA DA TUA ROTINA, UM DIA DE CADA VEZ</footer>
    </main>
  );
}

export default App;