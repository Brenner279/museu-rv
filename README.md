# HoloTech Voice — Sistema Solar

Aplicação educacional para o projetor de reflexão tipo Pepper's Ghost construído com caixa de papelão, acetato transparente e um celular.

## O que já está incluído

- Tela espacial com o Sol e os oito planetas em órbitas animadas.
- Ficha informativa de cada planeta.
- Comandos de voz em português quando o navegador oferece a API SpeechRecognition.
- Comandos de teste pela tela.
- Modo de projeção que esconde os controles.
- PWA com cache dos arquivos do aplicativo para abrir sem conexão depois da primeira visita.

## Comandos

- “Mostrar Sol”
- “Mostrar Mercúrio”, “Mostrar Vênus”, “Mostrar Terra”, “Mostrar Marte”
- “Mostrar Júpiter”, “Mostrar Saturno”, “Mostrar Urano”, “Mostrar Netuno”
- “Mostrar Sistema Solar”
- “Próximo planeta”
- “Pausar animação”
- “Continuar animação”
- “Voltar ao início”

## Limitação atual: reconhecimento de voz offline

O conteúdo visual é local e pode ser armazenado pelo PWA. **O reconhecimento de voz desta versão usa SpeechRecognition do navegador e não está garantido offline.** Em alguns aparelhos Android, o serviço de fala do sistema aceita pacotes de idioma offline; em outros casos ele pode exigir internet. A permissão do microfone também exige HTTPS ou localhost.

Para cumprir offline de forma independente do serviço Google/Android, a próxima etapa é empacotar o Vosk em WebAssembly com o modelo português. O modelo pequeno de português listado pelo projeto Vosk tem aproximadamente 31 MB. Será necessário integrar e testar a biblioteca WASM, o modelo e o processamento local de áudio no aparelho antes de anunciar voz offline como concluída.

Referências técnicas:
- Vosk Browser: https://github.com/lichess-org/vosk-browser
- Modelos Vosk: https://alphacephei.com/vosk/models
- Modelo português pequeno: `vosk-model-small-pt-0.3`

## Publicação

O repositório está preparado para GitHub Pages usando a branch `main` e a pasta raiz (`/`). Depois que o GitHub Pages publicar o novo commit, acesse:

https://brenner279.github.io/museu-rv/

No primeiro acesso, abra com internet para instalar o cache do PWA. Depois, teste o carregamento em modo avião. O microfone deve ser validado separadamente; cache offline do site não significa reconhecimento de voz offline.

## Estrutura física (protótipo inicial)

Medidas de referência para iniciar os testes:
- Caixa: 22 cm de largura × 18 cm de profundidade × 14 cm de altura.
- Acetato: começar com uma peça de aproximadamente 20 × 12 cm.
- Ajustar a inclinação do acetato em um suporte removível, testando entre 40° e 50°.
- Celular na parte superior, com a tela voltada para a lâmina refletora.
- Deixar passagem livre para o microfone do celular e evitar que a borda da caixa o tampe.

As dimensões são preliminares. A posição final da lâmina depende do tamanho da tela, do ângulo da imagem e da geometria real da caixa. Faça o teste óptico antes de fixar o acetato de forma permanente.
