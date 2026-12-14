/********************************************************************************
 * Copyright (C) 2026 CoCreate and Contributors.
 *
 * Licensed under GNU AGPLv3.
 ********************************************************************************/

/** Bunny DNS record endpoint AST records. */
export default {
	execute: "db.object.update",
	array: "endpoints",
	upsert: true,
	object: [
		{
			_id: "6b0300000000000000000001",
			apiId: "01a24cb43a69741db0f0a8f12f69a746",
			name: "create-dns-record",
			method: "put",
			endpoint: {
				$concat: [["/dnszone/", "$payload.data.zoneId", "/records"]]
			},
			description:
				"Creates a DNS record in an existing Bunny DNS zone. Pass Bunny's record fields in data.record.",
			data: "$payload.data.record",
			enabled: false
		},
		{
			_id: "6b0300000000000000000002",
			apiId: "01a24cb43a69741db0f0a8f12f69a746",
			name: "delete-dns-record",
			method: "delete",
			endpoint: {
				$concat: [
					[
						"/dnszone/",
						"$payload.data.zoneId",
						"/records/",
						"$payload.data.recordId"
					]
				]
			},
			description:
				"Deletes a DNS record from an existing Bunny DNS zone using its zone and record IDs.",
			enabled: false
		}
	]
};
