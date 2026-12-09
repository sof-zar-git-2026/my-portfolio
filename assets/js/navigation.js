const mobileNavigation = document.querySelector('.mobile-navigation');
const mobileMenuToggle = mobileNavigation.querySelector('.mobile-menu-toggle');
const mobileDrawer = mobileNavigation.querySelector('.mobile-drawer');
const mobileMenuScrim = mobileNavigation.querySelector('.mobile-menu-scrim');

function closeMobileNavigation(restoreFocus = false) {
	mobileNavigation.classList.remove('is-open');
	mobileMenuToggle.setAttribute('aria-expanded', 'false');
	mobileMenuToggle.setAttribute('aria-label', 'Open navigation menu');
	mobileDrawer.setAttribute('aria-hidden', 'true');
	mobileDrawer.inert = true;
	mobileMenuScrim.setAttribute('aria-hidden', 'true');
	mobileMenuScrim.tabIndex = -1;
	document.body.classList.remove('mobile-navigation-open');
	if (restoreFocus) mobileMenuToggle.focus();
}

mobileMenuToggle.addEventListener('click', () => {
	const isOpen = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
	if (isOpen) {
		closeMobileNavigation();
		return;
	}

	mobileNavigation.classList.add('is-open');
	mobileMenuToggle.setAttribute('aria-expanded', 'true');
	mobileMenuToggle.setAttribute('aria-label', 'Close navigation menu');
	mobileDrawer.setAttribute('aria-hidden', 'false');
	mobileDrawer.inert = false;
	mobileMenuScrim.setAttribute('aria-hidden', 'false');
	mobileMenuScrim.tabIndex = -1;
	document.body.classList.add('mobile-navigation-open');
	mobileDrawer.querySelector('a').focus();
});

mobileMenuScrim.addEventListener('click', () => closeMobileNavigation(true));
mobileDrawer.querySelectorAll('a').forEach((link) => {
	link.addEventListener('click', () => closeMobileNavigation());
});
document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape' && mobileMenuToggle.getAttribute('aria-expanded') === 'true') {
		closeMobileNavigation(true);
		return;
	}

	if (event.key === 'Tab' && mobileMenuToggle.getAttribute('aria-expanded') === 'true') {
		const links = [...mobileDrawer.querySelectorAll('a')];
		const firstLink = links[0];
		const lastLink = links[links.length - 1];

		if (event.shiftKey && document.activeElement === firstLink) {
			event.preventDefault();
			lastLink.focus();
		} else if (!event.shiftKey && document.activeElement === lastLink) {
			event.preventDefault();
			firstLink.focus();
		}
	}
});

const liveClock = document.getElementById('live-clock');
const dateTimeFormat = new Intl.DateTimeFormat('en-GB', {
	day: '2-digit',
	month: 'short',
	year: 'numeric',
	hour: '2-digit',
	minute: '2-digit',
	hourCycle: 'h23'
});

function updateLiveClock() {
	const parts = Object.fromEntries(
		dateTimeFormat.formatToParts(new Date()).map(({ type, value }) => [type, value])
	);
	liveClock.textContent = `${parts.day} ${parts.month} ${parts.year} · ${parts.hour}:${parts.minute}`;
}

updateLiveClock();
window.setInterval(updateLiveClock, 60000);
