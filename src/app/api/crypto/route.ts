
import { NextResponse } from "next/server";

interface CryptoCoin {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  market_cap: number;
  price_change_percentage_24h: number | null;
  market_cap_rank: number;
}

interface CoinPaprikaCoin {
  id: string;
  name: string;
  symbol: string;
  rank: number;
  quotes: {
    USD: {
      price: number;
      market_cap: number;
      percent_change_24h: number | null;
    };
  };
}

async function getCoinPaprikaData(): Promise<CryptoCoin[]> {
  const response = await fetch(
    "https://api.coinpaprika.com/v1/tickers?quotes=USD&limit=10",
    {
      next: {
        revalidate: 60,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`CoinPaprika error: ${response.status}`);
  }

  const data: CoinPaprikaCoin[] = await response.json();

  return data.map((coin) => ({
    id: coin.id,
    name: coin.name,
    symbol: coin.symbol.toLowerCase(),
    image: `https://static.coinpaprika.com/coin/${coin.id}/logo.png`,
    current_price: coin.quotes.USD.price,
    market_cap: coin.quotes.USD.market_cap,
    price_change_percentage_24h:
      coin.quotes.USD.percent_change_24h,
    market_cap_rank: coin.rank,
  }));
}

export async function GET() {
  // First, try CoinGecko (primary API).
  try {
    const apiKey = process.env.COINGECKO_API_KEY;

    if (apiKey) {
      const url =
        "https://api.coingecko.com/api/v3/coins/markets" +
        "?vs_currency=usd" +
        "&order=market_cap_desc" +
        "&per_page=10" +
        "&page=1" +
        "&sparkline=false" +
        "&price_change_percentage=24h";

      const response = await fetch(url, {
        headers: {
          "x-cg-demo-api-key": apiKey,
        },
        next: {
          revalidate: 60,
        },
      });

      if (response.ok) {
        const data: CryptoCoin[] = await response.json();

        console.log("Crypto data source: CoinGecko");
return NextResponse.json(data, {
  headers: {
    "X-Data-Source": "CoinGecko",
  },
});
      }

      console.warn(
        `CoinGecko failed with status ${response.status}. Trying CoinPaprika...`
      );
    } else {
      console.warn("CoinGecko API key missing. Trying CoinPaprika...");
    }
  } catch (error) {
    console.error("CoinGecko request failed:", error);
  }

  // If CoinGecko fails, try CoinPaprika (backup API).
  try {
    const data = await getCoinPaprikaData();

    console.log("Crypto data source: CoinPaprika");

    return NextResponse.json(data, {
  headers: {
    "X-Data-Source": "CoinPaprika",
  },
});
  } catch (error) {
    console.error("Both crypto APIs failed:", error);

    return NextResponse.json(
      {
        error: "Both CoinGecko and CoinPaprika APIs are unavailable.",
      },
      { status: 503 }
    );
  }
}
