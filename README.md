# Museu em VR 360°

Galeria de arte educativa em 3D, construída com Three.js, com navegação por teclado, toque, seleção pelo olhar, narração em português e suporte experimental a WebXR.

## Acessar

Depois de publicar pelo GitHub Pages, abra:

https://brenner279.github.io/museu-rv/

## Executar localmente

O projeto precisa ser servido por HTTP/HTTPS (não abra o HTML diretamente por `file://`, pois Service Worker e WebXR exigem um contexto seguro).

Com Python instalado:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Controles

- Computador: arraste para olhar ao redor; use WASD ou as setas para caminhar.
- Celular/tablet: arraste o dedo para girar e use o botão de caminhada.
- Obras: clique em um quadro ou mantenha o retículo central sobre ele.
- Hotspots: mantenha o retículo sobre os círculos azuis para deslocar-se.
- VR: use o botão **Entrar VR** em um navegador e dispositivo compatíveis com WebXR, servidos por HTTPS.

## Uso offline

Na primeira abertura, conecte-se à internet e aguarde o carregamento completo e o registro do Service Worker. O aplicativo armazena o HTML, Three.js, ícone, manifesto e o script de estilos do Tailwind em cache. Depois disso, a galeria pode ser aberta novamente sem conexão, desde que o navegador não tenha apagado os dados do site.

Para preparar um Chromebook antes da feira:
1. Abra o endereço do GitHub Pages enquanto estiver conectado.
2. Aguarde alguns segundos e recarregue a página.
3. Abra novamente uma vez para confirmar o carregamento.
4. Desative a internet e teste a navegação.

## Compatibilidade WebXR

O modo VR depende de suporte a WebXR no navegador, hardware compatível, permissões e HTTPS. Em navegadores sem WebXR, o modo 3D convencional continua disponível. O modo VR usa seleção pelo olhar e apresenta a narração por voz; os painéis HTML de controle permanecem disponíveis no modo convencional. A narração depende da Web Speech API e de uma voz instalada no dispositivo; sem voz disponível, as legendas continuam sendo exibidas no modo convencional.

## Créditos e licenças

- Three.js r128: MIT License. O arquivo local em `vendor/three.min.js` conserva o cabeçalho de licença original.
- As pinturas exibidas nesta versão são ilustrações procedurais feitas em Canvas, e não fotografias ou arquivos digitais dos originais. Para uma exposição com reproduções fiéis, substitua-as por imagens de domínio público/licenciadas e inclua os arquivos no cache local. Para exposições públicas, verifique a procedência e as condições de uso de cada imagem.
