const AWS = require('aws-sdk');
const { v4: uuidv4 } = require('uuid');

const dynamoDb = new AWS.DynamoDB.DocumentClient();
const TABLE_NAME = process.env.BOOKS_TABLE;

async function getAllBooks() {
    const params = {
        TableName: TABLE_NAME,
    };
    const result = await dynamoDb.scan(params).promise();
    return result.Items;
}

async function addBook(book) {
    const bookId = uuidv4();
    const params = {
        TableName: TABLE_NAME,
        Item: {
            bookId,
            ...book,
            createdAt: new Date().toISOString(),
        },
    };
    await dynamoDb.put(params).promise();
    return bookId;
}

async function deleteBook(bookId) {
    const params = {
        TableName: TABLE_NAME,
        Key: { bookId },
    };
    await dynamoDb.delete(params).promise();
}

async function getBooksByAuthor(author) {
    const params = {
        TableName: TABLE_NAME,
        IndexName: 'AuthorIndex',
        KeyConditionExpression: 'author = :author',
        ExpressionAttributeValues: {
            ':author': author,
        },
    };
    const result = await dynamoDb.query(params).promise();
    return result.Items;
}

async function getBooksByGenre(genre) {
    const params = {
        TableName: TABLE_NAME,
        IndexName: 'GenreIndex',
        KeyConditionExpression: 'genre = :genre',
        ExpressionAttributeValues: {
            ':genre': genre,
        },
    };
    const result = await dynamoDb.query(params).promise();
    return result.Items;
}

module.exports = {
    getAllBooks,
    addBook,
    deleteBook,
    getBooksByAuthor,
    getBooksByGenre
};
