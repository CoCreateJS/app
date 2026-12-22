(() => {
	const dashboardView = document.querySelector("#dashboard-view");

	for (const select of document.querySelectorAll(
		"[data-dashboard-view-select]:not([data-dashboard-view-select-ready])"
	)) {
		select.setAttribute("data-dashboard-view-select-ready", "");

		const syncSelect = () => {
			const src = dashboardView?.getAttribute("src");
			if (src && select.querySelector(`option[value="${src}"]`)) {
				select.value = src;
			}
		};

		syncSelect();
		if (dashboardView) {
			new MutationObserver(syncSelect).observe(dashboardView, {
				attributeFilter: ["src"]
			});
		}

		select.addEventListener("change", () => {
			if (!select.value) return;
			const setView = () => {
				const setState = window.CoCreate?.state?.setState;
				if (typeof setState !== "function") {
					document.addEventListener("stateLoaded", setView, { once: true });
					return;
				}
				void setState({ "dashboard-view": { src: select.value } }).catch(console.error);
			};
			setView();
		});
	}
})();
