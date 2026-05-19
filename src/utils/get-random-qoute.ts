import { quotes } from "@/constant/data";

function getRandomQuote(): string {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

export default getRandomQuote;
