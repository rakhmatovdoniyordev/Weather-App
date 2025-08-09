# Weather Forecast App

ReactJS yordamida yaratilgan ob-havo prognozi ko‘rsatadigan web ilova.
Ilova foydalanuvchining joriy joylashuviga asoslangan ob-havo ma’lumotlarini, shahar qidiruvini va 5 kunlik prognozni taqdim etadi.


---

##  Xususiyatlar
-  Foydalanuvchi joylashuviga asoslangan ob-havo ma’lumoti
-  Shahar nomi orqali qidirish
-  5 kunlik prognoz
-  Light/Dark mode (theme switcher)
-  LocalStorage orqali sozlamalarni saqlash
-  Responsive dizayn (mobil va desktop)
-  Framer Motion orqali animatsiyalar

---

##  Ishlatilgan texnologiyalar
- **ReactJS**
- **@tanstack/react-query** — API ma’lumotlarini olish va cache qilish
- **Axios** — HTTP so‘rovlar
- **TailwindCSS** — UI styli
- **Framer Motion** — animatsiyalar
- **OpenWeatherMap API** — ob-havo ma’lumotlari

---

##  O‘rnatish

1. Repository’ni klon qiling:
   ```bash
   git clone https://github.com/username/weather-forecast-app.git

2. Loyihaga kiring:
    cd weather-forecast-app

3. Kutubxonalarni o‘rnating:
    npm install

4. Loyihani ishga tushiring:
    npm run dev





# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```
