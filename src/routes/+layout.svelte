<script>
	import favicon from '$lib/assets/favicon.svg';

	let { children, data } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header>
	<p>
		Welcome{data.user?.username || 'Anonymous'}
	</p>
	{#if data.user}
	<form action="/logout?/logout" method="POST">
		<button type="submit"> logout </button>
	</form>
    {:else}
        <a href="/login">Login</a>
    {/if}
</header>

{@render children()}

<footer>
	<div>
		<h2>Contact</h2>
		<a href="mailto:luisha19@htl-shkoder.com">Write a mail</a>
	</div>
	<div>
		<h2>Admin</h2>
		<a href="/admin">Go to admin area</a>
	</div>
</footer>

<style>
	:root {
		--main-brown: rgb(106, 70, 35);
		--bg-light: whitesmoke;
		--bg-footer: beige;
	}

	footer {
		display: flex;
		justify-content: space-evenly;
		flex-wrap: wrap;
		gap: 20px;
		padding: 35px;
		background-color: var(--bg-footer);
		border-top: 2px solid var(--main-brown);
		border-radius: 25px 25px 0 0;
	}

	footer div {
		background-color: var(--bg-light);
		border-radius: 25px;
		padding: 25px;
		min-width: 180px;
		text-align: center;
		box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
		transition:
			transform 0.2s,
			box-shadow 0.2s;
	}

	footer div:hover {
		transform: translateY(-5px);
		box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
	}

	h2 {
		color: var(--main-brown);
		margin-bottom: 15px;
	}

	a {
		text-decoration: none;
		color: var(--main-brown);
		font-weight: bold;
		transition: color 0.2s;
	}

	a:hover {
		color: darken(var(--main-brown), 15%);
		text-decoration: underline;
	}
</style>
