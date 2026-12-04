/* pet break down */
const petFactBtn = document.getElementById('petFactBtn');
const petFactText = document.getElementById('petFactText');

if (petFactBtn && petFactText) {
  petFactBtn.addEventListener('click', () => {
    petFactText.textContent = '4 dogs + 2 cats + 5 parrots = 11 pets in one house!';
  });
}
/* cat mood */
const catMoodBtn = document.getElementById('catMoodBtn');
const catStatusText = document.getElementById('catStatusText');

if (catMoodBtn && catStatusText) {
  catMoodBtn.addEventListener('click', () => {
    catStatusText.textContent = 'Current mood: Cuddling and purring!';
  });
}

/* toy list */
const toyInput = document.getElementById('toyInput');
const addToyBtn = document.getElementById('addToyBtn');
const toyList = document.getElementById('toyList');

if (toyInput && addToyBtn && toyList) {
  addToyBtn.addEventListener('click', () => {
    const toyName = toyInput.value.trim();
    if (toyName === '') return;

    const listItem = document.createElement('li');
    const textSpan = document.createElement('span');
    textSpan.textContent = toyName;

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';

    removeButton.addEventListener('click', () => {
      toyList.removeChild(listItem);
    });

    listItem.appendChild(textSpan);
    listItem.appendChild(removeButton);
    toyList.appendChild(listItem);

    toyInput.value = '';
  });
}

/* contact form */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  const requiredFields = [
    { input: document.getElementById('firstName'), error: document.getElementById('firstNameError'), message: 'First name is required.' },
    { input: document.getElementById('lastName'), error: document.getElementById('lastNameError'), message: 'Last name is required.' },
    { input: document.getElementById('email'), error: document.getElementById('emailError'), message: 'Valid email is required.' },
    { input: document.getElementById('streetAddress'), error: document.getElementById('streetAddressError'), message: 'Street address is required.' },
    { input: document.getElementById('subject'), error: document.getElementById('subjectError'), message: 'Subject message is required.' }
  ];


  requiredFields.forEach((field) => {
    field.input.addEventListener('input', () => {
      const value = field.input.value.trim();
      const isEmailValid = field.input.type !== 'email' || (value.includes('@') && value.includes('.'));

      if (value !== '' && isEmailValid) {
        field.input.setAttribute('aria-invalid', 'false');
        field.input.classList.add('valid-input');
        field.error.textContent = '';
      } else {
        field.input.setAttribute('aria-invalid', 'true');
        field.input.classList.remove('valid-input');
        field.error.textContent = field.message;
      }
    });
  });


  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    let allValid = true;

    requiredFields.forEach((field) => {
      const value = field.input.value.trim();
      const isEmailValid = field.input.type !== 'email' || (value.includes('@') && value.includes('.'));

      if (value === '' || !isEmailValid) {
        field.input.setAttribute('aria-invalid', 'true');
        field.input.classList.remove('valid-input');
        field.error.textContent = field.message;
        allValid = false;
      }
    });

    if (allValid) {
      formStatus.textContent = 'Thank you! Your message has been sent.';
      contactForm.reset();
      requiredFields.forEach((field) => field.input.classList.remove('valid-input'));
    } else {
      formStatus.textContent = 'Please fix the red highlighted fields above.';
    }
  });
}

/* cat facts */
const fetchCatFactBtn = document.getElementById('fetchCatFactBtn');
const catFactDisplay = document.getElementById('catFactDisplay');

if (fetchCatFactBtn && catFactDisplay) {
  fetchCatFactBtn.addEventListener('click', () => {
    catFactDisplay.textContent = 'Loading a cat fact...';
    catFactDisplay.classList.remove('cat-fact-error');
    fetchCatFactBtn.disabled = true;

    fetch('https://catfact.ninja/fact')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        catFactDisplay.textContent = data.fact;
      })
      .catch((error) => {
        catFactDisplay.textContent = 'Sorry, could not fetch a cat fact right now. Please try again later.';
        catFactDisplay.classList.add('cat-fact-error');
        console.error('Cat Fact API Error:', error);
      })
      .finally(() => {
        fetchCatFactBtn.disabled = false;
      });
  });
}