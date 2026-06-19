function generateRoadmap() {

let branch = document.getElementById("branch").value;

let branchName = "";

if(branch === "cse")
{
    branchName = "Computer Science Engineering";
}
else if(branch === "ece")
{
    branchName = "Electronics & Communication Engineering";
}
else if(branch === "eee")
{
    branchName = "Electrical & Electronics Engineering";
}
else if(branch === "mech")
{
    branchName = "Mechanical Engineering";
}
else if(branch === "civil")
{
    branchName = "Civil Engineering";
}
else
{
    branchName = "Other Branch";
}


let career = document.getElementById("career").value;

let result = document.getElementById("result");

let matchScore = "";
let recommendation = "";

if(branch === "cse" && career === "ai"){
    matchScore = "95%";
    recommendation = "Excellent match. CSE students have strong programming and problem-solving skills required for AI & ML.";
}
else if(branch === "cse" && career === "web"){
    matchScore = "98%";
    recommendation = "Excellent match. Web Development is one of the most suitable career paths for CSE students.";
}
else if(branch === "ece" && career === "ai"){
    matchScore = "85%";
    recommendation = "Good match. ECE students have strong mathematical and analytical foundations useful for AI.";
}
else if(branch === "ece" && career === "cyber"){
    matchScore = "90%";
    recommendation = "Very good match. Networking and electronics knowledge helps in Cyber Security.";
}
else if(branch === "eee" && career === "cloud"){
    matchScore = "80%";
    recommendation = "Good match. EEE students can transition into Cloud and Infrastructure technologies.";
}
else if(branch === "mech" && career === "data"){
    matchScore = "75%";
    recommendation = "Good match. Mechanical students can use Data Science in industrial analytics.";
}
else if(branch === "civil" && career === "data"){
    matchScore = "70%";
    recommendation = "Fair match. Data Science skills can be applied in construction and project analytics.";
}
else{
    matchScore = "80%";
    recommendation = "This career path is achievable with consistent learning and practical projects.";
}


if(branch === "" || career === "") {

    result.innerHTML = `
    <h2>Please Select Both Branch and Career</h2>
    `;

    return;
}

if(career === "web") {

result.innerHTML = `
<h2>Selected Branch: ${branchName}</h2>

<h2>🌐 Web Development</h2>

<h3>🎯 Career Match Score</h3>
<p>${matchScore}</p>

<h3>📝 Recommendation</h3>
<p>${recommendation}</p>

<p>
Web Development involves creating websites and web applications using frontend and backend technologies.
</p>

<h3>⭐ Difficulty Level</h3>
<p>Beginner to Intermediate</p>

<h3>📈 Career Growth</h3>
<p>★★★★☆</p>

<h3>💰 Average Salary (India)</h3>
<p>₹4 LPA - ₹12 LPA</p>


<h3>🛣️ Roadmap</h3>

<p>
1️⃣ Learn HTML<br>
2️⃣ Learn CSS<br>
3️⃣ Learn JavaScript<br>
4️⃣ Learn React<br>
5️⃣ Build Projects<br>
6️⃣ Apply for Internships
</p>

<h3>💡 Projects</h3>
<p>Portfolio Website, Blog Website, E-Commerce Website</p>

<h3>🏆 Certifications</h3>
<p>Meta Front-End Developer</p>

<h3>💼 Jobs</h3>
<p>Frontend Developer, Full Stack Developer</p>

<h3>⏳ Learning Duration</h3>
<p>4 - 6 Months</p>

`;
}

else if(career === "data") {

result.innerHTML = `
<h2>Selected Branch: ${branchName}</h2>

<h2>📊 Data Science</h2>

<h3>🎯 Career Match Score</h3>
<p>${matchScore}</p>

<h3>📝 Recommendation</h3>
<p>${recommendation}</p>

<p>
Data Science focuses on extracting insights from data using statistics, visualization, and machine learning.
</p>

<h3>⭐ Difficulty Level</h3>
<p>Intermediate</p>

<h3>📈 Career Growth</h3>
<p>★★★★★</p>

<h3>💰 Average Salary (India)</h3>
<p>₹6 LPA - ₹20 LPA</p>

<h3>🛣️ Roadmap</h3>

<p>
1️⃣ Learn Python<br>
2️⃣ Learn Statistics<br>
3️⃣ Learn Pandas & NumPy<br>
4️⃣ Learn Data Visualization<br>
5️⃣ Build Data Projects<br>
6️⃣ Apply for Internships
</p>

<h3>💡 Projects</h3>
<p>Sales Prediction, Data Dashboard</p>

<h3>🏆 Certifications</h3>
<p>IBM Data Science</p>

<h3>💼 Jobs</h3>
<p>Data Analyst, Data Scientist</p>

<h3>⏳ Learning Duration</h3>
<p>6 - 8 Months</p>

`;
}

else if(career === "cloud") {

result.innerHTML = `
<h2>Selected Branch: ${branchName}</h2>

<h2>☁️ Cloud Computing</h2>

<h3>🎯 Career Match Score</h3>
<p>${matchScore}</p>

<h3>📝 Recommendation</h3>
<p>${recommendation}</p>

<p>
Cloud Computing enables businesses to store, manage, and process data using internet-based services.
</p>

<h3>⭐ Difficulty Level</h3>
<p>Intermediate</p>

<h3>📈 Career Growth</h3>
<p>★★★★★</p>

<h3>💰 Average Salary (India)</h3>
<p>₹6 LPA - ₹18 LPA</p>

<h3>🛣️ Roadmap</h3>

<p>
1️⃣ Learn Linux Basics<br>
2️⃣ Learn Computer Networking<br>
3️⃣ Learn AWS Fundamentals<br>
4️⃣ Learn Docker<br>
5️⃣ Learn DevOps Concepts<br>
6️⃣ Build Cloud Projects
</p>

<h3>💡 Projects</h3>
<p>Cloud Storage Application</p>

<h3>🏆 Certifications</h3>
<p>AWS Cloud Practitioner</p>

<h3>💼 Jobs</h3>
<p>Cloud Engineer, DevOps Engineer</p>

<h3>⏳ Learning Duration</h3>
<p>5 - 7 Months</p>

`;
}

else if(career === "cyber") {

result.innerHTML = `
<h2>Selected Branch: ${branchName}</h2>

<h2>🔐 Cyber Security</h2>

<h3>🎯 Career Match Score</h3>
<p>${matchScore}</p>

<h3>📝 Recommendation</h3>
<p>${recommendation}</p>


<p>
Cyber Security protects systems, networks, and data from cyber threats and attacks.
</p>

<h3>⭐ Difficulty Level</h3>
<p>Intermediate to Advanced</p>

<h3>📈 Career Growth</h3>
<p>★★★★★</p>

<h3>💰 Average Salary (India)</h3>
<p>₹5 LPA - ₹15 LPA</p>


<h3>🛣️ Roadmap</h3>

<p>
1️⃣ Learn Networking Fundamentals<br>
2️⃣ Learn Linux Basics<br>
3️⃣ Learn Cyber Security Concepts<br>
4️⃣ Learn Ethical Hacking<br>
5️⃣ Practice on Labs & CTFs<br>
6️⃣ Earn Security Certifications
</p>

<h3>💡 Projects</h3>
<p>Password Strength Checker</p>

<h3>🏆 Certifications</h3>
<p>CEH, Security+</p>

<h3>💼 Jobs</h3>
<p>Security Analyst, SOC Analyst</p>

<h3>⏳ Learning Duration</h3>
<p>6 - 9 Months</p>

`;
}

else if(career === "ai") {

result.innerHTML = `
<h2>Selected Branch: ${branchName}</h2>

<h2>🤖 AI & ML</h2>

<h3>🎯 Career Match Score</h3>
<p>${matchScore}</p>

<h3>📝 Recommendation</h3>
<p>${recommendation}</p>

<p>
Artificial Intelligence and Machine Learning focus on creating intelligent systems that can learn from data and make decisions.
</p>

<h3>⭐ Difficulty Level</h3>
<p>Advanced</p>

<h3>📈 Career Growth</h3>
<p>★★★★★</p>

<h3>💰 Average Salary (India)</h3>
<p>₹8 LPA - ₹25 LPA</p>


<h3>🛣️ Roadmap</h3>

<p>
1️⃣ Learn Python<br>
2️⃣ Learn Statistics & Mathematics<br>
3️⃣ Learn Machine Learning<br>
4️⃣ Learn Deep Learning<br>
5️⃣ Build AI Projects<br>
6️⃣ Apply for Internships
</p>

<h3>💡 Projects</h3>
<p>Chatbot, Recommendation System</p>

<h3>🏆 Certifications</h3>
<p>Google AI Certification</p>

<h3>💼 Jobs</h3>
<p>ML Engineer, AI Engineer</p>

<h3>⏳ Learning Duration</h3>
<p>8 - 12 Months</p>

`;
}

}