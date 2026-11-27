import React, { useState } from 'react';
import {
  ShieldAlert,
  HeartHandshake,
  Scale,
  PhoneCall,
  BookOpen,
  Menu,
  X,
  Check,
  Copy,
  ChevronDown,
  Users,
  AlertTriangle,
  Sparkles,
  ExternalLink
} from 'lucide-react';

const TEMAS = [
  {
    id: 'racismo',
    titulo: 'Combate ao Racismo',
    subtitulo: 'Equidade racial e enfrentamento ao preconceito estrutural',
    badge: 'Lei nº 7.716/1989 • Crime Inafiançável',
    resumo:
      'O racismo é um sistema de opressão que nega direitos, oportunidades e dignidade com base na raça, cor ou origem étnica. No Brasil, tanto o racismo quanto a injúria racial são crimes inafiançáveis e imprescritíveis.',
    comoIdentificar: [
      'Tratamento desigual ou abordagem suspeita em estabelecimentos comerciais e espaços públicos.',
      'Piadas, apelidos pejorativos ou desqualificação intelectual e estética de pessoas negras e indígenas.',
      'Barreira invisível em processos seletivos, promoções e cargos de liderança.',
      'Intolerância contra religiões de matriz africana.'
    ],
    comoCombater: [
      'Não se cale ao presenciar atos racistas: ofereça apoio imediato à vítima e disponha-se como testemunha.',
      'Registre provas (prints, vídeos, áudios, nomes de testemunhas e horários).',
      'Denuncie pelo Disque 100 ou diretamente em Delegacias Especializadas em Crimes Raciais.',
      'Promova letramento racial e valorize autores, artistas e profissionais negros.'
    ]
  },
  {
    id: 'transfobia',
    titulo: 'Combate à Transfobia',
    subtitulo: 'Respeito à identidade de gênero, nome social e dignidade trans',
    badge: 'Equiparada ao Crime de Racismo pelo STF',
    resumo:
      'A transfobia engloba o preconceito, a discriminação e a violência direcionados a pessoas travestis, transexuais e não-binárias. O Supremo Tribunal Federal (STF) enquadra a transfobia na Lei do Racismo.',
    comoIdentificar: [
      'Recusa proposital em utilizar o nome social e os pronomes com os quais a pessoa se identifica.',
      'Impedimento de acesso a banheiros, serviços de saúde, escolas ou vagas de emprego.',
      'Exposição vexatória, agressões verbais ou violência física em espaços públicos e privados.',
      'Patologização ou invalidação da identidade de gênero.'
    ],
    comoCombater: [
      'Respeite sempre o nome social e os pronomes escolhidos pela pessoa em qualquer ambiente.',
      'Apoie políticas de inclusão profissional e permanência escolar para pessoas trans e travestis.',
      'Denuncie casos de discriminação e violência no Disque 100 ou Ministério Público.',
      'Informe-se sobre os direitos garantidos pelo Decreto nº 8.727/2016 (uso do nome social).'
    ]
  },
  {
    id: 'misoginia',
    titulo: 'Combate à Misoginia',
    subtitulo: 'Enfrentamento ao ódio, violência e desigualdade contra mulheres',
    badge: 'Lei Maria da Penha • Lei nº 11.340/2006',
    resumo:
      'A misoginia é o desprezo, aversão ou violência direcionada às mulheres pelo simples fato de serem mulheres. Manifesta-se desde a desigualdade salarial e o assédio até a violência doméstica e o feminicídio.',
    comoIdentificar: [
      'Violência psicológica, moral, patrimonial, sexual ou física no ambiente doméstico ou público.',
      'Assédio moral e sexual no trabalho, além de interrupções constantes e desqualificação.',
      'Discursos de ódio online, perseguição digital e exposição não consensual de imagens íntimas.',
      'Culpar a vítima por agressões sofridas com base em suas roupas ou comportamento.'
    ],
    comoCombater: [
      'Ligue 180 (Central de Atendimento à Mulher) para orientação e denúncia anônima 24h.',
      'Acolha sem julgamentos: ouça a mulher e ajude-a a buscar a Rede de Atendimento e Casas da Mulher Brasileira.',
      'Combata comentários machistas e assédio nos ambientes corporativos e familiares.',
      'Divulgue medidas protetivas de urgência previstas na Lei Maria da Penha.'
    ]
  },
  {
    id: 'homofobia',
    titulo: 'Combate à Homofobia',
    subtitulo: 'Direito de amar, existir e ocupar todos os espaços com segurança',
    badge: 'Criminalizada • Equiparada ao Racismo (ADO 26)',
    resumo:
      'A homofobia e a lesbofobia são formas de preconceito, exclusão e violência contra pessoas homossexuais e bissexuais. A prática é crime no Brasil e viola os princípios constitucionais da dignidade humana.',
    comoIdentificar: [
      'Ofensas verbais, ameaças ou agressões motivadas pela orientação sexual.',
      'Recusa de atendimento em hotéis, restaurantes, hospitais ou espaços de lazer a casais do mesmo sexo.',
      'Demissão discriminatória ou ambiente hostil no trabalho e nas escolas.',
      'Discursos que associam orientações não-heterossexuais a doenças ou desvios morais.'
    ],
    comoCombater: [
      'Intervenha de forma segura ao notar hostilidade contra pessoas LGBTQIA+ em espaços públicos.',
      'Guarde evidências de ofensas virtuais ou presenciais e registre Boletim de Ocorrência.',
      'Utilize o Disque 100 para relatar violações de direitos humanos.',
      'Defenda a união estável, o casamento civil e o direito à adoção igualitária.'
    ]
  }
];

