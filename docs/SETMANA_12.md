# Setmana 12

## Experiment: les proves i els tipus vigilen coses diferents

Vaig treure temporalment `tag: 'disseny'` de la tercera nota d'exemple a
`frontend/src/App.tsx`.

- **Què esperava:** les 14 proves existents continuarien passant perquè cap
  comprova les etiquetes de les notes de l'`App`; el typecheck fallaria perquè
  `Note` requereix el camp `tag`.
- **Què ha passat:** les cinc suites originals han passat (14 proves). En el
  typecheck, he obtingut l'error esperat: falta `tag` al valor assignat a
  `Note`.
- **Incidència addicional:** `npm test` també descobreix
  `frontend/src/tests/millora12_m06.test.tsx`, que no es podia executar perquè
  importa `NoteStats` i `countByTag` des de mòduls inexistents
  (`frontend/src/components/NoteStats` i `frontend/src/utils/stats`). Per això,
  l'execució completa no acaba correctament, tot i que les 14 proves originals
  passen.

Vaig tornar a afegir `tag: 'disseny'`. El typecheck ja no informa de l'error
`tag`, però encara falla pels dos mòduls inexistents que importa la prova
addicional. Per tant, no puc afirmar que `npm run typecheck` estigui net en
l'estat actual del projecte. No he modificat ni eliminat aquesta prova ni he
creat els mòduls que li falten.

**Conclusió:** les proves comproven el comportament renderitzat que especifiquen;
el typecheck comprova també que les dades compleixin els tipus de TypeScript.
Que les 14 proves originals passin no garanteix que totes les dades siguin
tipus-correctes.

### Resolució de la incidència

S'han creat `frontend/src/utils/stats.ts` i
`frontend/src/components/NoteStats.tsx`, i s'ha integrat el resum per etiqueta
a `frontend/src/App.tsx`. La prova `millora12_m06.test.tsx` ara cobreix el
comptatge, l'ordre de les etiquetes i l'estat buit.

## Revisions amb IA i decisions

### Frontend React i TypeScript

Vaig demanar una revisió general de `frontend/src/`. No s'hi van trobar
incidències ni canvis necessaris, així que no vaig aplicar ni descartar cap
proposta de codi. Vaig mantenir l'etiqueta obligatòria `disseny` a la tercera
nota.

### Backend: `database.py`, `models.py` i `main.py`

Vaig demanar una revisió d'errors i riscos de seguretat, inclòs CORS. Els tres
fitxers indicats no existeixen a `backend/`, de manera que la revisió no es va
poder fer i no hi ha propostes verificables per aplicar o descartar. No vaig
canviar cap fitxer del backend.
