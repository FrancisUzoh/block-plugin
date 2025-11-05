/**
 * Use this file for JavaScript code that you want to run in the front-end
 * on posts/pages that contain this block.
 *
 * When this file is defined as the value of the `viewScript` property
 * in `block.json` it will be enqueued on the front end of the site.
 *
 * Example:
 *
 * ```js
 * {
 *   "viewScript": "file:./view.js"
 * }
 * ```
 *
 * If you're not making any changes to this file because your project doesn't need any
 * JavaScript running in the front-end, then you should delete this file and remove
 * the `viewScript` property from `block.json`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/#view-script
 */

/* eslint-disable no-console */
console.log('Hello World! (from create-block-newsletter-subscription block)');
/* eslint-enable no-console */
document.addEventListener('DOMContentLoaded', () => {
	const form = document.querySelector('.newsletter-subscription-form');
	if (!form) return;


	const messageContainer = document.createElement('div');
	messageContainer.className = 'newsletter-message-container';
	const messageBox = document.createElement('p');
	messageBox.className = 'newsletter-message';
	messageContainer.appendChild(messageBox);
	form.parentNode.insertBefore(messageContainer, form.nextSibling);

	form.addEventListener('submit', async (e) => {
		e.preventDefault();
		const emailInput = form.querySelector('input[type="email"]');
		const email = emailInput.value.trim();

		if (!email) {
			messageBox.textContent = 'Please enter a valid email address.';
			return;
		}

		messageBox.textContent = 'Submitting...';
		const apiUrl = window.location.origin + '/wp-json/newsletter-subscription/v1/subscribe';//current page + protocole + domain

		try {
			const response = await fetch(apiUrl, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email }),
			});

			if (!response.ok) {
				const errorText = await response.text();
				console.error('API Request Failed. Status:', response.status);
				console.error('Response Content:', errorText);
				messageBox.textContent = `Error ${response.status}: failed to reach API. Check console for details.`;
				return; // stop execution here
			}

			const data = await response.json();
			messageBox.textContent = data.message;
			form.reset();
		} catch (err) {
			console.error(err);
			messageBox.textContent = 'Something went wrong. Please try again.';
		}
	});
});
