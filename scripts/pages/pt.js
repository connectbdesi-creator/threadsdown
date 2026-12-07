'use strict';

const { ALTERNATES } = require('../languages');

module.exports = {
  path: '/pt/',
  lang: 'pt',
  alternates: ALTERNATES,
  title: 'Baixar vídeos do Threads — Downloader de vídeos e fotos grátis | Threads Download',
  ogTitle: 'Baixar vídeos do Threads — Threads Download',
  description: 'Baixe vídeos, fotos e carrosséis de qualquer post público do Threads de graça. Sem cadastro, sem app e sem marca d\'água. Funciona no iPhone, Android e PC.',
  webApp: { name: 'Threads Download' },
  eyebrow: 'Grátis • Sem cadastro • Sem marca d\'água',
  h1: 'Baixar vídeos do Threads',
  subhead: 'Cole o link de qualquer post público do Threads e salve o vídeo, a foto ou o carrossel inteiro. Sem app e sem conta.',
  body: `
<h2>Como baixar um vídeo do Threads</h2>
<ol>
  <li>Abra o post no app do Threads, toque nos três pontos (⋯) ou no ícone de compartilhar e escolha <strong>Copiar link</strong>.</li>
  <li>Cole o link na caixa acima e toque em <strong>Buscar</strong>.</li>
  <li>Toque em <strong>Baixar MP4</strong> para vídeo, <strong>Baixar imagem</strong> para foto ou <strong>Baixar tudo (ZIP)</strong> para um post com vários itens.</li>
</ol>

<h2>O que dá para baixar?</h2>
<p>Vídeos, fotos únicas e carrosséis (várias fotos e vídeos em um post). Os arquivos chegam na qualidade original que o Threads guarda, sem recompressão e sem marca d'água. Posts só de texto não têm mídia para baixar.</p>

<h2>Onde os arquivos ficam salvos?</h2>
<ul>
  <li><strong>Android:</strong> o Chrome salva na pasta Download, e o vídeo aparece no Google Fotos ou na galeria em poucos segundos.</li>
  <li><strong>iPhone:</strong> o Safari salva no app Arquivos, pasta Downloads. Abra o vídeo, toque em Compartilhar e escolha <strong>Salvar Vídeo</strong> para levá-lo ao app Fotos.</li>
  <li><strong>Computador:</strong> na pasta de downloads do navegador.</li>
</ul>

<h2>É seguro?</h2>
<p>Sim. Não pedimos login e não guardamos seus downloads nem links. O arquivo vai direto dos servidores da Meta para o seu navegador. Usamos o Google Analytics só para contar visitas.</p>

<h2>Respeite os criadores</h2>
<p>Todo post pertence a quem o criou. Salvar para ver depois tudo bem, mas peça permissão antes de repostar ou usar para fins comerciais.</p>
`,
  faq: [
    ['Como baixar um vídeo do Threads?', 'Copie o link do post pelo menu de três pontos ou pelo ícone de compartilhar, cole nesta página, toque em Buscar e depois em Baixar MP4.'],
    ['O Threads Download é grátis?', 'Sim, totalmente grátis. Sem conta, sem app e sem marca d\'água nos arquivos baixados.'],
    ['Funciona no iPhone e no Android?', 'Sim. Funciona em qualquer navegador moderno, incluindo Safari no iPhone e Chrome no Android. Não precisa instalar nada.'],
    ['Os vídeos baixados têm som?', 'Sim, se o vídeo original tiver som. Você recebe o mesmo arquivo MP4 que o Threads entrega, com o áudio.'],
    ['Dá para baixar todas as fotos de um carrossel de uma vez?', 'Sim. Toque em Baixar tudo (ZIP) para receber todas as fotos e vídeos em um só arquivo. Também dá para baixar cada item separadamente.'],
    ['Por que meu vídeo do Threads não baixa?', 'Os motivos mais comuns: o post é privado ou foi apagado, você copiou o link de um perfil em vez de um post, ou a prévia ficou aberta tempo demais e o link expirou. Toque em Buscar de novo.'],
    ['Dá para baixar posts privados?', 'Não. Só posts públicos funcionam, porque os privados exigem login e nunca pedimos login.'],
    ['Existe limite de downloads?', 'Para evitar abuso, cada IP pode consultar 15 posts por minuto e baixar 10 arquivos a cada 10 minutos. O uso normal nunca chega a esse limite.']
  ]
};
