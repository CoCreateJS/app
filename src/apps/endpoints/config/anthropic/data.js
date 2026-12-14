/** Anthropic API endpoint records used by AI workflows. */
export default {
	execute: "db.object.update",
	array: "endpoints",
	upsert: true,
	object: [
		{
			_id: "6b0700000000000000000003",
			apiId: "01a24cb43a6975db88f9f08123955519",
			name: "create-message",
			method: "post",
			endpoint: "/messages",
			data: "$payload.data",
			description:
				"Creates a message using Anthropic's Messages API. Pass the provider-native request body in data.",
			enabled: true
		}
	]
};
