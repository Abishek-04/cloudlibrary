# CloudLibrary - DynamoDB Teaching Project

**Deployed Application URL**: https://3eyea3bu9b.execute-api.ap-south-1.amazonaws.com/dev/

This project is a Serverless application built to demonstrate AWS DynamoDB concepts.
It uses **Express.js** and **EJS** to serve a Server-Side Rendered (SSR) web interface, making it easy for students to visualize the data.

## Concepts Covered
1.  **Partition Keys**: Efficient retrieval by ID (Delete operation).
2.  **Global Secondary Indexes (GSI)**:
    *   **AuthorIndex**: Clicking a blue "Author" tag filters books by that author.
    *   **GenreIndex**: Clicking a purple "Genre" tag filters books by that genre.
3.  **Scan vs Query**:
    *   The Home Page performs a **Scan** (lists everything).
    *   The Filter Pages perform a **Query** (efficient lookup).

## Setup & Deployment

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Deploy**:
    ```bash
    npx serverless deploy
    ```
3.  **Seed Data**:
    ```bash
    export TABLE_NAME=cloud-library-books-dev
    node seedData.js
    ```

## Project Structure
*   `app.js` & `serverless.yml`: The main application logic and infrastructure config.
*   `utils/db.js`: Contains all the DynamoDB logic (`scan`, `put`, `query`). Show this file to students to explain the SDK calls.
*   `views/index.ejs`: The HTML template for the UI.

## How to Present
1.  Open the **Deployed URL**.
2.  Add a few books manually to show the **PutItem** operation.
3.  Click on an Author tag. Explain that this is NOT filtering in the browser, but performing a **Query** on DynamoDB against the `AuthorIndex`.
4.  Show the code in `utils/db.js` corresponding to `getBooksByAuthor`.
