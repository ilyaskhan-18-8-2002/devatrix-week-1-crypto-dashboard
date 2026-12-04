
import { NextResponse } from "next/server";

interface ExchangeRateResponse {
  result: string;
  base_code: string;
  rates: {
    PKR: number;
  };
}

export async function GET() {
  try {
    const response = await fetch(
      "https://open.er-api.com/v6/latest/USD",
      {
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`ExchangeRate API error: ${response.status}`);
    }

    const data: ExchangeRateResponse = await response.json();

    if (
      data.result !== "success" ||
      data.base_code !== "USD" ||
      !Number.isFinite(data.rates?.PKR)
    ) {
      throw new Error("Invalid exchange rate response.");
    }

    return NextResponse.json({
      base: "USD",
      currency: "PKR",
      rate: data.rates.PKR,
    });
  } catch (error) {
    console.error("Currency API Error:", error);

    return NextResponse.json(
      { error: "Unable to load USD to PKR exchange rate." },
      { status: 500 }
    );
  }
}
