# CoCreate App

**Build anything. Deploy anywhere. Extend everything.**

CoCreate App is a self-extensible, composable, declarative, data-driven and AI-native application development and operations platform built on [CoCreateJS](https://github.com/CoCreateJS). Build with AI, vibe coding, no-code visual tools, low-code HTML attributes or JavaScript, then deploy and operate applications across multi-cloud infrastructure.

From AI chat and visual application building to administration, cluster orchestration, CRM and ERP, the platform brings development and operations into a shared application environment.

## A platform that builds itself

CoCreate App is not a collection of fixed, closed applications. Its AI chat, drag-and-drop builder, administration interfaces and cluster orchestrator are themselves applications built on the same composable architecture available to users.

Use the visual builder to modify the AI chat, extend the administration interface, compose infrastructure management tools or even build and extend the visual builder itself. Use AI-assisted development and vibe coding to create and modify those same applications. The development tools are not separate from the applications they create: they are part of the same extensible system.

This recursive composition model allows the platform to grow through its own capabilities, subject to the user's permissions and the capabilities of the connected runtime. There is no architectural requirement for a fixed set of application interfaces.

## Build your way

| Development mode | Capabilities |
| --- | --- |
| AI and vibe coding | Create and modify applications through natural-language interaction with integrated AI. |
| No-code | Compose interfaces and application experiences visually using drag-and-drop tools. |
| Low-code | Connect data, rendering, events, actions and application behavior using declarative HTML attributes. |
| Pro-code | Extend applications using JavaScript, HTML, CSS and programmable APIs. |

These are complementary ways of working with the same application architecture, rather than separate platforms or incompatible application formats.

## One application lifecycle

- **Build:** AI-assisted development, visual composition, declarative interfaces and programmable extensions.
- **Connect:** Application data, APIs, workflows and integrations through the CoCreateJS ecosystem.
- **Collaborate:** Real-time synchronization, collaborative interfaces and offline-capable applications.
- **Deploy:** Application deployment and multi-cloud infrastructure management.
- **Operate:** Cluster orchestration, server management, monitoring and autoscaling through CoCreateServer.
- **Manage:** Multi-tenant administration, CRM, ERP and business operations.
- **Extend:** Modify the platform's own interfaces and development tools using the same building capabilities.

## Architecture

CoCreate App composes the browser-facing capabilities of [CoCreateClient](https://github.com/CoCreateJS/client) with the application execution, data, security, AI and infrastructure capabilities of [CoCreateServer](https://github.com/CoCreateJS/server).

Standard HTML templates and declarative attributes form the application interface. Components can be combined, replaced and extended without requiring a separate framework for each application. Server-side capabilities are provided by the connected runtime and its configured modules, with authorization governing access to data and operations.

Public websites, account portals, administration, AI chat, visual builders and infrastructure interfaces are different application experiences built on this shared foundation.

## Declarative HTML

Standard HTML elements can participate in application data binding through CoCreateJS attributes:

```html
<input array="users" object="123" key="name" save />
```

The same declarative approach supports composition of interfaces through visual tools, direct HTML editing and AI-assisted development. See the [CoCreateJS documentation](https://CoCreateJS.com/docs/) for attribute and API references.

## Application suite

The platform includes application interfaces across several domains. Available modules depend on the deployment and configuration; not every module needs to be exposed in the navigation.

| Domain | Examples |
| --- | --- |
| Development | AI chat, visual builder, applications, components, files and workflows |
| Administration | Organizations, members, users, settings, API keys and APIs |
| Infrastructure | Servers, diagnostics, cluster management and deployment |
| CRM and sales | Companies, contacts, leads, opportunities, estimates, invoices and orders |
| Operations | Projects, tasks, expenses, payments, items and support tickets |
| Communication and content | Calendar, chat, email, blog, posts, notes and dashboards |

## Getting started

Clone the repository:

```bash
git clone https://github.com/CoCreateJS/app.git
cd app
npm install
npm run dev
```

The repository provides development and build scripts in package.json. Configure the application and connect it to an appropriately configured CoCreateServer environment to use authenticated data, AI, deployment and infrastructure operations. Serving HTML alone does not provision these backend services.

## Documentation and contributions

- [CoCreateJS documentation](https://CoCreateJS.com/docs/)
- [CoCreateClient](https://github.com/CoCreateJS/client)
- [CoCreateServer](https://github.com/CoCreateJS/server)
- [Issues and feature requests](https://github.com/CoCreateJS/app/issues)

## License

Refer to the repository's license files and applicable licensing terms for usage and distribution.
