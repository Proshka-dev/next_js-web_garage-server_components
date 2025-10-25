import React from 'react'

interface IProductDetailProps {
	params: Promise<{
		productId: string
	}>
}

export default async function ProductDetail(props: IProductDetailProps) {
	const prodId = (await props.params).productId;
	return (
		<div>
			Описание товара {prodId}
		</div>
	)
}