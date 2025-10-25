import getComments from '@/feature/api/getComments';
import React from 'react'

interface ICommentsByPostProps {
	postId: string;
}

export default async function CommentsByPost(props: ICommentsByPostProps) {
	const commentsData = await getComments(props.postId);

	return (
		<div className='flex flex-col gap-5'>
			{commentsData.map((comment) => (
				<div key={comment.id} className='bg-blue-100 p-3  border-1 rounded-md flex flex-col gap-2'>
					<div className='font-bold'>{comment.name}</div>
					<div >{comment.body}</div>
					<div className='text-blue-800'>e-mail: {comment.email}</div>
				</div>
			))}
		</div>
	)
}
