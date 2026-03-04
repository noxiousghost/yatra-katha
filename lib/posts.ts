import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/posts");

export interface PostMetadata {
	title: string;
	date: string;
	excerpt: string;
	slug: string;
	author?: string;
	tags?: string[];
	banner?: string;
}

export interface Post extends PostMetadata {
	content: string;
}

export function getPostSlugs(): string[] {
	if (!fs.existsSync(postsDirectory)) {
		return [];
	}
	const files = fs.readdirSync(postsDirectory);
	return files
		.filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
		.map((file) => file.replace(/\.mdx?$/, ""));
}

export function getPostBySlug(slug: string): Post {
	const realSlug = slug.replace(/\.mdx?$/, "");
	const fullPath = path.join(postsDirectory, `${realSlug}.md`);
	const mdxPath = path.join(postsDirectory, `${realSlug}.mdx`);

	let fileContents: string;
	if (fs.existsSync(fullPath)) {
		fileContents = fs.readFileSync(fullPath, "utf8");
	} else if (fs.existsSync(mdxPath)) {
		fileContents = fs.readFileSync(mdxPath, "utf8");
	} else {
		throw new Error(`Post not found: ${slug}`);
	}

	const { data, content } = matter(fileContents);

	return {
		slug: realSlug,
		title: data.title || "",
		date: data.date || "",
		excerpt: data.excerpt || "",
		author: data.author,
		tags: data.tags || [],
		banner: data.banner,
		content,
	};
}

/**
 * Fuzzy match: checks if all characters in the query appear in order within the target.
 * Returns a score (lower is better) or -1 if no match.
 */
function fuzzyScore(target: string, query: string): number {
	const t = target.toLowerCase();
	const q = query.toLowerCase();
	let ti = 0;
	let score = 0;
	for (let qi = 0; qi < q.length; qi++) {
		const found = t.indexOf(q[qi], ti);
		if (found === -1) return -1;
		score += found - ti; // penalize gaps
		ti = found + 1;
	}
	return score;
}

export function searchPosts(
	posts: PostMetadata[],
	query: string,
): PostMetadata[] {
	const q = query.trim();
	if (!q) return posts;

	const scored = posts
		.map((post) => {
			const fields = [
				post.title,
				post.excerpt,
				post.author || "",
				...(post.tags || []),
			].join(" ");

			const score = fuzzyScore(fields, q);
			return { post, score };
		})
		.filter((item) => item.score !== -1)
		.sort((a, b) => a.score - b.score);

	return scored.map((item) => item.post);
}

export function getAllPosts(): PostMetadata[] {
	const slugs = getPostSlugs();
	const posts = slugs
		.map((slug) => {
			const post = getPostBySlug(slug);
			return {
				slug: post.slug,
				title: post.title,
				date: post.date,
				excerpt: post.excerpt,
				author: post.author,
				tags: post.tags,
				banner: post.banner,
			};
		})
		.sort((post1, post2) => (post1.date > post2.date ? -1 : 1));
	return posts;
}
