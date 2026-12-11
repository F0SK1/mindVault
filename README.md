# MindVault

MindVault és una aplicació de notes i tasques amb assistent d'IA. Aquest README
resumeix la feina feta durant la setmana 12 i indica com executar les
comprovacions principals del projecte.

## Setmana 12

### M06 — Proves i tipus

Es va eliminar temporalment el camp `tag` d'una nota d'exemple a
`frontend/src/App.tsx`. Les 14 proves originals van passar, però el typecheck va
detectar que la nota ja no complia el tipus `Note`. Això va mostrar la diferència
entre les comprovacions de comportament de les proves i les comprovacions
estàtiques dels tipus.

Després es van implementar `countByTag` i el component `NoteStats`, integrat a
l'aplicació, per mostrar el recompte de notes per etiqueta. La prova de M06
cobreix el recompte, l'ordre de les etiquetes i l'estat sense notes. En la
validació posterior, les 21 proves del frontend i el typecheck van passar.

### M07 — Estat del backend

Es va afegir `GET /health`, que executa `SELECT 1` amb la sessió de base de
dades. Retorna `200` quan la connexió funciona i `503` quan SQLAlchemy informa
que la base de dades no és accessible. Les proves cobreixen tots dos casos,
simulant la fallada de connexió sense apagar la base de dades.

La configuració CORS manté els orígens locals de desenvolupament i limita els
mètodes permesos a `GET`. La suite del backend ha passat: 10 proves.

### M09 — Anàlisi UX i competidora

`docs/UX_ANALISI.md` analitza TikTok amb el model IPO, les dimensions
d'usabilitat d'ISO 9241-11 i tres decisions de factors humans. La millora M09
afegeix una comparació amb YouTube Shorts i una conclusió amb principis
aplicables a MindVault. La prova de documents `millora12_m09.test.ts` comprova
les sis seccions, l'estructura de la taula comparativa i la conclusió; les tres
proves passen.

### Aprenentatge principal

Les proves i el typecheck detecten classes diferents de problemes. Una prova
d'un document pot comprovar-ne l'estructura, però no determinar si l'anàlisi UX
és encertada: això requereix valorar-ne el contingut.

## Estructura del projecte

- `docs/`: documentació i diari de la setmana 12.
- `frontend/`: aplicació React i proves amb Vitest.
- `backend/`: API FastAPI, accés a PostgreSQL i proves amb pytest.

## Comprovacions

Des de la carpeta `frontend/`:

```powershell
npm test
npm run typecheck
```

Per executar només la prova estructural de M09:

```powershell
npm test -- --run src/tests/millora12_m09.test.ts
```

Des de la carpeta `backend/`, amb l'entorn virtual del projecte activat:

```powershell
python -m pytest
```

El backend utilitza PostgreSQL. Per als detalls de l'experiment i les decisions
de revisió, consulta [docs/SETMANA_12.md](docs/SETMANA_12.md).
