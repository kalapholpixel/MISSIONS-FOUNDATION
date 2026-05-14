<?php
session_start();
require_once '../includes/db.php';

// Fetch stats
$totalDonations = 0;
$totalAmount = 0;
$recentDonations = [];

try {
    // Total donations count
    $stmt = $pdo->query("SELECT COUNT(*) FROM donations");
    $totalDonations = $stmt->fetchColumn();

    // Total amount
    $stmt = $pdo->query("SELECT SUM(amount) FROM donations");
    $totalAmount = $stmt->fetchColumn() ?? 0;

    // Recent 10 donations
    $stmt = $pdo->query("SELECT * FROM donations ORDER BY created_at DESC LIMIT 10");
    $recentDonations = $stmt->fetchAll(PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    $error = "Database Error: " . $e->getMessage();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard | Missions Foundation</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="../css/style.css">
    <style>
        body { background-color: #f4f7f6; display: flex; }
        .sidebar {
            width: 250px;
            background: var(--primary-blue);
            color: white;
            min-height: 100vh;
            padding-top: 20px;
        }
        .sidebar .logo {
            color: white;
            padding: 0 20px;
            margin-bottom: 30px;
            display: block;
        }
        .sidebar-menu {
            list-style: none;
        }
        .sidebar-menu li a {
            display: block;
            padding: 15px 20px;
            color: rgba(255,255,255,0.8);
            border-left: 4px solid transparent;
        }
        .sidebar-menu li a:hover, .sidebar-menu li a.active {
            background: rgba(255,255,255,0.1);
            color: white;
            border-left-color: var(--accent-gold);
        }
        .sidebar-menu li a i {
            width: 25px;
        }
        .main-content {
            flex: 1;
            padding: 30px;
        }
        .header-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: white;
            padding: 15px 20px;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-sm);
            margin-bottom: 30px;
        }
        .dashboard-cards {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin-bottom: 30px;
        }
        .card {
            background: white;
            padding: 20px;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-sm);
            display: flex;
            align-items: center;
            gap: 20px;
        }
        .card-icon {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: rgba(10, 66, 117, 0.1);
            color: var(--primary-blue);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
        }
        .card-info h3 {
            margin: 0;
            font-size: 1.8rem;
            color: var(--text-dark);
        }
        .card-info span {
            color: var(--text-light);
            font-size: 0.9rem;
        }
        .table-container {
            background: white;
            padding: 20px;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-sm);
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th, td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid #eee;
        }
        th {
            color: var(--text-light);
            font-weight: 600;
        }
        .badge {
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
        }
        .badge.success {
            background: #d4edda;
            color: #155724;
        }
    </style>
</head>
<body>

    <div class="sidebar">
        <a href="../index.html" class="logo">
            <i class="fa-solid fa-hands-holding-child"></i> Missions Admin
        </a>
        <ul class="sidebar-menu">
            <li><a href="dashboard.php" class="active"><i class="fa-solid fa-chart-pie"></i> Dashboard</a></li>
            <li><a href="#"><i class="fa-solid fa-hand-holding-dollar"></i> Donations</a></li>
            <li><a href="#"><i class="fa-solid fa-users"></i> Team Members</a></li>
            <li><a href="#"><i class="fa-solid fa-star"></i> Success Stories</a></li>
            <li><a href="#"><i class="fa-solid fa-pen-to-square"></i> Homepage Content</a></li>
            <li><a href="#"><i class="fa-solid fa-envelope"></i> Requests</a></li>
            <li><a href="../index.html" style="margin-top: 50px;"><i class="fa-solid fa-right-from-bracket"></i> Logout</a></li>
        </ul>
    </div>

    <div class="main-content">
        <div class="header-top">
            <h2>Overview</h2>
            <div>
                <span style="font-weight: 600;">Admin User</span>
                <i class="fa-solid fa-user-circle" style="font-size: 1.5rem; margin-left: 10px; color: var(--primary-blue);"></i>
            </div>
        </div>

        <?php if(isset($error)): ?>
            <div style="padding: 15px; background: #f8d7da; color: #721c24; margin-bottom: 20px; border-radius: 5px;">
                <?php echo $error; ?>
            </div>
        <?php endif; ?>

        <div class="dashboard-cards">
            <div class="card">
                <div class="card-icon"><i class="fa-solid fa-wallet"></i></div>
                <div class="card-info">
                    <h3>GHS <?php echo number_format($totalAmount, 2); ?></h3>
                    <span>Total Donations</span>
                </div>
            </div>
            <div class="card">
                <div class="card-icon"><i class="fa-solid fa-users"></i></div>
                <div class="card-info">
                    <h3><?php echo number_format($totalDonations); ?></h3>
                    <span>Total Donors</span>
                </div>
            </div>
            <div class="card">
                <div class="card-icon"><i class="fa-solid fa-envelope-open-text"></i></div>
                <div class="card-info">
                    <h3>--</h3>
                    <span>Support Requests (Mail)</span>
                </div>
            </div>
        </div>

        <div class="table-container">
            <h3 style="margin-bottom: 20px;">Recent Donations</h3>
            <?php if(count($recentDonations) > 0): ?>
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Reference</th>
                            <th>Donor Name</th>
                            <th>Amount (GHS)</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach($recentDonations as $donation): ?>
                        <tr>
                            <td><?php echo date('M d, Y H:i', strtotime($donation['created_at'])); ?></td>
                            <td><?php echo htmlspecialchars($donation['reference']); ?></td>
                            <td>
                                <?php echo htmlspecialchars($donation['name']); ?><br>
                                <small style="color: var(--text-light);"><?php echo htmlspecialchars($donation['email']); ?></small>
                            </td>
                            <td style="font-weight: 600;">₵<?php echo number_format($donation['amount'], 2); ?></td>
                            <td><span class="badge success">Success</span></td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            <?php else: ?>
                <p style="color: var(--text-light); text-align: center; padding: 20px;">No donations recorded yet.</p>
            <?php endif; ?>
        </div>
    </div>

</body>
</html>
