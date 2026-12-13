<script lang="ts">
	import { page } from "$app/state";
</script>

<h2 class="m-10 text-2xl text-error font-bold">
	Error {page.status}: {page.error ? page.error.message : "Unknown error"}
</h2>
