// Script to seed the database with initial quiz questions
require('dotenv').config();
const mongoose = require('mongoose');
const Question = require('./models/Question');
const connectDB = require('./config/db');

const seedQuestions = async () => {
    try {
        await connectDB();

        // Clear existing questions
        await Question.deleteMany({});

        // Quiz questions
        const questions = [
            {
                _id: 1,
                question_text: "Khi nào chúng ta sẽ đi chơi net và xem phim?",
                options: ["15/3", "22/3", "29/3", "5/4"],
                correct_answer: "29/3",
                correct_comment: "Đúng rồi! 2 tuần nữa là thấy chị make up tone xông khói hihi",
                wrong_comment: "Sai rồi! 29/3 chị nhé !!!!!!!!! không nhớ là dỗi đấy :("
            },
            {
                _id: 2,
                question_text: "Em hứa sẽ đặt chị đi ăn gì nếu chị lên vàng hoặc bạc?",
                options: ["Trà sữa", "Mì cay", "Lẩu", "Gà rán"],
                correct_answer: "Mì cay",
                correct_comment: "Chính xác! Chúc chị lên rank nhanh để em còn bao mì cay nhé",
                wrong_comment: "Sai rồi! Nghe bảo chị thèm mì cay nên mới đấy hihi"
            },
            {
                _id: 3,
                question_text: "Agent em chơi hay nhất trong Valorant là gì?",
                options: ["Jett", "Reyna", "Yoru", "Omen"],
                correct_answer: "Yoru",
                correct_comment: "Yoru đa số rùa lâu lâu có mấy pha biến ảo cũng căng hẹ hẹ",
                wrong_comment: "No Yoru No Party huhu"
            },
            {
                _id: 4,
                question_text: "Em nhận với chị lần đầu là ngày mấy?",
                options: ["20/2", "24/2", "1/3", "18/2"],
                correct_answer: "24/2",
                correct_comment: "Đúng! 24/2 là ngày em có thiện cảm với chị :))))) ",
                wrong_comment: "Sai rồi! Là 24/2 nhé !!! Ngày copium 1% hope 99% delusion để nhắn tin rủ chị đi chơi !!! "
            },
            {
                _id: 5,
                question_text: "Ngoài thích em chị còn thích gì không?",
                options: ["Có", "Không", "Giỡn !!!"],
                correct_answer: "Giỡn !!!",
                correct_comment: "Giỡn tí làm gì căng hihi",
                wrong_comment: "Ok chị"
            }
        ];

        // Insert questions
        await Question.insertMany(questions);
        console.log('Database seeded with 5 quiz questions');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedQuestions();
