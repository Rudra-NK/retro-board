import { useTheme } from "./theme-provider";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
	const { theme, toggleTheme } = useTheme();

	return (
		<button
			onClick={toggleTheme}
			className="relative flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white/80 text-neutral-800 shadow-sm transition-all hover:bg-neutral-50 hover:scale-105 active:scale-95 dark:border-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-200 dark:hover:bg-neutral-800 backdrop-blur-md cursor-pointer"
			aria-label="Toggle theme"
		>
			<div className="relative h-5 w-5">
				<Sun className={`absolute inset-0 h-5 w-5 transform transition-all duration-300 ${theme === "dark" ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
					}`} />
				<Moon className={`absolute inset-0 h-5 w-5 transform transition-all duration-300 ${theme === "dark" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
					}`} />
			</div>
		</button>
	);
}
