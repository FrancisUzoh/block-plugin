<?php
if (!defined('ABSPATH')) {
	exit;
}

add_action('rest_api_init', function () {
	register_rest_route('newsletter-subscription/v1', '/subscribe', [
		'methods' => 'POST',
		'callback' => 'ns_handle_subscription',
		'permission_callback' => '__return_true',
	]);
});

function ns_handle_subscription($request)
{
	$params = $request->get_json_params();
	$email = sanitize_email($params['email'] ?? '');// remove all white spaces and irrelevant charatcters for security

	if (empty($email) || !is_email($email)) { // still we are not sure if the email is valid or not, we use is_email
		return new WP_REST_Response([
			'success' => false,
			'message' => 'Please enter a valid email address.',
		], 400);
	}

	error_log("trying to send email to: {$email}");// debugging because of sending email issues we had, debug.log if WP_DEBUG is enable

	// Capture PHPMailer errors
	add_action('wp_mail_failed', function ($wp_error) use ($email) { //import email into the add_action fucntion
		error_log("wp_mail failed for {$email}: " . $wp_error->get_error_message());
	});

	// Confirmation email data: This data is used in PHPMailer at the bottom of the newletter-subscription

	add_filter('wp_mail_from', function ($email) {  // to change default confirmation email from Wordpress with add_filter
		return 'no-reply@dazzolesy.com';
	});

	add_filter('wp_mail_from_name', function ($name) {
		return 'Dazzolesy Newsletter';
	});

	$sent = wp_mail(
		$email,
		'Newsletter Subscription Confirmation',
		"Thank you for subscribing to our newsletter!",
		['Content-Type: text/html; charset=UTF-8']
	);// sending confirmation email

	if (!$sent) {
		error_log("wp_mail returned false for: {$email}");

		return new WP_REST_Response([
			'success' => false,
			'message' => 'Could not send confirmation email. Please try again later.',
		], 500);
	}

	error_log("Email sent successfully to: {$email}");

	return new WP_REST_Response([
		'success' => true,
		'message' => 'Thanks for subscribing! Please check your inbox.',
	], 200);
}
