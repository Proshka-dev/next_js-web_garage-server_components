import { IPost } from "@/shared/types/api.types";

export default async function getPosts(): Promise<IPost[]> {
	const postsData = await fetch(`https://jsonplaceholder.typicode.com/posts`)
		.then((res) => (res.json()));
	return postsData;
}