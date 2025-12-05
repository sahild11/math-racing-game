// Math problem generator
const MathGenerator = {
    // Generate a random problem based on topic
    generateProblem(topic) {
        let num1, num2, answer, question;

        switch (topic) {
            case 'addition':
                num1 = this.randomInt(1, 20);
                num2 = this.randomInt(1, 20);
                answer = num1 + num2;
                question = `${num1} + ${num2} = ?`;
                break;

            case 'subtraction':
                num1 = this.randomInt(10, 20);
                num2 = this.randomInt(1, num1);
                answer = num1 - num2;
                question = `${num1} - ${num2} = ?`;
                break;

            case 'multiplication':
                // Limit to answers under 30
                do {
                    num1 = this.randomInt(2, 6);
                    num2 = this.randomInt(2, 6);
                    answer = num1 * num2;
                } while (answer >= 30);
                question = `${num1} × ${num2} = ?`;
                break;

            default:
                num1 = this.randomInt(1, 10);
                num2 = this.randomInt(1, 10);
                answer = num1 + num2;
                question = `${num1} + ${num2} = ?`;
        }

        return {
            question,
            answer,
            num1,
            num2,
            topic
        };
    },

    // Generate random integer between min and max (inclusive)
    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    // Check if answer is correct
    checkAnswer(userAnswer, correctAnswer) {
        return parseInt(userAnswer) === correctAnswer;
    }
};
