import Link from "next/link"

const Rules = () => {
  return (
    <main>
        <Link href="/" className="hover:underline block ml-10 mt-6">Back to the Home Page</Link>
        <h1 className="text-center text-4xl my-10">Rules of the Game</h1>
        <ol className="w-fit mx-auto">
            <li>1. Each player presses a button that randomly generates a number for each player 1 - 10.</li>
            <li>2. The player with the higher number scores.</li>
            <li>3. If the randomly generated numbers are the same, they press the button to randomly generate a number again.</li>
        </ol>
    </main>
  )
}

export default Rules