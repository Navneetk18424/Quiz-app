const swaggerAutogen = require('swagger-autogen')()

const outputFile = './swagger_output.json'
const endpointsFiles = ['./routes/quiz.routes.js'];
const doc = {
    basePath: '/api',
    definitions: {
        AddUser: {
            $firstName: 'Test',
            $email: 'test@gmail.com',
            password: 'test'
        },
        CreateQuizReport: {
            "quiz_id": 1,
            // "id": 2,
            "name": "test",
            "email": "test@gmail.com",
            "phone": "9123456789",
            "attend_count": "1",
            "status": "pass",
            "totalPoints" : 20,
            "points": 3,
            "credit": 2,
            "totalQuestions": 10,
            "attendedQuestions": 2,
        },
        CreateQuizReponse: {
            "quiz_id": 1,
            "questions_id": 1,
            "quiz_report_id": 1,
            "response": "",
            "email": "test@gmail.com"
        },
        CreateQuiz: {
            "name": "test",
            "email": "test@gmail.com",
            "title": "title",
            "description": "desc",
            "subject": "s1",
            "grade": "a",
            "video": "",
            "audio": "",
            "image": "",
            "language": "",
            "questions": [
                {
                    name: 'qName',
                    title: '',
                    description: '',
                    type: '',
                    image: '',
                    audio: '',
                    video: '',
                    timer: '',
                    points: '',
                    tag: '',
                    slider: '',
                    options: [
                        {
                            text: 'options1',
                            audio: 'optionsa1',
                            video: 'optionsvi1',
                            image: 'options image1',
                            selection: 'options s1'
                        }
                    ],
                    answer_options: [
                        {
                            text: 'a1',
                            audio: 'a1',
                            video: 'vi1',
                            image: 'image1',
                            selection: 's1'
                        }
                    ]
                }
            ]
        }
    }
}

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
    require('./index.js')
})