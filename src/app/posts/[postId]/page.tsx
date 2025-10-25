import CommentsByPost from '@/components/CommentsByPost/CommentsByPost';
import PostById from '@/components/PostById/PostById';
import React from 'react'

interface IPostDetailProps {
	params: Promise<{
		postId: string
	}>
}

export default async function ProductDetail(props: IPostDetailProps) {
	const postId = (await props.params).postId;

	return (
		<div className='flex flex-col gap-2'>
			Пост:
			<PostById id={postId} />
			Комментарии:
			<CommentsByPost postId={postId} />
		</div>

	)
}