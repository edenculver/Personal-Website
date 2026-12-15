import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
	DB_USERNAME: { static: true },
	DB_PASSWORD: { static: true },
	DB_HOST: { schema: (input) => input },
	DB_PORT: { schema: (input) => input },
	DB_NAME: { schema: (input) => input },
});
