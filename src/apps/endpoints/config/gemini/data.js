/** Gemini API endpoint records used by AI workflows. */
export default {
	execute: "db.object.update",
	array: "endpoints",
	upsert: true,
	object: [
		{
			_id: "6b0700000000000000000002",
			apiId: "01a24cb43a6973649f10afe9b75887ce",
			name: "create-chat-completion",
			method: "post",
			endpoint: "/chat/completions",
			data: "$payload.data",
			description:
				"Creates a Gemini response through Google's OpenAI-compatible Chat Completions API. Pass the provider-native request body in data.",
			enabled: true
		}
	]
};
