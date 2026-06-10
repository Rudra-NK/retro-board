import { ThemeProvider } from "./components/theme-provider";
import TextFlippingBoardDemo from "./components/text-flipping-board-demo";
import { ThemeToggle } from "./components/theme-toggle";

export default function App() {
	return (
		<ThemeProvider>
			<div className="relative h-screen flex flex-col items-center justify-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 overflow-hidden font-sans transition-colors duration-300">
				{/* Background gradients */}
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.05),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(120,119,198,0.08),transparent_70%)] pointer-events-none transition-colors duration-300" />
				<div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-violet-500/5 dark:bg-violet-900/10 blur-[120px] pointer-events-none transition-colors duration-300" />
				<div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/5 dark:bg-indigo-900/10 blur-[120px] pointer-events-none transition-colors duration-300" />

				<main className="relative z-10 flex flex-col items-center justify-center w-full max-w-4xl px-6 py-20 text-center">
					{/* Heading */}
					<h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400 mb-12 transition-colors duration-300">
						Text Flipping Board
					</h1>

					{/* Showcase Area */}
					<div className="relative w-full rounded-2xl border border-neutral-200 bg-white/60 p-6 md:p-10 backdrop-blur-xl shadow-xl shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-900/50 dark:shadow-2xl dark:shadow-black/80 transition-all duration-300">
						{/* Floating Theme Toggle */}
						<div className="absolute top-6 right-6 z-50">
							<ThemeToggle />
						</div>
						<TextFlippingBoardDemo />
					</div>
				</main>
			</div>
		</ThemeProvider>
	);
}
