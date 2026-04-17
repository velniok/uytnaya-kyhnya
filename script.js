// Slider
const sliderList = document.querySelector('.slider__list')
const sliderItems = document.querySelectorAll('.slider__item')
const sliderBtnPrev = document.querySelector('.slider__btn--prev')
const sliderBtnNext = document.querySelector('.slider__btn--next')
const sliderDots = document.querySelectorAll('.slider__dot')
let current = 0
const slides = window.innerWidth <= 768 ? 1 : 3;

const updateDots = () => {
    sliderDots.forEach((dot, index) => {
        dot.classList.toggle('slider__dot--active', index === current)
    })
}

sliderBtnNext.addEventListener('click', () => {
    if (current === sliderItems.length - slides) return false
    if (current === sliderItems.length - (slides + 1)) sliderBtnNext.classList.add('slider__btn--disabled')
    current = ++current
    sliderList.style.transform = `translateX(-${current * (sliderItems[0].offsetWidth + 16)}px)`
    sliderBtnPrev.classList.remove('slider__btn--disabled')
    updateDots()
})

sliderBtnPrev.addEventListener('click', () => {
    if (current === 0) return false
    if (current === 1) sliderBtnPrev.classList.add('slider__btn--disabled')
    current = --current
    sliderList.style.transform = `translateX(-${current * (sliderItems[0].offsetWidth + 16)}px)`
    sliderBtnNext.classList.remove('slider__btn--disabled')
    updateDots()
})

sliderDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        sliderBtnNext.classList.remove('slider__btn--disabled')
        sliderBtnPrev.classList.remove('slider__btn--disabled')
        if (index === 0) sliderBtnPrev.classList.add('slider__btn--disabled')
        if (index >= 6) sliderBtnNext.classList.add('slider__btn--disabled')
        current = index
        sliderList.style.transform = `translateX(-${current * (sliderItems[0].offsetWidth + 16)}px)`
        updateDots()
    })
})

// Accordion
const faqTitles = document.querySelectorAll('.faq__list-title')
const faqBtns = document.querySelectorAll('.faq__list-btn')
const faqAnswers = document.querySelectorAll('.faq__list-answer')

faqTitles.forEach((item, index) => {
    item.addEventListener('click', () => {
        faqAnswers[index].classList.toggle('faq__list-answer--active')
        faqTitles[index].classList.toggle('faq__list-title--active')
        if (faqAnswers[index].classList.contains('faq__list-answer--active')) {
            faqBtns[index].textContent = '-'
            faqAnswers[index].style.maxHeight = `${faqAnswers[index].scrollHeight}px`
        } else {
            faqBtns[index].textContent = '+'
            faqAnswers[index].style.maxHeight = `0px`
        }
    })
})

// Booking and Popup
const popup = document.querySelector('.popup')
const popupBtn = document.querySelector('.popup__btn')
const submitBtn = document.querySelector('.booking__form-btn')
const formItems = document.querySelectorAll('.booking__form-item')
const firstName = document.getElementById('firstName')
const lastName = document.getElementById('lastName')
const email = document.getElementById('email')
const phone = document.getElementById('phone')

const showError = (field, message) => {
    const container = field.parentElement
    const errorText = container.querySelector('.booking__form-error')
    errorText.textContent = message
    container.classList.add('error')
}

const clearError = (field) => {
    const container = field.parentElement
    const errorText = container.querySelector('.booking__form-error')
    errorText.textContent = ''
    container.classList.remove('error')
}

const validateField = (field) => {
    const value = field.value.trim()
    const id = field.id

    if (!value) return showError(field, 'Поле обязательно для заполнения')

    if (id === 'email') {
        const emailPattern = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/
        if (!emailPattern.test(value)) return showError(field, 'Введите корректный email (например, name@gmail.com)')
    }

    if ((id === 'firstName' || id === 'lastName') && /[0-9]/.test(value)) return showError(field, 'Имя и фамилия не должны содержать цифры')

    if (id === 'phone') {
        const phonePattern = /^\+7\d{10}$/
        if (!phonePattern.test(value)) return showError(field, 'Введите номер в формате +7 912 345 67 89 или +79123456789')
    }

    return true
}

const validateForm = () => {
    const isNameValid = validateField(firstName)
    const isSurnameValid = validateField(lastName)
    const isEmailValid = validateField(email)
    const isPhoneValid = validateField(phone)

    return isNameValid && isSurnameValid && isEmailValid && isPhoneValid
}

formItems.forEach((item) => {
    item.addEventListener('click', () => {
        clearError(firstName)
        clearError(lastName)
        clearError(email)
        clearError(phone)
    })
})

submitBtn.addEventListener('click', (event) => {
    event.preventDefault()
    if (validateForm()) {
        popup.classList.add('active')
        document.body.classList.add('body-popup')
    }
})

popupBtn.addEventListener('click', () => {
    popup.classList.remove('active')
    document.body.classList.remove('body-popup')
})