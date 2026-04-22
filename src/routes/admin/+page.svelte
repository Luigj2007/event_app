<a href="/admin/events"></a>
<a href="/admin/categories"></a>

<div class="admin-links">
	<a href="/admin/events">Manage my events</a>
	<a href="/admin/categories">Manage my categories</a>
</div>

<style>
	:root {
		--main-brown: rgb(106, 70, 35);
		--bg-light: whitesmoke;
		--bg-header: beige;
	}

	.admin-links {
		display: flex;
		gap: 20px;
		justify-content: center;
		margin: 40px 0;
		flex-wrap: wrap;
	}

	.admin-links a {
		background-color: var(--bg-light);
		color: var(--main-brown);
		text-decoration: none;
		padding: 20px 30px;
		border-radius: 25px;
		font-weight: bold;
		box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
		transition:
			transform 0.2s,
			box-shadow 0.2s,
			background-color 0.2s;
	}

	.admin-links a:hover {
		transform: translateY(-5px);
		box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
		background-color: #f5f5f5;
	}
</style>
