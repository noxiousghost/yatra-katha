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

export function searchPosts(
	posts: PostMetadata[],
	query: string,
): PostMetadata[] {
	const q = query.trim().toLowerCase();
	if (!q) return posts;

	const words = q.split(/\s+/).filter(Boolean);

	return posts.filter((post) => {
		const haystack = [
			post.title,
			post.excerpt,
			post.author || "",
			...(post.tags || []),
		]
			.join(" ")
			.toLowerCase();

		return words.every((word) => haystack.includes(word));
	});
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
