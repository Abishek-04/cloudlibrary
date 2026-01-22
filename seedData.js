const AWS = require('aws-sdk');
const { v4: uuidv4 } = require('uuid');

// Configure region if needed, or rely on shared config
AWS.config.update({ region: 'ap-south-1' });

const dynamoDb = new AWS.DynamoDB.DocumentClient();
const TABLE_NAME = process.env.TABLE_NAME || 'cloud-library-books-dev'; // Default to dev stage name

const books = [
    { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", genre: "Fantasy", publishYear: 1997 },
    { title: "Harry Potter and the Chamber of Secrets", author: "J.K. Rowling", genre: "Fantasy", publishYear: 1998 },
    { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", publishYear: 1937 },
    { title: "1984", author: "George Orwell", genre: "Dystopian", publishYear: 1949 },
    { title: "Animal Farm", author: "George Orwell", genre: "Satire", publishYear: 1945 },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic", publishYear: 1925 },
    { title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Classic", publishYear: 1960 },
    { title: "The Da Vinci Code", author: "Dan Brown", genre: "Thriller", publishYear: 2003 },
    { title: "Angels & Demons", author: "Dan Brown", genre: "Thriller", publishYear: 2000 },
    { title: "Steve Jobs", author: "Walter Isaacson", genre: "Biography", publishYear: 2011 },
    { title: "Becoming", author: "Michelle Obama", genre: "Biography", publishYear: 2018 },
    { title: "Clean Code", author: "Robert C. Martin", genre: "Technology", publishYear: 2008 },
    { title: "The Pragmatic Programmer", author: "Andrew Hunt", genre: "Technology", publishYear: 1999 }
];

const seedData = async () => {
    console.log(`Seeding data to table: ${TABLE_NAME}...`);

    // Add UUIDs
    const items = books.map(book => ({
        PutRequest: {
            Item: {
                bookId: uuidv4(),
                ...book,
                createdAt: new Date().toISOString()
            }
        }
    }));

    // DynamoDB batchWrite limit is 25. We have 13, so one batch is fine.
    const params = {
        RequestItems: {
            [TABLE_NAME]: items
        }
    };

    try {
        await dynamoDb.batchWrite(params).promise();
        console.log('Successfully seeded data!');
    } catch (error) {
        console.error('Error seeding data:', error);
    }
};

seedData();
