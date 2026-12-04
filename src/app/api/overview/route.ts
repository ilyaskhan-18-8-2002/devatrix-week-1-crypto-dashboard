
import { NextResponse } from "next/server";

interface CoinGeckoGlobalResponse {
  data: {
    total_market_cap: {
      usd: number;
    };
    market_cap_change_percentage_24h_usd: number;
    market_cap_percentage: {
      btc: number;
    };
  };
}

export async function GET() {
  try {
    // Get CoinGecko API key
    const apiKey = process.env.COINGECKO_API_KEY;

    if (!apiKey) {
      throw new Error("CoinGecko API key is missing.");
    }

    // Request global cryptocurrency statistics
    const response = await fetch(
      "https://api.coingecko.com/api/v3/global",
      {
        headers: {
          "x-cg-demo-api-key": apiKey,
        },
        next: {
          revalidate: 60,
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `CoinGecko API error: ${response.status}`
      );
    }

    const result: CoinGeckoGlobalResponse =
      await response.json();

    const data = result.data;

    // Return only the information needed by the dashboard
    return NextResponse.json({
      totalMarketCap: data.total_market_cap.usd,
      marketChange:
        data.market_cap_change_percentage_24h_usd,
      bitcoinDominance: data.market_cap_percentage.btc,
    });

  } catch (error) {
    console.error("Overview API Error:", error);

    return NextResponse.json(
      {
        error: "Unable to load global market statistics.",
      },
      { status: 500 }
    );
  }
}
