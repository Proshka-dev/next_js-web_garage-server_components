import PostsList from '@/components/PostsList/PostsList'
import React from 'react'

export default function Posts() {
	return (
		<div>
			<h1>
				Посты:
				<PostsList />
			</h1>
		</div>
	)
}