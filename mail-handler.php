<?php
/**
 * Vatsalya Superspeciality Children Hospital — Appointment Request Handler
 * [CONFIRM hosting supports PHP mail() or configure SMTP credentials before launch]
 */

declare(strict_types=1);

$TO_EMAIL = 'hospitalvatsalyachildren@gmail.com';
$SITE_NAME = 'Vatsalya Superspeciality Children Hospital';

$accept = $_SERVER['HTTP_ACCEPT'] ?? '';
$wantsJson = stripos($accept, 'application/json') !== false;

function respond(bool $ok, string $message, int $code = 200, bool $wantsJson = false): void {
    http_response_code($code);
    if ($wantsJson) {
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode(['ok' => $ok, 'message' => $message]);
        exit;
    }
    $title = $ok ? 'Request Received' : 'Could Not Send Request';
    $safeMsg = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    $color = $ok ? '#0F6A56' : '#B42318';
    $bg = $ok ? '#E9F8F4' : '#FEF2F1';
    header('Content-Type: text/html; charset=UTF-8');
    echo "<!doctype html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>{$title} | {$SITE_NAME}</title><link rel='stylesheet' href='assets/css/styles.css'></head><body><main class='section'><div class='container'><div class='notfound-box' style='background:{$bg};border-color:{$color};'><h1 style='color:{$color};'>{$title}</h1><p>{$safeMsg}</p><div style='display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;margin-top:1.5rem;'><a class='btn btn--primary' href='./'>Return home</a><a class='btn btn--emergency' href='tel:+919838713111'>Call +91-9838713111</a></div></div></div></main></body></html>";
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Invalid request method. Please submit the appointment form.', 405, $wantsJson);
}

// Honeypot check — silently accept bot submissions
$honeypot = trim((string)($_POST['website'] ?? ''));
if ($honeypot !== '') {
    respond(true, 'Thank you. Your appointment request has been received.', 200, $wantsJson);
}

function clean_line(string $val, int $max = 200): string {
    $val = str_replace(["\r", "\n", "\0"], ' ', trim($val));
    return mb_substr($val, 0, $max, 'UTF-8');
}

$name       = clean_line((string)($_POST['parent_name'] ?? ''), 120);
$phone      = clean_line((string)($_POST['phone'] ?? ''), 40);
$childAge   = clean_line((string)($_POST['child_age'] ?? ''), 60);
$department = clean_line((string)($_POST['department'] ?? ''), 100);
$prefDate   = clean_line((string)($_POST['preferred_date'] ?? ''), 40);
$message    = mb_substr(trim((string)($_POST['message'] ?? '')), 0, 1200, 'UTF-8');
$consent    = !empty($_POST['consent']);
$source     = clean_line((string)($_POST['form_source'] ?? 'Hospital Appointment Form'), 80);

$phoneDigits = preg_replace('/\D+/', '', $phone);

if ($name === '' || strlen($phoneDigits) < 10 || $childAge === '' || $department === '' || $prefDate === '' || !$consent) {
    respond(false, 'Please complete all required fields, enter a valid phone number, and accept the privacy consent box.', 422, $wantsJson);
}

$subject = "Appointment Request: {$department} — {$name}";
$bodyLines = [
    "New appointment request from {$SITE_NAME} website",
    "Form: {$source}",
    "----------------------------------------",
    "Parent / Patient Name : {$name}",
    "Phone Number          : {$phone}",
    "Child's / Patient Age : {$childAge}",
    "Department            : {$department}",
    "Preferred Date        : {$prefDate}",
    "Message               : " . ($message !== '' ? $message : '(none)'),
    "----------------------------------------",
    "Reminder: This is a request, not a confirmed booking. Please call the parent to confirm the slot.",
];
$body = implode("\n", $bodyLines);

$headers = [
    'From: no-reply@vatsalyavns.co.in',
    "Reply-To: {$TO_EMAIL}",
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($TO_EMAIL, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    respond(
        true,
        'Thank you. Your appointment request has been sent. This is a request, not a confirmed booking — our desk will call you to confirm your slot. For emergencies, please call +91-9838713111.',
        200,
        $wantsJson
    );
}

respond(
    false,
    'We could not send your request automatically right now. Please call +91-9838713111, +91-9838585111 or 0542-2505505 directly.',
    500,
    $wantsJson
);
