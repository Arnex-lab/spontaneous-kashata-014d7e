const form = document.getElementById('contactForm');
const responseMsg = document.getElementById('responseMsg');

form.addEventListener('submit', function(e){
    e.preventDefault();

    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    const newMessageRef = database.ref('messages').push();
    newMessageRef.set({ name, email, message })
        .then(() => {
            responseMsg.innerText = "Thank you! Your message has been sent.";
            form.reset();
        })
        .catch(err => {
            responseMsg.innerText = "Error! Please try again.";
            console.error(err);
        });
});