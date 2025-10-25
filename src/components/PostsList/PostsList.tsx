import getPosts from '@/feature/api/getPosts'
import Link from 'next/link';
import React from 'react'

export default async function PostsList() {
	const postData = await getPosts();

	return (
		<div className='flex flex-col gap-5'>
			{postData.map((post) => (
				<Link href={`/posts/${String(post.id)}`} key={post.id}>
					<div className='bg-emerald-100 p-3  border-1 rounded-md flex flex-col gap-2'>
						<div className='font-bold'>{post.title}</div>
						<div>{post.body}</div>
					</div>
				</Link>

			))}
		</div>
	)
}
