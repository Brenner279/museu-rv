# Museu em VR 360°

Galeria educativa em 3D construída com Three.js. Inclui quatro obras ilustradas proceduralmente, placas de identificação, visita guiada, narração em português, seleção por olhar, navegação por teclado/toque e suporte WebXR em dispositivos compatíveis.

## Acessar

Depois da publicação pelo GitHub Pages:

https://brenner279.github.io/museu-rv/

## Executar localmente

O projeto deve ser servido por HTTP ou HTTPS. Não abra o HTML diretamente por `file://`, pois Service Worker e WebXR exigem contexto seguro.

```bash
python -m http.server 8000
```

Acesse http://localhost:8000.

## Controles

- Computador: arraste para olhar ao redor; use WASD ou as setas para caminhar.
- Celular/tablet: arraste para girar e use o botão de caminhada.
- Obras: clique em um quadro ou mantenha o retículo central sobre ele.
- Hotspots: mire nos círculos azuis do chão para deslocar-se.
- VR: use **Entrar VR** em navegador e equipamento compatíveis com WebXR, com o site publicado em HTTPS.

## Uso offline

O aplicativo utiliza Three.js local em `vendor/three.min.js` e um Service Worker que armazena o núcleo do projeto em cache. A primeira abertura deve ocorrer com internet para que o navegador baixe os arquivos e registre o Service Worker.

1. Abra o endereço do GitHub Pages com internet.
2. Aguarde o carregamento completo e o registro do Service Worker.
3. Recarregue a página e abra-a novamente.
4. Desative a internet e teste a galeria.

O cache offline depende de o navegador manter os dados do site. O CSS utilitário do Tailwind ainda é carregado pelo Play CDN e armazenado em cache na primeira visita; portanto, a primeira instalação visual completa requer conexão. Se a CDN não puder ser armazenada, a cena 3D e os estilos próprios continuam no HTML, mas parte da apresentação visual pode ficar sem os estilos utilitários.

## Compatibilidade VR

O modo imersivo usa WebXR `immersive-vr`. Sua disponibilidade depende do navegador, dispositivo/headset, permissões e HTTPS. Em dispositivos sem WebXR, o modo 3D convencional continua disponível. O modo VR usa a orientação da cabeça e seleção por olhar. A narração usa Web Speech API e depende de uma voz em português instalada no dispositivo.

## Obras e direitos de uso

As quatro imagens exibidas nesta versão são ilustrações procedurais desenhadas em Canvas, não reproduções fotográficas fiéis dos quadros originais. Os nomes, artistas e datas são apresentados como conteúdo educativo. Para uma exposição com reproduções fiéis, adicione arquivos de obras em domínio público ou com licença compatível, registre a origem e inclua-os no cache offline.

## Arquivos principais

- `index.html`: interface, cena 3D, navegação e narração.
- `vendor/three.min.js`: Three.js local.
- `service-worker.js`: cache offline versionado.
- `manifest.webmanifest`: configuração PWA.
- `icons/icon.svg`: ícone do aplicativo.

## Limitações conhecidas

- O modo VR só pode ser validado em um headset/navegador WebXR real; não é possível garantir compatibilidade universal por teste estático.
- A narração por voz depende das vozes fornecidas pelo sistema operacional/navegador.
- As pinturas ainda são representações procedurais; não devem ser apresentadas como imagens originais.
