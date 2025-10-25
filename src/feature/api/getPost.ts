import { IPost } from "@/shared/types/api.types";

export default async function getPost(id: string): Promise<IPost> {
	const postData = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
		.then((res) => (res.json()));
	return postData;
}