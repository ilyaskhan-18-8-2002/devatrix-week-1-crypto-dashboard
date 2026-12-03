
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

export async function GET() {
  try {
    // Read the API key from our environment file
    const apiKey = process.env.COINGECKO_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "CoinGecko API key is missing." },
        { status: 500 }
      );
    }

    // CoinGecko market API URL
    const url =
      "https://api.coingecko.com/api/v3/coins/markets" +
      "?vs_currency=usd" +
      "&order=market_cap_desc" +
      "&per_page=10" +
      "&page=1" +
      "&sparkline=false" +
      "&price_change_percentage=24h";

    // Send request to CoinGecko
    const response = await fetch(url, {
      headers: {
        "x-cg-demo-api-key": apiKey,
      },
      next: {
        revalidate: 60,
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "Unable to fetch cryptocurrency data.",
          status: response.status,
        },
        { status: response.status }
      );
    }

    const data: CryptoCoin[] = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Crypto API Error:", error);

    return NextResponse.json(
      { error: "Something went wrong while fetching market data." },
      { status: 500 }
    );
  }
}
