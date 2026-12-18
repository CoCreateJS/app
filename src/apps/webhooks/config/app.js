/********************************************************************************
 * Copyright (C) 2023-2026 CoCreate and Contributors.
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published
 * by the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 *
 ********************************************************************************/

export default {
    "execute": "db.object.update",
    "upsert": true,
    "array": "apps",
    "object": {
        "uuid": "01a289d973d87725bbb3b83ddaebecaf",
        "name": "Webhooks",
        "singularName": "Webhook",
        "path": "/apps/webhooks",
        "card": "/apps/webhooks/components/card.html",
        "cardTemplate": "/apps/webhooks/templates/card.html",
        "templates": {
            "card": "templates/card.html",
            "list": "templates/list.html"
        },
        "array": "webhooks",
        "category": "Settings",
        "mainViews": [
            "table",
            "grid"
        ],
        "secondaryViews": [
            "form"
        ],
        "icon": "/assets/svg/remix/bubble-chart-line.svg",
        "description": "Manage inbound provider routes, signature verification, event processing, and response AST pipelines.",
        "status": "active",
        "fields": [
            {
                "label": "Webhook Path",
                "tagName": "input",
                "filterTemplate": "<input id=\"webhook-path-filter\" class=\"form-control\" type=\"text\" placeholder=\"Filter by path\" filter-query=\"$document .list-view\" filter-key=\"query.path.$regex\" filter.query.path.$options=\"i\" />",
                "tableTemplate": "\n          <a role=\"button\" tabindex=\"0\" class=\"name font-monospace\" state-to=\"offcanvas-app-view\" state.src=\"/apps/webhooks/app.html\" aria-controls=\"offcanvas-app\" aria-haspopup=\"dialog\" aria-expanded=\"false\" aria-open>\n            <div state-to=\"offcanvas-app-form\" state.array=\"webhooks\" state.object=\"$object.uuid\"></div>\n            <code>/webhooks/$object.path</code>\n          </a>\n        ",
                "attributes": [
                    { "name": "class", "value": "form-control font-monospace" },
                    { "name": "id", "value": "webhook-path" },
                    { "name": "key", "value": "path" },
                    { "name": "type", "value": "text" },
                    { "name": "required", "value": true }
                ]
            },
            {
                "label": "API Provider",
                "tagName": "select",
                "filterTemplate": "<select id=\"webhook-api-filter\" class=\"form-select\" filter-query=\"$document .list-view\" filter-key=\"query.apiId\"><option value=\"\">All providers</option><option template value=\"$object.uuid\">$object.name</option></select><div array=\"apis\" render-query=\"$previous\"></div>",
                "tableTemplate": "<span class=\"text-uppercase fw-semibold text-primary\" array=\"apis\" object=\"$object.apiId\" key=\"name\"></span>",
                "attributes": [
                    { "name": "class", "value": "form-select" },
                    { "name": "id", "value": "webhook-api" },
                    { "name": "key", "value": "apiId" },
                    { "name": "required", "value": true }
                ]
            },
            {
                "label": "Enabled",
                "tagName": "input",
                "filterTemplate": "<select id=\"webhook-enabled-filter\" class=\"form-select\" filter-query=\"$document .list-view\" filter-key=\"query.enabled\"><option value=\"\">Any state</option><option value=\"true\" value-type=\"boolean\">Enabled</option><option value=\"false\" value-type=\"boolean\">Disabled</option></select>",
                "tableTemplate": "<span class=\"badge bg-secondary-subtle text-secondary text-uppercase\">$object.enabled</span>",
                "attributes": [
                    { "name": "class", "value": "form-check-input" },
                    { "name": "id", "value": "webhook-enabled" },
                    { "name": "key", "value": "enabled" },
                    { "name": "type", "value": "checkbox" }
                ]
            },
            {
                "label": "Description",
                "tagName": "textarea",
                "filterTemplate": "<input id=\"webhook-description-filter\" class=\"form-control\" type=\"text\" placeholder=\"Search descriptions\" filter-query=\"$document .list-view\" filter-key=\"query.description.$regex\" filter.query.description.$options=\"i\" />",
                "tableTemplate": "<span class=\"text-truncate d-inline-block\" style=\"max-width: 300px\">$object.description</span>",
                "attributes": [
                    { "name": "class", "value": "form-control" },
                    { "name": "id", "value": "webhook-description" },
                    { "name": "key", "value": "description" },
                    { "name": "type", "value": "text" },
                    { "name": "required", "value": true }
                ]
            },
            {
                "label": "Updated",
                "tagName": "input",
                "filterTemplate": "",
                "tableTemplate": "$object.updated.on",
                "attributes": [
                    { "name": "class", "value": "form-control" },
                    { "name": "id", "value": "webhook-updated" },
                    { "name": "key", "value": "updated.on" },
                    { "name": "type", "value": "date" },
                    { "name": "readonly", "value": true }
                ]
            }
        ]
    }
};
