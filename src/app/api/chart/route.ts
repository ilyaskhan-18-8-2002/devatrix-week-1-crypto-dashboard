
import { NextRequest, NextResponse } from "next/server";

interface ChartData {
  prices: [number, number][];
}

export async function GET(request: NextRequest) {
  try {
    const apiKey = process.env.COINGECKO_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "CoinGecko API key is missing." },
        { status: 500 }
      );
    }

    const searchParams = request.nextUrl.searchParams;

    const coinId = searchParams.get("coin") || "bitcoin";
    const days = searchParams.get("days") || "1";

    const allowedDays = ["1", "7", "30"];

    if (!allowedDays.includes(days)) {
      return NextResponse.json(
        { error: "Invalid chart period." },
        { status: 400 }
      );
    }

    const url =
      `https://api.coingecko.com/api/v3/coins/${encodeURIComponent(coinId)}/market_chart` +
      `?vs_currency=usd&days=${days}`;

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
        { error: "Unable to fetch historical price data." },
        { status: response.status }
      );
    }

    const data: ChartData = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Chart API Error:", error);

    return NextResponse.json(
      { error: "Something went wrong while loading chart data." },
      { status: 500 }
    );
  }
}
