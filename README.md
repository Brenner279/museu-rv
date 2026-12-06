# HoloTech Voice — Sistema Solar

Aplicação educacional para o projetor de reflexão Pepper's Ghost, construído com caixa de papelão, acetato transparente e um celular.

## Recursos

- Sistema Solar animado e fichas informativas dos oito planetas e do Sol.
- Reconhecimento de voz local com Vosk WebAssembly.
- Modelo Vosk Small Portuguese 0.3.
- Comandos de voz processados no aparelho, sem envio de áudio a servidores de reconhecimento.
- Modo de projeção, controles táteis e PWA.

## Preparação offline (uma vez, com internet)

1. Abra https://brenner279.github.io/museu-rv/ no Chrome Android.
2. Aguarde o carregamento e a ativação do Service Worker.
3. Toque em **Preparar voz offline · 32 MB**.
4. Aguarde o download e a inicialização do modelo de português (aprox. 32,5 MB).
5. Permita o acesso ao microfone.
6. Com o modelo preparado, ative o modo avião e teste os comandos.

O modelo é armazenado no Cache Storage do navegador e carregado novamente a partir do cache em visitas futuras. A biblioteca Vosk também é armazenada pelo Service Worker. Se os dados do site forem apagados, será necessário baixar novamente os recursos.

## Comandos

- Mostrar Sol
- Mostrar Mercúrio, Vênus, Terra, Marte
- Mostrar Júpiter, Saturno, Urano, Netuno
- Mostrar Sistema Solar
- Próximo planeta
- Pausar animação
- Continuar animação
- Voltar ao início
- Sair da projeção

Fale frases curtas e aguarde o resultado. O modelo compacto pode confundir palavras em ambientes ruidosos; a precisão precisa ser testada no aparelho e no local da exposição.

## Limitações e requisitos

- Microfone exige HTTPS ou localhost e autorização do usuário.
- O primeiro download do modelo exige internet e cerca de 32,5 MB.
- Após o preparo, a inferência é executada localmente por WebAssembly.
- A confirmação final de funcionamento offline depende de teste real em modo avião no celular utilizado.
- O protótipo utiliza Web Audio API e ScriptProcessorNode para encaminhar o áudio ao Vosk.

## Créditos e licenças

- Vosk-Browser: https://github.com/lichess-org/vosk-browser — Apache-2.0.
- Modelo Vosk Small Portuguese 0.3: Alpha Cephei Inc., Apache-2.0.
- Modelos oficiais: https://alphacephei.com/vosk/models
- Cópia compactada do modelo utilizada pelo exemplo público do Vosk-Browser: https://github.com/lichess-org/vosk-browser/tree/master/examples/react/public/models

## Caixa física (medidas iniciais)

- Caixa: 22 cm largura × 18 cm profundidade × 14 cm altura.
- Acetato: aproximadamente 20 × 12 cm, em suporte removível.
- Testar inclinação entre 40° e 50° antes de fixar.
- Celular na parte superior, tela voltada para a lâmina refletora.
- Não obstruir o microfone do aparelho.

As medidas são preliminares e devem ser ajustadas conforme o celular e a geometria real da caixa.
