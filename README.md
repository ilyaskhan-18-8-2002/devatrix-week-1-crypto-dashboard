# CoinPulse PK – Real-Time Crypto & Currency Market Dashboard

A real-time cryptocurrency dashboard built with **Next.js, React, TypeScript, and Tailwind CSS**. CoinPulse PK provides cryptocurrency market information, currency conversion, historical price charts, a personal watchlist, and a paper-trading portfolio.

## Features

### 1. Market Overview
- Total cryptocurrency market capitalization.
- 24-hour market change.
- Bitcoin market dominance.
- Dynamic market statistics.

### 2. Cryptocurrency Markets
- Live cryptocurrency prices.
- 24-hour price changes.
- Market capitalization.
- Cryptocurrency search by name or symbol.
- Sorting by market cap, price, and 24-hour change.
- USD and PKR currency display.

### 3. Currency Conversion
- USD to PKR exchange rate.
- Automatic price conversion.
- Exchange-rate information from ExchangeRate-API's open endpoint.

### 4. Historical Market Charts
- Cryptocurrency price history.
- 24-hour, 7-day, and 30-day chart periods.
- Interactive charts using Recharts.

### 5. Watchlist
- Add cryptocurrencies to your watchlist.
- Remove cryptocurrencies from your watchlist.
- Save watchlist data in browser local storage.
- Synchronize watchlist information with URL parameters.

### 6. Paper Trading Portfolio
- Practice buying and selling cryptocurrencies without real money.
- Record transaction quantities and prices.
- View current holdings.
- Calculate portfolio value.
- Track unrealized profit and loss.
- Save transaction history in browser local storage.

### 7. API Fallback and Offline Cache
- CoinGecko is the primary cryptocurrency data provider.
- CoinPaprika is used as a backup data provider.
- The dashboard saves the last successfully loaded market data in browser local storage.
- Previously saved market data can be displayed when the market API is unavailable.
- Data-source messages indicate whether the dashboard is using live, backup, or cached data.

## Technologies Used

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Responsive styling |
| Recharts | Market charts |
| CoinGecko API | Primary cryptocurrency data |
| CoinPaprika API | Backup cryptocurrency data |
| ExchangeRate-API | USD to PKR conversion |
| Browser Local Storage | Watchlist and portfolio persistence |
| Git and GitHub | Version control |

## Project Structure

```text
coinpulse-pk/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── crypto/
│   │   │   ├── overview/
│   │   │   ├── chart/
│   │   │   └── currency/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   └── components/
│       ├── layout/
│       ├── dashboard/
│       ├── charts/
│       ├── Watchlist/
│       └── portfolio/
│
├── public/
├── .env.local
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- A CoinGecko Demo API key

### 1. Clone the repository

```bash
git clone https://github.com/ilyaskhan-18-8-2002/devatrix-week-1-crypto-dashboard.git
```

### 2. Navigate to the project

```bash
cd coinpulse-pk
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root:

```env
COINGECKO_API_KEY=YOUR_COINGECKO_API_KEY
```

Replace the placeholder with your own CoinGecko Demo API key.

**Important:** Never publish your real API key or commit `.env.local` to GitHub.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Integrations

| API | Purpose |
|---|---|
| CoinGecko Markets API | Cryptocurrency market prices and statistics |
| CoinGecko Global API | Global cryptocurrency market overview |
| CoinGecko Market Chart API | Historical cryptocurrency prices |
| CoinPaprika API | Backup cryptocurrency market data |
| ExchangeRate-API | USD to PKR exchange rate |

## Data Storage

The application uses browser local storage for:

- Watchlist information.
- Paper-trading transactions.
- Previously loaded cryptocurrency market data.

This is a practice dashboard. Paper trading does not involve real money or actual cryptocurrency transactions.

## Error Handling and Caching

The application includes a fallback mechanism for cryptocurrency market data.

- If CoinGecko is unavailable, the application attempts to use CoinPaprika.
- If market APIs cannot provide data, previously saved market data can be displayed from browser local storage.
- The dashboard displays status messages to identify the current data source.

## Screenshots

Add screenshots of your completed dashboard here.

Suggested screenshots:

1. Market Overview
2. Cryptocurrency Markets
3. Search and Sorting
4. USD and PKR Conversion
5. Historical Market Charts
6. Watchlist
7. Paper Trading Portfolio

## Deployment

The application can be deployed using Vercel.

1. Push the project to GitHub.
2. Import the GitHub repository into Vercel.
3. Add `COINGECKO_API_KEY` under the Vercel project environment variables.
4. Deploy the application.
5. Open the generated deployment URL and test the dashboard.

## Developer

**Ilyas Khan**

Software Engineer | Next.js | React | TypeScript

## Internship Project

**Organization:** Devatrix Technologies  
**Project:** Week 1 – Real-Time Crypto & Currency Market Dashboard

## License

This project was developed as an internship learning project.



### 1. Dashboard Overview
![Dashboard Overview]

### 2. Cryptocurrency Markets


### 3. Market Charts


### 4. Watchlist


### 5. Paper Trading Portfolio


### 6. Cached Data / Offline Mode


