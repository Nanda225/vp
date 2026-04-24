const stepsData = [
    {
        id: 1,
        label: "Registration",
        title: "Phase 1: Voter Registration",
        description: "The first step to participating in democracy is ensuring you are on the electoral roll. If you're 18+, it's time to get your Voter ID (EPIC).",
        details: [
            { h: "Form 6", p: "The primary form for new voters. You can fill this online at the Voter Portal." },
            { h: "Eligibility", p: "Must be 18 years old on Jan 1st of the revision year." },
            { h: "Documents", p: "Keep a passport-sized photo, age proof, and address proof ready." }
        ],
        actionText: "Register Online",
        actionLink: "https://voters.eci.gov.in/",
        assistantSay: "Did you know? You can now register as a voter entirely online via the National Voter's Service Portal (NVSP)!"
    },
    {
        id: 2,
        label: "Verification",
        title: "Phase 2: Verify Your Name",
        description: "Registration isn't enough. You must ensure your name appears in the current electoral roll of your constituency before every election.",
        details: [
            { h: "Electoral Search", p: "Use your EPIC number or personal details to find your name on the ECI search portal." },
            { h: "1950 Helpline", p: "Dial 1950 from any phone to check your status or get help." },
            { h: "Voter Slip", p: "Download your digital voter slip which contains your polling station details." }
        ],
        actionText: "Search Name",
        actionLink: "https://electoralsearch.eci.gov.in/",
        assistantSay: "Pro tip: Always check your name at least a month before election day. If it's missing, you still have time to apply!"
    },
    {
        id: 3,
        label: "Education",
        title: "Phase 3: Know Your Candidate",
        description: "An informed voter is a powerful voter. Research who is representing you and their vision for the constituency.",
        details: [
            { h: "Affidavits", p: "Candidates must file affidavits detailing their education, assets, and criminal records (if any)." },
            { h: "KYC App", p: "Download the 'Know Your Candidate' app by ECI for easy access to these details." },
            { h: "Manifestos", p: "Read the promises made by different political parties." }
        ],
        actionText: "Check Affidavits",
        actionLink: "https://affidavit.eci.gov.in/",
        assistantSay: "Transparency is key! You have the right to know the background of every candidate on the ballot."
    },
    {
        id: 4,
        label: "Polling Day",
        title: "Phase 4: At the Booth",
        description: "The big day! Here is exactly what happens when you step into the polling station.",
        details: [
            { h: "Identification", p: "Bring your Voter ID or any of the 12 approved photo IDs (like Aadhaar or DL)." },
            { h: "Inking", p: "Your left index finger will be marked with indelible ink—the mark of a proud voter." },
            { h: "EVM & VVPAT", p: "Press the blue button on the EVM. Check the VVPAT slip for 7 seconds to verify your vote." }
        ],
        actionText: "Booth Locator",
        actionLink: "https://electoralsearch.eci.gov.in/",
        assistantSay: "Wait for the 'Beep'! That sound confirms your vote has been recorded by the EVM."
    },
    {
        id: 5,
        label: "Civic Duty",
        title: "Phase 5: Beyond the Vote",
        description: "Democracy doesn't end at the ballot box. Stay engaged and hold your representatives accountable.",
        details: [
            { h: "Results", p: "Follow official ECI channels for real-time counting updates." },
            { h: "Participation", p: "Attend local council meetings and stay informed about policy changes." },
            { h: "Spread Awareness", p: "Encourage others to vote and help them understand the process." }
        ],
        actionText: "View Results",
        actionLink: "https://results.eci.gov.in/",
        assistantSay: "Your vote is your voice. Together, we build a stronger India. See you at the next election!"
    }
];

const timelineSteps = document.getElementById('timeline-steps');
const stepDetails = document.getElementById('step-details');
const assistantText = document.getElementById('assistant-text');
const themeToggle = document.getElementById('theme-toggle');

let currentStep = null;

// Initialize Timeline
function initTimeline() {
    stepsData.forEach((step, index) => {
        const node = document.createElement('div');
        node.className = 'step-node';
        node.innerHTML = `
            <div class="node-circle">${step.id}</div>
            <div class="step-label">${step.label}</div>
        `;
        node.onclick = () => showStep(step.id);
        timelineSteps.appendChild(node);
    });
}

function showStep(id) {
    const step = stepsData.find(s => s.id === id);
    if (!step) return;

    // Update active state
    document.querySelectorAll('.step-node').forEach((node, idx) => {
        node.classList.toggle('active', idx + 1 === id);
    });

    // Update Assistant Text
    assistantText.innerText = step.assistantSay;
    
    // Update Content with animation
    stepDetails.classList.remove('fade-in');
    void stepDetails.offsetWidth; // Trigger reflow
    stepDetails.classList.add('fade-in');

    stepDetails.innerHTML = `
        <h2>${step.title}</h2>
        <div class="details-content">
            <p>${step.description}</p>
            <div class="info-grid">
                ${step.details.map(d => `
                    <div class="info-item">
                        <h4>${d.h}</h4>
                        <p>${d.p}</p>
                    </div>
                `).join('')}
            </div>
            <a href="${step.actionLink}" target="_blank" class="action-btn">${step.actionText}</a>
        </div>
    `;
}

// Theme Toggle
themeToggle.onclick = () => {
    const isLight = document.body.classList.toggle('light-theme');
    themeToggle.innerText = isLight ? '☀️' : '🌓';
};

// Start
initTimeline();
// Default to first step
showStep(1);
