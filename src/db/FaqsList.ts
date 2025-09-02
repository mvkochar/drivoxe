type TFaq = {
    id: number
    subjectIndex: number
    question: string
    answer: string
}

const subjects = ['Booking and Reservations', 'Car Pickup and Return', 'Payment and Billing', 'Additional Services']

const FaqItemsList: TFaq[] = [
    {
        id: 1,
        subjectIndex: 0,
        question: 'How do I book a car with Drivoxe?',
        answer: 'Booking with Drivoxe is easy. Visit our website or app, select your preferred car, set your dates, and complete the reservation in a few clicks.'
    },

    {
        id: 2,
        subjectIndex: 0,
        question: 'Can I modify or cancel my reservation?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 3,
        subjectIndex: 0,
        question: 'What are the age requirements for renting a car?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 4,
        subjectIndex: 0,
        question: 'Are there any hidden fees in the rental cost?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 5,
        subjectIndex: 0,
        question: 'How can I extend my rental period?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 6,
        subjectIndex: 1,
        question: 'Where can I pick up my rental car?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 7,
        subjectIndex: 1,
        question: 'What do I need to bring for car pickup?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 8,
        subjectIndex: 1,
        question: "What's the process for returning the car?",
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 9,
        subjectIndex: 1,
        question: "Can I return the car after business hours?",
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 10,
        subjectIndex: 1,
        question: "Do you offer one-way rentals?",
        answer: 'Yes, one-way rentals are available. Additional fees may apply, depending on the drop-off location.'
    },

    {
        id: 11,
        subjectIndex: 2,
        question: "What payment methods are accepted?",
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 12,
        subjectIndex: 2,
        question: "Is a security deposit required?",
        answer: 'Yes, a security deposit is typically required to cover incidentals. The amount varies depending on the car and rental duration.'
    },

    {
        id: 13,
        subjectIndex: 2,
        question: "How is the rental cost calculated?",
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 14,
        subjectIndex: 2,
        question: "Can I use my own insurance for the rental?",
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 15,
        subjectIndex: 2,
        question: "What if I have a question about my billing statement?",
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 16,
        subjectIndex: 3,
        question: "Do you offer child safety seats?",
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 17,
        subjectIndex: 3,
        question: "Can I add an additional driver to the rental?",
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 18,
        subjectIndex: 3,
        question: "Do you offer GPS navigation systems?",
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    },

    {
        id: 19,
        subjectIndex: 3,
        question: "What should I do in case of an accident or breakdown?",
        answer: "In case of an accident or breakdown, contact our emergency assistance line immediately. We'll guide you through the necessary steps."
    },

    {
        id: 20,
        subjectIndex: 3,
        question: "Are pets allowed in the rental cars?",
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a lectus quis velit laoreet scelerisque. Aenean luctus lobortis rutrum. Curabitur eget imperdiet lorem.'
    }
]

export { subjects, FaqItemsList }