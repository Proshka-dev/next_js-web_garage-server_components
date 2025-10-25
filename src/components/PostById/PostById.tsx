import getPost from '@/feature/api/getPost';
import getPosts from '@/feature/api/getPosts'
import Link from 'next/link';
import React from 'react'

interface IPostByIdProps {
	id: string;
}

export default async function PostById(props: IPostByIdProps) {
	const postData = await getPost(props.id);

	return (
		<div className='flex flex-col gap-5'>
			<div className='bg-emerald-100 p-3  border-1 rounded-md flex flex-col gap-2'>
				<div className='font-bold'>{postData.title}</div>
				<div>{postData.body}</div>
			</div>
		</div>
	)
}
