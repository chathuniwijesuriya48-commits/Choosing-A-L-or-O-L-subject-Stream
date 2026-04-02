const streamSubjects = {
    maths: ['Combined Maths', 'Physics', 'Chemistry', 'ICT'],
    bio: ['Biology', 'Chemistry', 'Physics', 'Agriculture'],
    commerce: ['Economics', 'Business Studies', 'Accounting', 'ICT'],
    arts: ['Sinhala', 'Geography', 'Political Science', 'Logic', 'History', 'English Lit', 'Media'],
    tech: ['Engineering Tech (ET)', 'Bio Systems Tech (BST)', 'Science for Tech (SFT)', 'ICT', 'Geography', 'Commerce']
};

// --- STATIC DATABASE (Future Potential Careers) ---
const CAREERS_DB = [
    // 1. MATHS Stream
    { stream: 'maths', name: 'Engineering', min_score: 0, req_subject: null, desc: 'Civil, Mechanical, Electrical etc.' },
    { stream: 'maths', name: 'Physical Science', min_score: 0, req_subject: null, desc: 'Physics, Maths degrees.' },
    { stream: 'maths', name: 'Quantity Surveying', min_score: 0, req_subject: null, desc: 'Construction cost management.' },
    { stream: 'maths', name: 'Software Engineering', min_score: 0, req_subject: 'ICT', desc: 'Software development.' },
    { stream: 'maths', name: 'Computer Science', min_score: 0, req_subject: 'ICT', desc: 'Computing theory and application.' },
    { stream: 'maths', name: 'Chemical Engineering', min_score: 0, req_subject: 'Chemistry', desc: 'Industrial chemical processes.' },

    // 2. BIO Stream
    { stream: 'bio', name: 'Medicine (MBBS)', min_score: 0, req_subject: null, desc: 'Doctor.' },
    { stream: 'bio', name: 'Dental Surgery', min_score: 0, req_subject: null, desc: 'Dentist.' },
    { stream: 'bio', name: 'Veterinary Science', min_score: 0, req_subject: null, desc: 'Animal health.' },
    { stream: 'bio', name: 'Agricultural Science', min_score: 0, req_subject: 'Agriculture', desc: 'Farming and food production.' },
    { stream: 'bio', name: 'Food Science', min_score: 0, req_subject: 'Agriculture', desc: 'Food safety and processing.' },
    { stream: 'bio', name: 'Medical Laboratory Science', min_score: 0, req_subject: 'Chemistry', desc: 'Lab testing and diagnostics.' },

    // 3. COMMERCE Stream
    { stream: 'commerce', name: 'Management', min_score: 0, req_subject: null, desc: 'Business administration.' },
    { stream: 'commerce', name: 'Accounting', min_score: 0, req_subject: 'Accounting', desc: 'Chartered accountant.' },
    { stream: 'commerce', name: 'Marketing', min_score: 0, req_subject: 'Business Studies', desc: 'Brand management.' },
    { stream: 'commerce', name: 'Business Information Systems', min_score: 0, req_subject: 'ICT', desc: 'IT in business.' },
    { stream: 'commerce', name: 'E-Commerce', min_score: 0, req_subject: 'ICT', desc: 'Online business.' },

    // 4. ARTS Stream
    { stream: 'arts', name: 'Law (LLB)', min_score: 0, req_subject: null, desc: 'Legal profession.' },
    { stream: 'arts', name: 'Teaching', min_score: 0, req_subject: null, desc: 'Education.' },
    { stream: 'arts', name: 'Journalism', min_score: 0, req_subject: 'Media', desc: 'News and reporting.' },
    { stream: 'arts', name: 'Digital Media', min_score: 0, req_subject: 'Media', desc: 'Content creation.' },
    { stream: 'arts', name: 'Diplomacy', min_score: 0, req_subject: 'Political Science', desc: 'International relations.' },

    // 5. TECH Stream
    { stream: 'tech', name: 'Engineering Technology', min_score: 0, req_subject: 'Engineering Tech (ET)', desc: 'Applied engineering.' },
    { stream: 'tech', name: 'Bio Systems Technology', min_score: 0, req_subject: 'Bio Systems Tech (BST)', desc: 'Applied biological tech.' },
    { stream: 'tech', name: 'Information Technology', min_score: 0, req_subject: 'ICT', desc: 'IT support and networking.' }
];

