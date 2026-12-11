# Anàlisi UX — TikTok

## 1. Context
TikTok és una aplicació de vídeo curt orientada a persones que consumeixen entreteniment personalitzat i també creen o comparteixen vídeos. La faig servir cada dia per descobrir temes breus, seguir creadors i desar vídeos que vull tornar a veure.

## 2. Model IPO
| Entrada | Procés | Sortida |
|---|---|---|
| Fer deslitzar el dit verticalment a la pàgina `Per a tu` | TikTok selecciona i mostra un vídeo nou mentre segueix registrant el desplaçament i les interaccions | Apareix un altre vídeo a pantalla completa amb el seu autor i controls |
| Escriure una paraula o frase a la barra de cerca i prémer cerca | L'aplicació envia la consulta i combina resultats de vídeos, comptes i sons | Es mostra una pàgina de resultats que permet filtrar i obrir cada element |
| Prémer l'icona de guardar al vídeo i seleccionar una col·lecció | TikTok associa el vídeo a la col·lecció triada i confirma l'acció | El botó queda marcat i el vídeo apareix dins de la col·lecció |

## 3. Usabilitat segons ISO 9241-11
| Dimensió | Nota (1-5) | Justificació (un fet observable) |
|---|---|---|
| Eficàcia | 4 | Permet completar accions bàsiques com buscar, reproduir i desar un vídeo sense haver de sortir de l'aplicació. |
| Eficiència | 5 | El desplaçament vertical passa directament d'un vídeo al següent i les accions principals són accessibles durant la reproducció sense navegar per menús. |
| Satisfacció | 4 | Les animacions del missatge «Desat» i el canvi visual dels botons indiquen clarament que la interacció ha tingut èxit. |

## 4. Tres decisions de factors humans
- **Retroacció immediata:** Quan es prem el botó de guardar, el botó canvia d'estat i apareix un missatge de confirmació. Això mostra el resultat de l'acció i redueix el dubte sobre si el vídeo s'ha desat.
- **Mínim càrrec cognitiu:** Les accions habituals són representades amb icones i ubicades al costat del vídeo actiu. Això permet identificar les opcions sense haver de cercar-les en cap menú general.
- **Descobriment progressiu:** Els filtres i categories avançats apareixen quan s'inicia una cerca i no saturen la pàgina principal. Això manté l'acció principal simple i deixa les opcions menys freqüents disponibles quan són necessàries.

## 5. Què en prendré per a MindVault
1. Mostrar una confirmació visual immediata quan l'usuari crea, edita o desa una nota.
2. Posar les accions principals de cada nota, com editar i desar, visibles dins de la pròpia vista sense obligar a obrir menús secundaris.
3. Utilitzar un formulari de cerca simple i mostrar filtres avançats només quan l'usuari els sol·licita.

## 6. Comparació amb YouTube Shorts
| Criteri | TikTok | YouTube Shorts |
|---|---|---|
| Eficàcia (una tasca concreta) | Permet cercar i reproduir un vídeo curt complet sense sortir de la pàgina de resultats. | Permet cercar i reproduir Shorts sense sortir de YouTube, però sovint mostra també vídeos llargs entre els resultats. |
| Eficiència (la mateixa tasca: quants passos?) | Desa un vídeo amb un toc i permet triar una col·lecció en un segon pas. | Desa un Short als marcadors des del menú de compartir, normalment en dos o més passos. |
| Satisfacció (un fet observable) | El botó passa a estat marcat i mostra confirmació immediata després de desar. | El missatge «Afegit a la llista» confirma l'acció després que l'usuari l'afegeixi a una llista. |
| Un factor humà (visibilitat de l'estat) | L'estat desat es veu al botó marcat i en la confirmació visible sobre el vídeo. | L'estat desat es comunica mitjançant el menú i el nom de la llista que conté el Short. |

**Conclusió:** TikTok guanya en eficiència perquè desa amb menys passos i ofereix una confirmació més immediata, mentre YouTube Shorts guanya en integració perquè comparteix dades i llistes amb altres vídeos de YouTube. Per a MindVault prendré la confirmació visible i les accions curtes de TikTok, però mantindré l'accés a col·leccions i llistes organitzades.
