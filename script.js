function generateResume() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const skills = document.getElementById('skills').value;

    const resumeHTML = `
        <h2>${name}</h2>
        <p>Email: ${email} | Phone: ${phone}</p>
        <h3>Skills</h3>
        <p>${skills}</p>
    `;

    document.getElementById('resume-output').innerHTML = resumeHTML;
}