document.addEventListener('DOMContentLoaded', () => {

    const streamSelect = document.getElementById('stream');
    const subjectsContainer = document.getElementById('subjects-container');
    const subjectSelects = document.querySelectorAll('.subject-select');

    // Handle Stream Change
    streamSelect.addEventListener('change', (e) => {
        const stream = e.target.value;
        const subjects = streamSubjects[stream] || [];

        // Show the subjects section
        subjectsContainer.classList.remove('hidden');
        subjectsContainer.classList.add('animate-in');

        // Populate all 3 subject dropdowns
        subjectSelects.forEach(select => {
            select.innerHTML = '<option value="" disabled selected>Select Subject...</option>';
            subjects.forEach(subj => {
                const option = document.createElement('option');
                option.value = subj;
                option.textContent = subj;
                select.appendChild(option);
            });
        });
    });

    // Handle Form Submit
    const form = document.getElementById('careerForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('button');
        const originalBtnText = btn.innerHTML;
        btn.innerHTML = 'Analyzing Profile...';
        btn.style.opacity = '0.8';

        // 1. Gather Data
        const formData = new FormData(form);
        const stream = formData.get('stream');
        const subjects = [
            formData.get('subject1'),
            formData.get('subject2'),
            formData.get('subject3')
        ];

        const olResults = {
            maths: formData.get('ol_maths'),
            science: formData.get('ol_science'),
            english: formData.get('ol_english')
        };

        // 2. Generate Advice/Validation
        const feedback = generateFeedback(stream, olResults, subjects);

        // 3. Find Potential Careers
        const potentialCareers = findCareers(stream, subjects);

        // 4. Render Results (Simulate Page Load)
        setTimeout(() => {
            renderResultsPage(stream, subjects, olResults, feedback, potentialCareers);
            btn.innerHTML = originalBtnText;
            btn.style.opacity = '1';
        }, 800);
    });

    function findCareers(stream, subjects) {
        return CAREERS_DB.filter(c => {
            // Must match stream
            if (c.stream !== stream) return false;

            // If it requires a specific subject, user must have picked it
            if (c.req_subject) {
                return subjects.includes(c.req_subject);
            }

            // Otherwise (req_subject is null), it's a general career for this stream
            return true;
        });
    }

    function generateFeedback(stream, ol, subjects) {
        let msgs = [];
        const isScienceStream = stream === 'maths' || stream === 'bio';

        // Check Maths Grade
        if (isScienceStream) {
            if (ol.maths === 'A' || ol.maths === 'B') {
                msgs.push("Great! Your strong Mathematics background is excellent for the " + stream + " stream.");
            } else if (ol.maths === 'C') {
                msgs.push("Your Maths grade (C) is acceptable, but you may find the " + stream + " stream challenging. Dedication is key!");
            } else if (ol.maths === 'S' || ol.maths === 'F') {
                msgs.push("Warning: The " + stream + " stream relies heavily on Mathematics. With your current O/L result, this might be very difficult.");
            }
        }

        // Check English for ICT
        if (subjects.includes('ICT')) {
            if (ol.english === 'A' || ol.english === 'B') {
                msgs.push("You are well-equipped for ICT given your good English results.");
            } else if (ol.english === 'F' || ol.english === 'S') {
                msgs.push("ICT involves a lot of English material. Consider improving your English skills alongside your A/Ls.");
            }
        }

        if (msgs.length === 0) {
            msgs.push("You have made a standard selection for the " + stream + " stream. Good luck!");
        }

        return msgs;
    }

    function renderResultsPage(stream, subjects, ol, feedbackMsgs, careers) {
        // Hide Form
        document.querySelector('.container').style.display = 'none';

        // Create Results Container if not exists
        let resultsContainer = document.getElementById('results-page');
        if (!resultsContainer) {
            resultsContainer = document.createElement('div');
            resultsContainer.id = 'results-page';
            resultsContainer.className = 'container';
            document.body.appendChild(resultsContainer);
        }

        // Build Feedback HTML
        const feedbackHtml = feedbackMsgs.map(msg =>
            `<div style="margin-bottom: 10px; padding: 10px; background: rgba(99, 102, 241, 0.1); border-left: 3px solid var(--primary); text-align: left;">${msg}</div>`
        ).join('');

        // Build Subjects List
        const subjectsHtml = subjects.map(s =>
            `<div class="stream-badge" style="margin: 5px;">${s}</div>`
        ).join('');

        // Build Careers HTML
        let careersHtml = '';
        if (careers.length > 0) {
            careersHtml = careers.map(c =>
                `<div class="glass-card" style="padding: 1rem; margin-bottom: 1rem; text-align: left; border: 1px solid rgba(255,255,255,0.1);">
                    <h4 style="color: var(--secondary); margin-bottom: 0.2rem;">${c.name}</h4>
                    <small style="color: var(--text-muted);">${c.desc}</small>
                </div>`
            ).join('');
        } else {
            careersHtml = '<p>No specific career paths found for this combination.</p>';
        }

        resultsContainer.innerHTML = `
            <div class="glass-card animate-in result-box">
                <h2>Selection Confirmed!</h2>
                
                <p>You have selected the <strong>${stream.toUpperCase()}</strong> stream.</p>

                <div style="margin: 2rem 0;">
                    ${subjectsHtml}
                </div>

                <div style="margin-bottom: 2rem;">
                    ${feedbackHtml}
                </div>
                
                <h3 style="margin-bottom: 1.5rem; color: var(--text);">Potential Career Paths</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 2rem;">
                    ${careersHtml}
                </div>

                <div style="text-align: left; background: rgba(0,0,0,0.2); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <h4 style="color: var(--secondary);">Next Steps</h4>
                    <p style="text-align: left; margin-bottom: 0.5rem;">
                        1. Visit your school's administration to register for these subjects.<br>
                        2. Purchase textbooks for the <strong>${stream}</strong> stream.<br>
                        3. Start reviewing O/L material relevant to these subjects.
                    </p>
                </div>

                <button onclick="location.reload()" class="btn" style="background: transparent; border: 1px solid var(--text-muted);">Back to Planner</button>
                <a href="index.html" class="btn" style="margin-left: 1rem;">Home</a>
            </div>
        `;

        resultsContainer.style.display = 'block';
    }
});
