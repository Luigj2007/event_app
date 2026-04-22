<script>
	let { data } = $props();
</script>

<h1>Edit category</h1>

<form action="?/edit" method="POST">
	<div>
		<label for="name">Category name</label>
		<input type="text" id="name" name="name" required value={data.category.name} />
	</div>
	<div>
		<button type="submit">Update Category</button>
	</div>
</form>

<style>
	:root {
		--main-brown: rgb(106, 70, 35);
		--bg-light: whitesmoke;
		--bg-form: #fff;
		--btn-bg: var(--main-brown);
		--btn-color: white;
	}

	h1 {
		color: var(--main-brown);
		text-align: center;
		margin: 30px 0;
	}

	form {
		max-width: 500px;
		margin: 0 auto 50px auto;
		background-color: var(--bg-form);
		padding: 30px;
		border-radius: 25px;
		box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	form div {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	label {
		font-weight: bold;
		color: var(--main-brown);
	}

	input[type='text'] {
		padding: 10px 15px;
		border-radius: 15px;
		border: 1px solid #ccc;
		font-size: 1em;
		outline: none;
		transition:
			border-color 0.2s,
			box-shadow 0.2s;
	}

	input:focus {
		border-color: var(--main-brown);
		box-shadow: 0 0 5px rgba(106, 70, 35, 0.4);
	}

	button[type='submit'] {
		background-color: var(--btn-bg);
		color: var(--btn-color);
		border: none;
		border-radius: 25px;
		padding: 12px 25px;
		font-weight: bold;
		cursor: pointer;
		transition:
			transform 0.2s,
			box-shadow 0.2s,
			background-color 0.2s;
	}

	button[type='submit']:hover {
		transform: translateY(-3px);
		box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
		background-color: rgb(90, 60, 30);
	}
</style>
