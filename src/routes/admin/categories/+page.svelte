<script>
	let { data } = $props();
</script>

<h2>Manage my Categories</h2>

<a href="/admin/category/new">
	<button>Add new category</button>
</a>

<main>
	{#each data.categories as category}
		<div class="category">
			<a href="/admin/category/{category.id}/edit">
				<button>Edit</button>
			</a>
			<p>{category.name}</p>
			<form action="?/delete" method="POST">
				<input type="hidden" value={category.id} name="id" />
				<button type="submit">Delete</button>
			</form>
		</div>
	{/each}
</main>

<style>
	:root {
		--main-brown: rgb(106, 70, 35);
		--bg-light: whitesmoke;
		--bg-header: beige;
		--btn-bg: var(--main-brown);
		--btn-color: white;
	}

	h2 {
		color: var(--main-brown);
		text-align: center;
		margin: 30px 0;
	}

	a button,
	form button {
		background-color: var(--btn-bg);
		color: var(--btn-color);
		border: none;
		border-radius: 25px;
		padding: 10px 20px;
		font-weight: bold;
		cursor: pointer;
		transition:
			transform 0.2s,
			box-shadow 0.2s,
			background-color 0.2s;
	}

	a button:hover,
	form button:hover {
		transform: translateY(-3px);
		box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
		background-color: rgb(90, 60, 30);
	}

	main {
		display: flex;
		flex-direction: column;
		gap: 20px;
		max-width: 800px;
		margin: 0 auto 50px auto;
	}

	.category {
		display: flex;
		justify-content: space-between;
		align-items: center;
		background-color: var(--bg-light);
		border-radius: 25px;
		padding: 20px;
		box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
		transition:
			transform 0.2s,
			box-shadow 0.2s;
	}

	.category:hover {
		transform: translateY(-3px);
		box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
	}

	.category p {
		margin: 0;
		font-weight: bold;
		color: var(--main-brown);
		flex-grow: 1;
		text-align: center;
	}

	.category a,
	.category form {
		margin: 0 5px;
	}
</style>
