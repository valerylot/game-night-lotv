import Header from "@/components/Header";
import Scoreboard from "@/components/Scoreboard";
import Link from "next/link";

export default function Home() {
  console.log("Home page rendering");

  return (
    <main>
      <Link href="/rules" className="hover:underline block ml-10 mt-6">Rules of the Game</Link>
      <Header />
      <Scoreboard />
    </main>
  );
}
