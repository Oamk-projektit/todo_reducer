# Todo List App

Todo-lista sovellus React Nativella ja TypeScriptillä.

## Toiminnallisuus
- ✅ Tehtävien lisääminen
- ✅ Tehtävien merkitseminen tehdyksi/tekemättömäksi (klikkaa riviä)
- ✅ Tietojen tallennus AsyncStorageen
- ✅ Komponenttipohjainen arkkitehtuuri

## Teknologiat
- React Native
- Expo
- TypeScript
- AsyncStorage

## Asennus ja käyttö

```bash
npm install
npm start
```

Paina `a` avataksesi Android-emulaattorissa tai `w` avataksesi web-selaimessa.

## Rakenne
- `App.tsx` - Pääkomponentti, state management ja AsyncStorage
- `components/TaskInput.tsx` - Tehtävän syöttökenttä
- `components/TaskList.tsx` - Tehtävälista (FlatList)
- `components/TaskItem.tsx` - Yksittäinen tehtävä
