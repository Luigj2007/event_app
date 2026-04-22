<script>
	let { children } = $props();
</script>

<header>
	<h1>Admin Dashboard</h1>
</header>

{@render children()}

<style>
	:root {
		--main-brown: rgb(106, 70, 35);
		--bg-light: whitesmoke;
		--bg-header: beige;
	}

	header {
		background-color: var(--bg-header);
		padding: 35px;
		text-align: center;
		border-bottom: 2px solid var(--main-brown);
		border-radius: 0 0 25px 25px;
		box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
	}

	header h1 {
		color: var(--main-brown);
		margin: 0;
		font-size: 2em;
		font-weight: bold;
		letter-spacing: 1px;
	}
</style>
