<?php
require_once 'db_conn.php';

// Get POST data
$stream = $_POST['stream'] ?? null;
$s1 = $_POST['subject1'] ?? 'Subject 1';
$g1 = $_POST['grade1'] ?? 'F';
$s2 = $_POST['subject2'] ?? 'Subject 2';
$g2 = $_POST['grade2'] ?? 'F';
$s3 = $_POST['subject3'] ?? 'Subject 3';
$g3 = $_POST['grade3'] ?? 'F';

// Get O/L Results
$ol_maths = $_POST['ol_maths'] ?? '';
$ol_science = $_POST['ol_science'] ?? '';
$ol_english = $_POST['ol_english'] ?? '';
$ol_lang = $_POST['ol_lang'] ?? '';
$ol_history = $_POST['ol_history'] ?? '';
$ol_religion = $_POST['ol_religion'] ?? '';

$not_eligible = false;
// Check if all provided O/L results are 'F'
// Note: We check if they are explicitly 'F'. If user provided input for all 6 and they are all F.
if ($ol_maths === 'F' && $ol_science === 'F' && $ol_english === 'F' && 
    $ol_lang === 'F' && $ol_history === 'F' && $ol_religion === 'F') {
    $not_eligible = true;
}

if (!$stream) {
    header("Location: quiz.html");
    exit;
}

// Helper to calculate score
function getGradePoint($grade) {
    switch($grade) {
        case 'A': return 4;
        case 'B': return 3;
        case 'C': return 2;
        case 'S': return 1;
        default: return 0;
    }
}

$totalScore = getGradePoint($g1) + getGradePoint($g2) + getGradePoint($g3);
$subjects = [$s1, $s2, $s3];

$careers = [];
$feedback_msgs = [];

try {
    if (!$not_eligible) {

    // 1. Fetch General Stream Careers based on Score
    // e.g. "Select careers for 'maths' where required_subject is NULL and min_score <= TotalScore"
    $stmt = $conn->prepare("SELECT career_name, description FROM careers WHERE stream = ? AND required_subject IS NULL AND min_score <= ?");
    $stmt->execute([$stream, $totalScore]);
    $general_careers = $stmt->fetchAll(PDO::FETCH_ASSOC);

    foreach ($general_careers as $row) {
        $careers[] = $row['career_name'];
        // Ideally we pick one description or aggregate them, here we just keep adding distinct ones if needed
        // For simplicity, we won't clutter feedback with every single general description
    }
    
    // 2. Fetch Subject-Specific Careers
    // We check if any of the user's subjects match 'required_subject' in DB
    $placeholders = implode(',', array_fill(0, count($subjects), '?'));
    // We also double check stream to avoid weird cross-stream matches if subjects overlap (rare but safe)
    $sql = "SELECT career_name, description, required_subject FROM careers WHERE stream = ? AND required_subject IN ($placeholders)";
    
    // params: stream first, then the 3 subjects
    $params = array_merge([$stream], $subjects);
    
    $stmt = $conn->prepare($sql);
    $stmt->execute($params);
    $special_careers = $stmt->fetchAll(PDO::FETCH_ASSOC);

    foreach ($special_careers as $row) {
        // Prepend special careers to be at the top
        array_unshift($careers, $row['career_name']);
        $feedback_msgs[] = "Because you did " . $row['required_subject'] . ": " . $row['description'];
    }

    if ($totalScore >= 10) {
        $feedback_msgs[] = "Your high results qualify you for competitive university degrees.";
    } elseif ($totalScore >= 6) {
        $feedback_msgs[] = "You have a solid foundation for many professional degrees and diplomas.";
    } else {
        $feedback_msgs[] = "Consider vocational or technical pathways implementation-focused roles.";
    }
    }

} catch (PDOException $e) {
    $feedback_msgs[] = "Error fetching careers: " . $e->getMessage();
}

// Remove duplicates
$careers = array_unique($careers);
$feedback = implode("<br><br>", array_unique($feedback_msgs));
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Career Plan | NextStep</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="glass-card animate-in result-box">

            <?php if ($not_eligible): ?>
                <div class="stream-badge" style="background: rgba(220, 38, 38, 0.2); color: #fca5a5; padding: 2rem; border-color: #ef4444;">
                    <h2 style="color: #ef4444; margin-bottom: 1rem;">Not Eligible</h2>
                    <p style="font-size: 1.2rem; margin-bottom: 2rem;">You are not eligible to do A/Ls.</p>
                    <p style="color: #fff;">Please consider repeating O/Ls or exploring vocational training options.</p>
                     <div style="margin-top: 2rem;">
                        <a href="quiz.html" class="btn">Try Again</a>
                        <a href="index.html" class="btn" style="background:transparent; border:1px solid var(--text-muted); margin-left:1rem;">Home</a>
                    </div>
                </div>
            <?php else: ?>
                <h2>Your Recommended Paths</h2>
            
            <div style="margin: 2rem 0;">
                <?php if (empty($careers)): ?>
                        <div class="stream-badge" style="background: rgba(255, 0, 0, 0.2); color: #fff; text-align:left; padding: 1rem;">
                            <strong>No specific paths found.</strong><br><br>
                            Debug Info:<br>
                            <ul>
                                <li>Stream: <?php echo htmlspecialchars($stream); ?></li>
                                <li>Total Score: <?php echo $totalScore; ?></li>
                                <li>DB Check: <?php echo isset($conn) ? "Connected ✅" : "Failed ❌"; ?></li>
                            </ul>
                            <br>
                            <em>Suggestion: Ensure `database.sql` was imported correctly into `career_guidance_db`.</em>
                        </div>
                <?php else: ?>
                    <?php foreach($careers as $career): ?>
                        <div class="stream-badge" style="background: rgba(99, 102, 241, 0.2); color: #fff; border-color: var(--primary); margin: 5px;">
                            <?php echo htmlspecialchars($career); ?>
                        </div>
                    <?php endforeach; ?>
                <?php endif; ?>
            </div>

            <p style="text-align: center; margin-bottom: 2rem; color: var(--text-muted);">
                <?php echo $feedback; ?>
            </p>
            
            <div style="text-align: left; background: rgba(0,0,0,0.2); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                <h4 style="color: var(--secondary);">Profile Summary</h4>
                <p style="margin-bottom: 0.5rem; text-align: left;"><strong>Stream:</strong> <?php echo ucfirst($stream); ?></p>
                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px;">
                    <div style="background: rgba(255,255,255,0.05); padding: 10px; border-radius: 8px; text-align: center;">
                        <small><?php echo htmlspecialchars($s1); ?></small><br><strong><?php echo htmlspecialchars($g1); ?></strong>
                    </div>
                    <div style="background: rgba(255,255,255,0.05); padding: 10px; border-radius: 8px; text-align: center;">
                         <small><?php echo htmlspecialchars($s2); ?></small><br><strong><?php echo htmlspecialchars($g2); ?></strong>
                    </div>
                    <div style="background: rgba(255,255,255,0.05); padding: 10px; border-radius: 8px; text-align: center;">
                         <small><?php echo htmlspecialchars($s3); ?></small><br><strong><?php echo htmlspecialchars($g3); ?></strong>
                    </div>
                </div>
            </div>

                <a href="quiz.html" class="btn" style="background: transparent; border: 1px solid var(--text-muted);">New Analysis</a>
                <a href="index.html" class="btn" style="margin-left: 1rem;">Back Home</a>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>
