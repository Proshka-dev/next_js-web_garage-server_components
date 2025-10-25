import { IComment } from "@/shared/types/api.types";

export default async function getComments(postId: string): Promise<IComment[]> {
	const commentData = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
		.then((res) => (res.json()));
	return commentData;
}