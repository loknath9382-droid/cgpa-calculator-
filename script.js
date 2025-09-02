document.addEventListener('DOMContentLoaded', () => {
    // SGPA Calculator
    const sgpaForm = document.getElementById('sgpa-form');
    const addSgpaCourseBtn = document.getElementById('add-sgpa-course');
    const sgpaCoursesContainer = document.getElementById('sgpa-courses');
    const sgpaResult = document.getElementById('sgpa-result');

    addSgpaCourseBtn.addEventListener('click', () => {
        const courseDiv = document.createElement('div');
        courseDiv.classList.add('course');
        courseDiv.innerHTML = `
            <input type="number" placeholder="Credits" class="credits" min="0" step="0.5" required>
            <input type="number" placeholder="Grade" class="grade" min="0" max="10" step="0.1" required>
        `;
        sgpaCoursesContainer.appendChild(courseDiv);
    });

    sgpaForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const courses = sgpaCoursesContainer.querySelectorAll('.course');
        let totalCredits = 0;
        let weightedSum = 0;

        courses.forEach(course => {
            const credits = parseFloat(course.querySelector('.credits').value);
            const grade = parseFloat(course.querySelector('.grade').value);
            if (!isNaN(credits) && !isNaN(grade)) {
                totalCredits += credits;
                weightedSum += credits * grade;
            }
        });

        const sgpa = totalCredits > 0 ? (weightedSum / totalCredits).toFixed(2) : 0;
        sgpaResult.innerHTML = `<h3>Your SGPA is: ${sgpa}</h3>`;
    });

    // CGPA Calculator
    const cgpaForm = document.getElementById('cgpa-form');
    const addCgpaSemesterBtn = document.getElementById('add-cgpa-semester');
    const cgpaSemestersContainer = document.getElementById('cgpa-semesters');
    const cgpaResult = document.getElementById('cgpa-result');

    addCgpaSemesterBtn.addEventListener('click', () => {
        const semesterDiv = document.createElement('div');
        semesterDiv.classList.add('semester');
        semesterDiv.innerHTML = `
            <input type="number" placeholder="SGPA" class="sgpa" min="0" max="10" step="0.01" required>
            <input type="number" placeholder="Total Credits" class="total-credits" min="0" step="0.5" required>
        `;
        cgpaSemestersContainer.appendChild(semesterDiv);
    });

    cgpaForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const semesters = cgpaSemestersContainer.querySelectorAll('.semester');
        let totalCredits = 0;
        let weightedSum = 0;

        semesters.forEach(semester => {
            const sgpa = parseFloat(semester.querySelector('.sgpa').value);
            const credits = parseFloat(semester.querySelector('.total-credits').value);
            if (!isNaN(sgpa) && !isNaN(credits)) {
                totalCredits += credits;
                weightedSum += sgpa * credits;
            }
        });

        const cgpa = totalCredits > 0 ? (weightedSum / totalCredits).toFixed(2) : 0;
        cgpaResult.innerHTML = `<h3>Your CGPA is: ${cgpa}</h3>`;
    });
});
