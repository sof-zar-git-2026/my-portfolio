(() => {
	const dialog = document.createElement('dialog');
	dialog.className = 'image-preview-dialog';
	dialog.id = 'image-preview';
	dialog.setAttribute('aria-labelledby', 'image-preview-title');
	dialog.innerHTML = `
		<div class="image-preview-panel">
			<div class="image-preview-toolbar">
				<h2 id="image-preview-title">Image preview</h2>
				<button class="image-preview-close" type="button" aria-label="Close image preview" autofocus>&times;</button>
			</div>
			<div class="image-preview-content">
				<img id="image-preview-full" src="" alt="" />
			</div>
		</div>
	`;
	document.body.appendChild(dialog);

	const fullImage = dialog.querySelector('#image-preview-full');
	const title = dialog.querySelector('#image-preview-title');
	const closeButton = dialog.querySelector('.image-preview-close');
	const targets = document.querySelectorAll('.industry-photo img, .industry-inline-photo img');
	let scrollY = 0;
	let returnFocus = null;

	targets.forEach((image) => {
		image.setAttribute('tabindex', '0');
		image.setAttribute('role', 'button');
		image.setAttribute('aria-haspopup', 'dialog');
		image.setAttribute('aria-label', `View larger image: ${image.alt || 'Portfolio photograph'}`);

		function openPreview() {
			scrollY = window.scrollY;
			returnFocus = image;
			fullImage.src = image.currentSrc || image.src;
			fullImage.alt = image.alt;
			title.textContent = image.alt || 'Image preview';
			document.documentElement.style.setProperty('overflow', 'hidden', 'important');
			document.body.style.setProperty('overflow-y', 'hidden', 'important');
			dialog.showModal();
		}

		image.addEventListener('click', openPreview);
		image.addEventListener('keydown', (event) => {
			if (event.key === 'Enter' || event.key === ' ') {
				event.preventDefault();
				openPreview();
			}
		});
	});

	function closePreview() {
		if (dialog.open) dialog.close();
	}

	closeButton.addEventListener('click', closePreview);
	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && dialog.open) {
			event.preventDefault();
			closePreview();
		}
	});
	dialog.addEventListener('cancel', (event) => {
		event.preventDefault();
		closePreview();
	});
	dialog.addEventListener('click', (event) => {
		if (event.target === dialog) closePreview();
	});
	dialog.addEventListener('close', () => {
		document.documentElement.style.removeProperty('overflow');
		document.body.style.removeProperty('overflow-y');
		window.scrollTo(0, scrollY);
		fullImage.removeAttribute('src');
		fullImage.alt = '';
		if (returnFocus) returnFocus.focus({ preventScroll: true });
	});
})();
