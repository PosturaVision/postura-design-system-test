# 🎨 Design System - React + TypeScript + CSS Modules

Questo design system è una collezione di componenti UI riutilizzabili, costruiti in **React** con **TypeScript**, **CSS Modules** e **design tokens** per garantire coerenza visiva e manutenibilità nel tempo.

---

## 📁 Struttura del progetto

```txt

design-system/
├── tokens/
│   └── tokens.css               # Design tokens globali (colori, spaziature, font, ecc.)
└── components/
└── Button/
├── Button.tsx           # Componente React tipizzato
└── Button.module.css    # Stili scoped con varianti

```

---

## ✨ Tecnologie e scelte architetturali

### ✅ React + TypeScript
- Garantisce componenti **fortemente tipizzati** e facilmente manutenibili.
- Facilita l’autocompletamento e la documentazione nei tool di sviluppo.

### ✅ CSS Modules
- Permette di **scopare gli stili localmente** per ciascun componente.
- Previene collisioni tra classi CSS.
- Supporta la creazione di **varianti** (es. `primary`, `ghost`, `sm`, `md`, ecc.) con semplicità.

### ✅ Design Tokens con CSS Custom Properties
- Tutti i valori fondamentali (colori, spaziature, font, ecc.) sono centralizzati in `tokens.css`.
- Facilitano il theming e la coerenza visiva su tutta l’interfaccia.
- Supportano facilmente light/dark theme con `:root[data-theme="dark"]`.

---

## 🚀 Uso del componente `Button`

```tsx
import { Button } from '@ds/components/Button/Button';

<Button variant="primary" size="md">Clicca qui</Button>
```

### Props disponibili

| Prop       | Tipo         | Default     | Descrizione                                 |             |                                       |
| ---------- | ------------ | ----------- | ------------------------------------------- | ----------- | ------------------------------------- |
| `variant`  | \`'primary'  | 'secondary' | 'ghost'\`                                   | `'primary'` | Controlla lo stile visivo del bottone |
| `size`     | \`'sm'       | 'md'        | 'lg'\`                                      | `'md'`      | Controlla le dimensioni e il padding  |
| `disabled` | `boolean`    | `false`     | Disabilita il bottone e ne riduce l'opacità |             |                                       |
| `onClick`  | `() => void` | `-`         | Callback chiamata al click                  |             |                                       |

---

## ✅ Pro e motivazioni delle scelte

* 🔒 **Isolamento CSS** con CSS Modules → niente classi globali, alta manutenibilità.
* 🎯 **Design token centralizzati** → coerenza visiva, theming semplice.
* 🔧 **TSX-only** → chiaro, tipizzato, perfetto per documentazione e librerie UI.
* 🧩 **Facile da integrare** con Storybook, testing (Jest/RTL), e build system modulari (es. Rollup, tsup).

---

## 📦 Futuri sviluppi

* [ ] Theming dark/light via `data-theme`
* [ ] Esportazione su NPM / consumo come pacchetto
* [ ] Integrazione con Storybook per documentazione visiva
* [ ] Altri componenti (`Input`, `Card`, `Typography`, ecc.)

---

## 👨‍💻 Requisiti tecnici

* React 18+
* TypeScript 4.5+
* CSS Modules abilitato nel tuo bundler (Webpack, Vite, ecc.)
* Libreria `clsx` per la gestione delle classi dinamiche

---

## Tokens.css
Come aggiornare i token di base del design system (non farlo a mano):

```sh
npm install -g style-dictionary --save-dev
cd src/design-system/tokens
style-dictionary build --config config.json
```


## Regole per creare un componente

### Componenti e Responsabilità Singola
Ogni componente:

* Ha uno scopo specifico e singolo.
* È riutilizzabile.
* È privo di logica di business.
* Espone solo props controllate e predittive.
* Non forzare uno stile inline se può essere delegato a una classe.
* Mantieni l'API del componente semplice.
* Esporre prop solo quando serve; evitare over-configurabilità (es. gap, align, variant > ok; color, background, borderRadius > NO).
* Le personalizzazioni avanzate vanno delegate a classi extra via className.


### Naming e Convenzioni

* I nomi dei componenti seguono il formato PascalCase (Box, Button, TextField).
* Le props sono semanticamente chiare
* Le classi CSS sono astratte, costruite con nomi sistematici (es: justify-start, gap-sm), e fanno uso di token:
```css
.gap-sm {
  gap: var(--space-sm);
}
```


### Import ed Esportazione

```ts
// import
export { Box } from './Box';
```

```ts
// Il design system si importa con:
import { Box } from '@/ds';
```

### Tipizzazione stretta
* Evita any, preferisci tipi espliciti e precisi.
* Usa React.ComponentPropsWithoutRef<'button'> per ottenere automaticamente le prop native del tag.


## Quando ha senso usare hook nel design system
Nel contesto di un design system, gli hook vanno usati solo per astrarre logiche di UI, come ad esempio:

Gestione dello stato visivo/temporaneo (es: useToggle, useDisclosure)

Composizione comportamentale (es: useFocusTrap, useOutsideClick)

Sincronizzazione con il DOM (es: useScrollLock, useResizeObserver)

Supporto all’accessibilità (es: useAriaProps, useKeyboardNavigation)

🔧 Esempi leciti di hook nel design system:

````ts
Copia
Modifica
// useDisclosure.ts
export function useDisclosure(initial = false) {
  const [isOpen, setIsOpen] = useState(initial);
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen((prev) => !prev);
  return { isOpen, open, close, toggle };
}
````

👉 Usato da un componente tipo Modal o Accordion, ma senza sapere cosa mostra.

❌ Cosa NON deve finire negli hook del design system
Gli hook del DS non devono conoscere né gestire:

Logica di dominio/business (es: login, pagamento, ruoli utente, flussi custom)

Dati specifici dell’app (es: utenti, ordini, prodotti)

Chiamate API dirette (es: useFetchProduct(), useSubmitOrder())

State sharing globale dell’app (es: Redux, Zustand, ecc.)


## TODO


- Componente: ['UploadCard'](https://www.figma.com/design/rTIGbVarXHayl7Xu2EMceN/Components---Web?node-id=69-44852&m=dev)