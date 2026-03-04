"use client";

import { useEffect, useRef } from "react";

export default function ParallaxBanner({
	src,
	alt,
}: { src: string; alt: string }) {
	const imgRef = useRef<HTMLImageElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const img = imgRef.current;
		const container = containerRef.current;
		if (!img || !container) return;

		function onScroll() {
			const rect = container!.getBoundingClientRect();
			const windowH = window.innerHeight;
			const visible =
				rect.top < windowH && rect.bottom > 0;
			if (!visible) return;

			const progress =
				(windowH - rect.top) / (windowH + rect.height);
			const offset = (progress - 0.5) * 80;
			img!.style.transform = `translateY(${offset}px) scale(1.15)`;
		}

		window.addEventListener("scroll", onScroll, { passive: true });
		onScroll();

		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<div
			ref={containerRef}
			className="overflow-hidden rounded-[60px] h-[420px] md:h-[560px] bg-[#1c1c1c]"
		>
			<img
				ref={imgRef}
				src={src}
				alt={alt}
				className="w-full h-full object-cover will-change-transform"
				style={{ transform: "translateY(0) scale(1.15)" }}
			/>
		</div>
	);
}