const CANAIS_AJUDA = [
  {
    numero: '100',
    nome: 'Disque Direitos Humanos',
    descricao: 'Denúncias de racismo, homofobia, transfobia e violações de direitos humanos. Gratuito, anônimo e 24h.',
    tag: 'Nacional • 24h'
  },
  {
    numero: '180',
    nome: 'Central de Atendimento à Mulher',
    descricao: 'Orientação sobre direitos, serviços da rede de apoio e denúncias de violência contra a mulher.',
    tag: 'Sigiloso • 24h'
  },
  {
    numero: '190',
    nome: 'Polícia Militar (Emergência)',
    descricao: 'Acionamento imediato em casos de agressão em andamento, ameaça grave ou risco imediato à vida.',
    tag: 'Urgência • 24h'
  },
  {
    numero: '188',
    nome: 'CVV — Centro de Valorização da Vida',
    descricao: 'Apoio emocional e prevenção do suicídio com sigilo total por telefone, chat ou e-mail.',
    tag: 'Acolhimento • 24h'
  }
];

const FAQS = [
  {
    pergunta: 'Como reunir provas válidas para denunciar crimes de ódio?',
    resposta:
      'Salve capturas de tela (prints) completas mostrando data, hora e URL ou perfil do agressor. Em casos presenciais, anote o local exato, horário, peça imagens de câmeras de segurança imediatamente e anote o contato de testemunhas.'
  },
  {
    pergunta: 'Racismo, homofobia e transfobia prescrevem com o tempo?',
    resposta:
      'Não. Por decisão do Supremo Tribunal Federal (STF), a homofobia e a transfobia foram equiparadas ao crime de racismo (Lei nº 7.716/89), tornando-se crimes inafiançáveis e imprescritíveis — ou seja, podem ser denunciados a qualquer tempo.'
  },
  {
    pergunta: 'Posso fazer uma denúncia sem me identificar?',
    resposta:
      'Sim. Tanto o Disque 100 quanto o Ligue 180 aceitam denúncias anônimas, garantindo o sigilo absoluto dos dados do denunciante durante toda a apuração.'
  },
  {
    pergunta: 'Como instituições e empresas podem atuar preventivamente?',
    resposta:
      'Implementando canais internos seguros de escuta e denúncia, criando comitês de diversidade com poder de decisão, oferecendo treinamentos periódicos obrigatórios e garantindo equidade salarial e de oportunidades.'
  }
];

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [temaSelecionado, setTemaSelecionado] = useState(null);
  const [numeroCopiado, setNumeroCopiado] = useState(null);
  const [faqAberta, setFaqAberta] = useState(0);

  const copiarNumero = (numero) => {
    navigator.clipboard.writeText(numero);
    setNumeroCopiado(numero);
    setTimeout(() => setNumeroCopiado(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-rose-500 shadow-lg shadow-indigo-500/20">
              <HeartHandshake className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="block text-lg font-bold tracking-tight text-white">
                Instituto Voz & Dignidade
              </span>
              <span className="block text-xs text-slate-400">
                Direitos Humanos e Equidade
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#missao" className="hover:text-white transition-colors">Nossa Missão</a>
            <a href="#eixos" className="hover:text-white transition-colors">Eixos de Atuação</a>
            <a href="#canais" className="hover:text-white transition-colors">Canais de Denúncia</a>
            <a href="#faq" className="hover:text-white transition-colors">Dúvidas</a>
            <a
              href="#canais"
              className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500 transition-colors"
            >
              Pedir Ajuda
            </a>
          </nav>

          <button
            onClick={() => setMenuAberto(!menuAberto)}
            className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 md:hidden"
            aria-label="Abrir menu"
          >
            {menuAberto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {menuAberto && (
          <div className="border-t border-slate-800 bg-slate-900 px-6 py-4 md:hidden space-y-3">
            <a href="#missao" onClick={() => setMenuAberto(false)} className="block py-2 text-slate-300 hover:text-white">
              Nossa Missão
            </a>
            <a href="#eixos" onClick={() => setMenuAberto(false)} className="block py-2 text-slate-300 hover:text-white">
              Eixos de Atuação
            </a>
            <a href="#canais" onClick={() => setMenuAberto(false)} className="block py-2 text-slate-300 hover:text-white">
              Canais de Denúncia
            </a>
            <a href="#faq" onClick={() => setMenuAberto(false)} className="block py-2 text-slate-300 hover:text-white">
              Dúvidas Frequentes
            </a>
          </div>
        )}
      </header>

      <section className="relative overflow-hidden border-b border-slate-800/80 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.16),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(244,63,94,0.12),transparent_50%)]" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Informação, Acolhimento e Justiça Social
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl leading-[1.12]">
              Nenhuma forma de ódio define quem somos.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300 sm:text-xl">
              Atuamos na educação, prevenção e orientação jurídica para enfrentar o{' '}
              <strong className="text-white">racismo</strong>, a{' '}
              <strong className="text-white">transfobia</strong>, a{' '}
              <strong className="text-white">misoginia</strong> e a{' '}
              <strong className="text-white">homofobia</strong>. Conheça seus direitos e saiba como agir.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#eixos"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 transition-all"
              >
                <BookOpen className="h-4 w-4" />
                Explorar Guias Temáticos
              </a>
              <a
                href="#canais"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:border-slate-600 hover:bg-slate-800 transition-all"
              >
                <PhoneCall className="h-4 w-4 text-rose-400" />
                Canais de Denúncia (24h)
              </a>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <Scale className="h-6 w-6 text-indigo-400 mb-3" />
              <h3 className="font-bold text-white">Amparo Legal</h3>
              <p className="mt-1 text-sm text-slate-400">
                Preconceito não é opinião. Conheça as leis brasileiras que criminalizam a discriminação e protegem vítimas.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <Users className="h-6 w-6 text-purple-400 mb-3" />
              <h3 className="font-bold text-white">Educação Antidiscriminatória</h3>
              <p className="mt-1 text-sm text-slate-400">
                Identificar comportamentos naturalizados é o primeiro passo para transformar escolas, empresas e comunidades.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <ShieldAlert className="h-6 w-6 text-rose-400 mb-3" />
              <h3 className="font-bold text-white">Rede de Proteção</h3>
              <p className="mt-1 text-sm text-slate-400">
                Acesso direto aos telefones oficiais e gratuitos para denúncias anônimas e acolhimento emergencial.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="missao" className="border-b border-slate-800/80 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                Quem Somos
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                Compromisso institucional com a dignidade humana
              </h2>
              <p className="mt-4 leading-relaxed text-slate-300">
                O <strong>Instituto Voz & Dignidade</strong> nasceu com o propósito de democratizar o acesso à informação sobre direitos fundamentais. Acreditamos que uma sociedade justa exige o enfrentamento direto às estruturas que marginalizam pessoas negras, mulheres, pessoas trans e a população LGBTQIA+.
              </p>
              <p className="mt-4 leading-relaxed text-slate-300">
                Nosso portal reúne orientações práticas sobre como reconhecer violências cotidianas, preservar provas e acionar os órgãos competentes com segurança.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-900/40 p-8">
              <blockquote className="border-l-4 border-indigo-500 pl-5 italic text-slate-200 text-lg leading-relaxed">
                "Todos os seres humanos nascem livres e iguais em dignidade e em direitos. Dotados de razão e de consciência, devem agir uns para com os outros em espírito de fraternidade."
              </blockquote>
              <p className="mt-4 pl-5 text-sm font-semibold text-slate-400">
                — Artigo 1º da Declaração Universal dos Direitos Humanos
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="eixos" className="border-b border-slate-800/80 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
              Conscientização e Ação
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Eixos Principais de Combate
            </h2>
            <p className="mt-3 text-slate-400">
              Clique em cada tema para abrir o guia completo sobre como identificar, prevenir e denunciar cada tipo de violação.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TEMAS.map((tema) => (
              <div
                key={tema.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-7 hover:border-indigo-500/50 hover:bg-slate-900 transition-all"
              >
                <div>
                  <span className="inline-block rounded-md bg-slate-800 px-3 py-1 text-xs font-semibold text-indigo-300">
                    {tema.badge}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {tema.titulo}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-400">
                    {tema.subtitulo}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {tema.resumo}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <button
                    onClick={() => setTemaSelecionado(tema)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    Ver guia: Como identificar e combater
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="canais" className="border-b border-slate-800/80 py-20 bg-slate-900/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-rose-400">
                Rede Oficial de Apoio
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                Canais Gratuitos de Denúncia e Acolhimento
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs text-amber-200">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
              Em caso de perigo imediato, ligue 190.
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CANAIS_AJUDA.map((canal) => (
              <div
                key={canal.numero}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950 p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black tracking-tight text-white">
                      {canal.numero}
                    </span>
                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                      {canal.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-bold text-slate-100">{canal.nome}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {canal.descricao}
                  </p>
                </div>

                <button
                  onClick={() => copiarNumero(canal.numero)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {numeroCopiado === canal.numero ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Número Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copiar {canal.numero}
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
              Orientação Prática
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Perguntas Frequentes
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const aberta = faqAberta === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden"
                >
                  <button
                    onClick={() => setFaqAberta(aberta ? null : idx)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left font-semibold text-white hover:bg-slate-900 transition-colors cursor-pointer"
                  >
                    <span>{item.pergunta}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                        aberta ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {aberta && (
                    <div className="border-t border-slate-800/80 px-6 py-4 text-sm leading-relaxed text-slate-300">
                      {item.resposta}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-950 py-12">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-indigo-400" />
            <span className="font-semibold text-slate-200">Instituto Voz & Dignidade</span>
          </div>
          <p className="text-center sm:text-right">
            Portal educativo e institucional de promoção aos Direitos Humanos.
          </p>
        </div>
      </footer>

      {temaSelecionado && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setTemaSelecionado(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-md bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300">
                  {temaSelecionado.badge}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-white">
                  {temaSelecionado.titulo}
                </h3>
              </div>
              <button
                onClick={() => setTemaSelecionado(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                aria-label="Fechar janela"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {temaSelecionado.resumo}
            </p>

            <div className="mt-6 space-y-6">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
                <h4 className="font-bold text-rose-300 text-sm uppercase tracking-wider">
                  Como Identificar
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                  {temaSelecionado.comoIdentificar.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
                <h4 className="font-bold text-emerald-300 text-sm uppercase tracking-wider">
                  Como Combater e Agir
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                  {temaSelecionado.comoCombater.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <button
                onClick={() => setTemaSelecionado(null)}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors cursor-pointer"
              >
                Fechar Guia
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}