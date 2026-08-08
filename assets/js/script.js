//  carousel_1 
const imgs = [...document.querySelectorAll('#carousel img')];
let i = 0;

setInterval(() => {
    imgs[i].classList.remove('active');
    i = (i + 1) % imgs.length;
    imgs[i].classList.add('active');
}, 2000);
//  carousel_2 
const img = document.querySelectorAll('#carousel_two img');
let index = 0;

setInterval(() => {
  img[index].classList.remove('active_two');
  index = (index + 1) % img.length;
  img[index].classList.add('active_two');
}, 2000); 
// question
const questions = document.querySelectorAll('.q_question');

      questions.forEach(question => {
            question.addEventListener('click', () => {
                const answer = question.nextElementSibling;
                question.classList.toggle('active');
                
                const isOpen = answer.classList.contains('open');

                if (isOpen) {
                    answer.classList.remove('open');
                    answer.style.maxHeight = null; 
                } else {
                    answer.classList.add('open');
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        });