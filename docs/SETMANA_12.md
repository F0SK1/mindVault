# Setmana 12

## Experiment (M06)
- Què he fet:
  Vaig treure temporalment `tag: 'disseny'` de la tercera nota d'exemple a
  `frontend/src/App.tsx` i vaig executar les proves i el typecheck.
- Què esperava:
  Les proves continuarien passant perquè comprovaven la renderització i no
  llegien directament aquesta etiqueta; el typecheck detectaria que el valor
  ja no compleix el tipus `Note`.
- Què ha passat (copia l'error):
  Les 14 proves originals van passar, però el typecheck va informar:
  `Type '{ id: number; title: string; content: string; tag: "disseny"; }' is
  missing the required property 'tag' ...` després d'eliminar l'etiqueta.
- Per què:
  Les proves i el typecheck vigilen coses diferents: les proves confirmen
  comportaments renderitzats, mentre el typecheck comprova que les dades
  compleixen el contracte TypeScript.

## Revisions amb la IA
| Mòdul | Què em proposa la IA | Què he fet (aplicat o descartat) | Per què |
|---|---|---|---|
| M06 | Crear `NoteStats` i `countByTag` per fer passar la prova que comptava les etiquetes i afegir-los al resum de l'aplicació. | Ho he aplicat: s'han creat `frontend/src/utils/stats.ts` i `frontend/src/components/NoteStats.tsx`, i s'han integrat a `App.tsx`. | Completa el comportament exigit i permet provar el comptatge, l'ordre i l'estat buit. |
| M07 | Revisar CORS, les sessions de base de dades i els models sense introduir canvis mèrits ni ampliar la validació. | He aplicat una configuració CORS limitada als mètodes i origins necessaris. He descartat inicialitzar l'esquema a l'arrencada i ampliar regles sense especificacions. | CORS ha de ser mínim i segur; l'esquema i les validacions depenen de necessitats funcionals i preparació explícita de les proves. |
| M09 (Prompt M09-2) | Revisar l'anàlisi segons les cinc seccions, els fets observables, les decisions humanes diferents i les accions concretes per a MindVault. | Ho he aplicat comprovant el document i afegint la comparació amb YouTube Shorts; no he reescrit les conclusions del document. | La revisió assegura criteris verificables i una comparació útil sense substituir l'anàlisi que havia produït amb les dades observables. |
