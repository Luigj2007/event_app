<script>
	let { data } = $props();
	console.log(data.categories);
</script>

<h1>New Event</h1>

<form method="POST" action="?/create">
	<div>
		<label for="name">Event name</label>
		<input type="text" id="name" name="name" required />
	</div>
	<div>
		<label for="description">Event description</label>
		<textarea name="description" id="description"></textarea>
	</div>
	<div>
		<label for="startdate">Event start date</label>
		<input type="date" id="startdate" name="startdate" />
	</div>
	<div>
		<label for="starttime">Event start time</label>
		<input type="time" id="starttime" name="starttime" />
	</div>
	<div>
		<label for="category">Select a category</label>
		<select name="category" id="category">
			{#each data.categories as category}
				<option value={category.id}>
					{category.name}
				</option>
			{/each}
		</select>
	</div>
	<div>
		<button type="submit">Create Event</button>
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
		max-width: 600px;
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

	input[type='text'],
	input[type='date'],
	input[type='time'],
	textarea,
	select {
		padding: 10px 15px;
		border-radius: 15px;
		border: 1px solid #ccc;
		font-size: 1em;
		outline: none;
		transition:
			border-color 0.2s,
			box-shadow 0.2s;
	}

	input:focus,
	textarea:focus,
	select:focus {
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
