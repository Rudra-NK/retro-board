import React, { useState, useEffect, useCallback } from "react";
import { TextFlippingBoard } from "./ui/text-flipping-board";

const MESSAGES = [
	"ALL THE MONEY TOGETHER \nCANT BUY A MOMENT \n- TONY STARK",
	"I AM \n IRON MAN",
	"LADIES AND GENTLEMEN \nWELCOME \nTO THE HEIST",
	"ATTENTION PLEASE \nMONEY HEIST SEASON 6 \nIS COMING",
	"TONY STARK \nWAS ABLE TO \nBUILD THIS IN A CAVE \nWITH A BOX OF SCRAPS",
	"I \nHAVE A PLAN \nATTACK.",
	"I AM \nGROOT",
	"I AM \nSTRANGER"

];

export default function TextFlippingBoardDemo() {
	const [msgIdx, setMsgIdx] = useState(0);

	const next = useCallback(
		() => setMsgIdx((i) => (i + 1) % MESSAGES.length),
		[],
	);

	useEffect(() => {
		const id = setInterval(next, 6000);
		return () => clearInterval(id);
	}, [next]);

	return (
		<div className="flex w-full flex-col items-center justify-center gap-8 py-20">
			<TextFlippingBoard text={MESSAGES[msgIdx]} />
		</div>
	);
}
