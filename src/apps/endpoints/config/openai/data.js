/** OpenAI API endpoint records used by AI workflows. */
export default {
	execute: "db.object.update",
	array: "endpoints",
	upsert: true,
	object: [
		{
			_id: "6b0700000000000000000001",
			apiId: "01a24cb43a697c0d88ba6ef1f0949597",
			name: "create-response",
			method: "post",
			endpoint: "/responses",
			data: "$payload.data",
			description:
				"Creates a model response using OpenAI's Responses API. Pass the provider-native request body in data.",
			enabled: true
		}
	]
};
