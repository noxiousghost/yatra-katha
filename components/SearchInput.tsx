"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function SearchInput() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [query, setQuery] = useState(searchParams.get("q") || "");
	const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

	useEffect(() => {
		setQuery(searchParams.get("q") || "");
	}, [searchParams]);

	function update(value: string) {
		setQuery(value);
		if (timerRef.current) clearTimeout(timerRef.current);
		timerRef.current = setTimeout(() => {
			const params = new URLSearchParams(searchParams.toString());
			if (value.trim()) {
				params.set("q", value.trim());
			} else {
				params.delete("q");
			}
			const qs = params.toString();
			router.push(qs ? `/blog?${qs}` : "/blog");
		}, 250);
	}

	return (
		<div className="relative">
			<input
				type="text"
				value={query}
				onChange={(e) => update(e.target.value)}
				placeholder="Search posts…"
				className="w-full bg-[#1c1c1c] border border-white/10 rounded-xl px-5 py-3 text-white placeholder-white/30 text-sm font-body outline-none focus:border-[#DDF160]/40 transition-colors"
			/>
			{query ? (
				<button
					type="button"
					onClick={() => update("")}
					className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white text-sm transition-colors"
				>
					✕
				</button>
			) : (
				<span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 text-lg">
					⌕
				</span>
			)}
		</div>
	);
}
