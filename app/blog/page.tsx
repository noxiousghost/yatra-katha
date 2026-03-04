import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
	title: "Blog",
	description: "Thoughts, stories, and ideas about web development.",
};

interface PageProps {
	searchParams: Promise<{ tag?: string }>;
}

export default async function BlogPage({ searchParams }: PageProps) {
	const { tag: activeTag } = await searchParams;
	const allPosts = getAllPosts();

	const allTags = Array.from(
		new Set(allPosts.flatMap((post) => post.tags || [])),
	).sort();

	const posts = activeTag
		? allPosts.filter((post) =>
				post.tags?.some(
					(t) => t.toLowerCase() === activeTag.toLowerCase(),
				),
			)
		: allPosts;

	return (
		<div className="bg-[#161616] min-h-screen">
			{/* ── Posts + Sidebar ─────────────────────────────── */}
			<div className="max-w-[1320px] mx-auto px-6 pt-40 pb-20">
				<div className="flex flex-col lg:flex-row gap-16">
					{/* Main posts — 8 cols */}
					<main className="lg:w-8/12">
						{activeTag && (
							<div className="flex items-center gap-3 mb-12">
								<span className="text-white/40 font-body text-sm">
									Filtered by:
								</span>
								<span className="px-4 py-1.5 text-xs font-body bg-[#DDF160]/10 text-[#DDF160] border border-[#DDF160]/30 rounded-full">
									{activeTag}
								</span>
								<Link
									href="/blog"
									className="text-white/30 hover:text-white text-xs font-body transition-colors ml-1"
								>
									✕ Clear
								</Link>
							</div>
						)}

						{posts.length === 0 && (
							<p className="text-white/40 py-16">
								No posts found{activeTag ? ` for tag "${activeTag}"` : ""} — add
								markdown files to <code>content/posts/</code>
							</p>
						)}

						{posts.map((post, index) => (
							<ScrollReveal
								key={post.slug}
								delay={index * 0.08}
								className="mb-20"
							>
								<article className="group">
									<Link href={`/blog/${post.slug}`}>
										<div className="blog-img-wrap h-[420px] mb-6 bg-[#1c1c1c]">
											{post.banner ? (
												<img
													src={post.banner}
													alt={post.title}
													className="w-full h-full object-cover"
												/>
											) : (
												<div className="w-full h-full bg-gradient-to-br from-[#1c1c1c] via-[#222] to-[#252525] flex items-center justify-center">
													<span className="font-display text-[8rem] font-bold text-white/[0.04]">
														{post.title.charAt(0)}
													</span>
												</div>
											)}
										</div>
									</Link>

									<div className="flex items-center gap-4 text-xs text-white/40 uppercase tracking-widest mb-4 font-body">
										<span className="text-[#DDF160]/70">·</span>
										<span>{post.tags?.[0] || "Development"}</span>
										<span className="opacity-40">·</span>
										<span>By {post.author || "Author"}</span>
									</div>

									<h2 className="font-display text-3xl font-bold text-white group-hover:text-[#DDF160] transition-colors duration-300 leading-tight mb-3">
										<Link href={`/blog/${post.slug}`}>{post.title}</Link>
									</h2>

									{post.excerpt && (
										<p className="text-white/50 font-body leading-relaxed text-lg">
											{post.excerpt}
										</p>
									)}
								</article>
							</ScrollReveal>
						))}
					</main>

					{/* Sidebar — 4 cols */}
					<aside className="lg:w-4/12">
						<ScrollReveal delay={0.15}>
							<div className="sticky top-28 space-y-10">
								{/* Search */}
								<div>
									<h6 className="sec-label mb-4">Search</h6>
									<div className="relative">
										<input
											type="text"
											placeholder="Search posts…"
											className="w-full bg-[#1c1c1c] border border-white/10 rounded-xl px-5 py-3 text-white placeholder-white/30 text-sm font-body outline-none focus:border-[#DDF160]/40 transition-colors"
										/>
										<span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 text-lg">
											⌕
										</span>
									</div>
								</div>

								{/* Recent posts */}
								<div>
									<h6 className="sec-label mb-6">Recent Posts</h6>
									<div className="space-y-5">
										{allPosts.slice(0, 4).map((post) => (
											<Link
												key={post.slug}
												href={`/blog/${post.slug}`}
												className="group flex items-start gap-3 text-white/60 hover:text-white transition-colors"
											>
												<span className="text-[#DDF160] mt-1 text-xs shrink-0">
													→
												</span>
												<span className="font-body text-sm leading-snug group-hover:text-[#DDF160] transition-colors">
													{post.title}
												</span>
											</Link>
										))}
									</div>
								</div>

								{/* Tags */}
								<div>
									<h6 className="sec-label mb-4">Tags</h6>
									<div className="flex flex-wrap gap-2">
										{allTags.map((tag) => {
											const isActive =
												activeTag?.toLowerCase() === tag.toLowerCase();
											return (
												<Link
													key={tag}
													href={isActive ? "/blog" : `/blog?tag=${encodeURIComponent(tag)}`}
													className={`px-4 py-2 text-xs font-body rounded-full transition-all ${
														isActive
															? "bg-[#DDF160] text-[#161616] border border-[#DDF160]"
															: "text-white/50 border border-white/10 hover:border-[#DDF160]/40 hover:text-[#DDF160]"
													}`}
												>
													{tag}
												</Link>
											);
										})}
									</div>
								</div>
							</div>
						</ScrollReveal>
					</aside>
				</div>
			</div>
		</div>
	);
}
