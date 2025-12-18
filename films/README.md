# Getting Started with Create React App

Աշխատացնելու համար պիտի անեք՝

```sh
npm install
npm install -D tailwindcss@3
npx tailwindcss init
```

Այնուհետև ստեղծված tailwind.config.js ֆայլում փոխարինեք հետևյալ կոդային հատվածը

```js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Ապա տերմինալում աշխատացնելով հետևյալ հրամանը դուք կաշխատացնեք պրոեկտը
```sh
npm run start
```