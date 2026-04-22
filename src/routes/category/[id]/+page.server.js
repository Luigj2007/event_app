import pool from '$lib/server/database.js';

export async function load({ params }) {
	let categoriesId = params.id;

	const [rows] = await pool.execute('SELECT * FROM categories WHERE id = ?', [categoriesId]);

	if (rows.length === 0) {
		return {
			status: new Error('Category not found')
		};
	}
	return {
		categories: rows[0]
	};
}
