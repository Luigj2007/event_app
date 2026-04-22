<script>
	let { data } = $props();
</script>

<h1>Events in Shkodra</h1>

<main>
	{#each data.events as event}
		<a href={'/event/' + event.id}>
			<h2>{event.name}</h2>
			<p>{event.description}</p>
		</a>
	{/each}
</main>

<style>
	:root {
		--main-brown: rgb(106, 70, 35);
		--bg-light: whitesmoke;
		--bg-card: #fff;
	}

	h1 {
		color: var(--main-brown);
		text-align: center;
		margin: 30px 0;
	}

	main {
		display: flex;
		flex-direction: column;
		gap: 20px;
		max-width: 900px;
		margin: 0 auto 50px auto;
	}

	main a {
		display: block;
		background-color: var(--bg-card);
		border-radius: 25px;
		padding: 20px;
		text-decoration: none;
		color: var(--main-brown);
		box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
		transition:
			transform 0.2s,
			box-shadow 0.2s,
			background-color 0.2s;
	}

	main a:hover {
		transform: translateY(-3px);
		box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
		background-color: #f9f9f9;
	}

	main h2 {
		margin: 0 0 10px 0;
		font-size: 1.5em;
	}

	main p {
		margin: 0;
		font-size: 1em;
		line-height: 1.4;
		color: #444;
	}
</style>
