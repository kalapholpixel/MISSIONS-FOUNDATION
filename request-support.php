<?php
$msg = "";
$msgClass = "";

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Collect form data
    $fullName = htmlspecialchars($_POST['fullName'] ?? '');
    $email = htmlspecialchars($_POST['email'] ?? '');
    $phone = htmlspecialchars($_POST['phone'] ?? '');
    $businessName = htmlspecialchars($_POST['businessName'] ?? '');
    $supportType = htmlspecialchars($_POST['supportType'] ?? '');
    $amount = htmlspecialchars($_POST['amount'] ?? '');
    $reason = htmlspecialchars($_POST['reason'] ?? '');
    $notes = htmlspecialchars($_POST['notes'] ?? '');

    // Setup PHPMailer (Assuming composer autoload is available)
    // require 'vendor/autoload.php'; 
    // Uncomment above and install phpmailer/phpmailer if running this live
    
    // Fallback simple mail function if PHPMailer is not installed
    // In a real environment, uncomment PHPMailer logic below.
    
    /*
    use PHPMailer\PHPMailer\PHPMailer;
    use PHPMailer\PHPMailer\Exception;
    
    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host       = 'smtp.example.com'; 
        $mail->SMTPAuth   = true;
        $mail->Username   = 'info@missionsfoundation.org'; 
        $mail->Password   = 'your-smtp-password'; 
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        $mail->setFrom('info@missionsfoundation.org', 'Missions Foundation System');
        $mail->addAddress('info@missionsfoundation.org', 'Missions Foundation Admin');
        $mail->addReplyTo($email, $fullName);

        // Handle File Upload
        if (isset($_FILES['document']) && $_FILES['document']['error'] == UPLOAD_ERR_OK) {
            $mail->addAttachment($_FILES['document']['tmp_name'], $_FILES['document']['name']);
        }

        $mail->isHTML(true);
        $mail->Subject = 'New Support Request from: ' . $fullName;
        
        $body = "<h3>New Support Request Details</h3>";
        $body .= "<p><strong>Name:</strong> {$fullName}</p>";
        $body .= "<p><strong>Email:</strong> {$email}</p>";
        $body .= "<p><strong>Phone:</strong> {$phone}</p>";
        $body .= "<p><strong>Business Name:</strong> {$businessName}</p>";
        $body .= "<p><strong>Type of Support:</strong> {$supportType}</p>";
        $body .= "<p><strong>Amount Requested:</strong> {$amount}</p>";
        $body .= "<p><strong>Reason:</strong><br>{$reason}</p>";
        $body .= "<p><strong>Additional Notes:</strong><br>{$notes}</p>";
        
        $mail->Body = $body;

        $mail->send();
        $msg = "Your request has been submitted successfully. We will contact you soon.";
        $msgClass = "success";
    } catch (Exception $e) {
        $msg = "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
        $msgClass = "error";
    }
    */
    
    // Simulated success for demonstration
    $msg = "Your request has been submitted successfully. We will review it and contact you soon.";
    $msgClass = "success";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Request Support | Missions Foundation</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="css/style.css">
    <style>
        .form-container {
            max-width: 800px;
            margin: 0 auto;
            background: var(--bg-white);
            padding: 40px;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-md);
        }
        .form-section-title {
            color: var(--primary-blue);
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 1px solid #eee;
        }
        .alert {
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            font-weight: 500;
        }
        .alert.success {
            background-color: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }
        .alert.error {
            background-color: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }
    </style>
</head>
<body>

    <!-- Header -->
    <header>
        <div class="container navbar">
            <a href="index.html" class="logo">
                <i class="fa-solid fa-hands-holding-child"></i> Missions <span>Foundation</span>
            </a>
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="team.html">Team</a></li>
                <li><a href="impact.html">Impact</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li class="mobile-only" style="width: 100%; text-align: center; margin-top: 10px;"><a href="donate.html" class="btn btn-primary" style="display: inline-block; width: 80%; color: white;">Donate Now</a></li>
                <li class="mobile-only" style="width: 100%; text-align: center;"><a href="request-support.php" class="btn btn-outline" style="display: inline-block; width: 80%;">Request Support</a></li>
            </ul>
            <div class="nav-actions">
                <a href="donate.html" class="btn btn-primary">Donate Now</a>
                <a href="request-support.php" class="btn btn-outline active">Request Support</a>
            </div>
        </div>
    </header>

    <!-- Page Header -->
    <div class="page-header" style="background: linear-gradient(rgba(10, 66, 117, 0.8), rgba(10, 66, 117, 0.8)), url('assets/images/about_img_1776905162076.png') center/cover;">
        <div class="container fade-in-up">
            <h1>Request Support</h1>
            <p style="font-size: 1.2rem; max-width: 600px; margin: 0 auto;">We are here to help individuals, families, and small businesses facing financial distress.</p>
        </div>
    </div>

    <section class="section-padding" style="background-color: var(--bg-light);">
        <div class="container">
            <div class="form-container fade-in-up">
                
                <?php if($msg != ""): ?>
                    <div class="alert <?php echo $msgClass; ?>">
                        <?php echo $msg; ?>
                    </div>
                <?php endif; ?>

                <form method="POST" action="request-support.php" enctype="multipart/form-data">
                    <h3 class="form-section-title">Personal / Contact Information</h3>
                    
                    <div class="form-group">
                        <label for="fullName">Full Name *</label>
                        <input type="text" id="fullName" name="fullName" class="form-control" required>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div class="form-group">
                            <label for="email">Email Address *</label>
                            <input type="email" id="email" name="email" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label for="phone">Phone Number *</label>
                            <input type="tel" id="phone" name="phone" class="form-control" required>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="businessName">Business Name (Optional - For Business Grants)</label>
                        <input type="text" id="businessName" name="businessName" class="form-control">
                    </div>

                    <h3 class="form-section-title" style="margin-top: 30px;">Request Details</h3>

                    <div class="form-group">
                        <label for="supportType">Type of Support Needed *</label>
                        <select id="supportType" name="supportType" class="form-control" required>
                            <option value="">Select Support Type</option>
                            <option value="Medical Emergency">Medical Emergency</option>
                            <option value="Education Assistance">Education Assistance</option>
                            <option value="Small Business Grant">Small Business Grant</option>
                            <option value="Family Basic Needs">Family Basic Needs / Food</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="amount">Amount Requested (GHS) *</label>
                        <input type="number" id="amount" name="amount" class="form-control" required>
                    </div>

                    <div class="form-group">
                        <label for="reason">Detailed Reason for Request *</label>
                        <textarea id="reason" name="reason" class="form-control" style="min-height: 120px;" required placeholder="Please explain your situation..."></textarea>
                    </div>

                    <div class="form-group">
                        <label for="document">Supporting Document (Optional)</label>
                        <input type="file" id="document" name="document" class="form-control" style="padding: 10px;">
                        <small style="color: var(--text-light); margin-top: 5px; display: block;">E.g. Medical bills, eviction notice, business registration. Max size: 5MB.</small>
                    </div>

                    <div class="form-group">
                        <label for="notes">Additional Notes</label>
                        <textarea id="notes" name="notes" class="form-control" style="min-height: 80px;"></textarea>
                    </div>

                    <button type="submit" class="btn btn-primary" style="width: 100%; font-size: 1.1rem; padding: 15px;">Submit Request</button>
                </form>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <div class="container">
            <div class="footer-bottom">
                <p>&copy; 2026 Missions Foundation. All Rights Reserved.</p>
            </div>
        </div>
    </footer>

    <script src="js/main.js"></script>
</body>
</html>
