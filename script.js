function checkAnswer(button) {
    const result = document.getElementById('quiz-result');
    if (button.innerText === 'Hyper Text Markup Language') {
        result.innerText = 'Correct ✅';
        result.style.color = 'green';
    } else {
        result.innerText = 'Wrong ❌';
        result.style.color = 'red';
    }
    
}

// Optional: Load course title and video dynamically based on query parameter
const params = new URLSearchParams(window.location.search);
const course = params.get('course');

if(course) {
    const title = document.getElementById('course-title');
    const video = document.getElementById('course-video');

    if(course === 'html-css') {
        title.innerText = 'HTML & CSS Basics';
        video.src = 'videos/course1.mp4';
    } else if(course === 'javascript') {
        title.innerText = 'JavaScript Essentials';
        video.src = 'videos/course2.mp4';
    }
}
