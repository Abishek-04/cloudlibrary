
## 1. What is this Project? ("The Serverless Bookshelf")
Imagine a digital library that runs itself.
*   **Traditional App**: Like a library that keeps the lights on and staff working 24/7, even if no one visits. (Expensive).
*   **This App (Serverless)**: Like a magic library. It spins up into existence only when a student visits the website, does the work, and then disappears. You only pay for the milliseconds it works.

## 2. Project Structure (The "Building Blocks")

Here is how the files relate to real-world roles:

### `serverless.yml` → "The Blueprint"
This File tells AWS what to build. It says:
*   "Create a Database called `BooksTable`."
*   "Create specific Indexes so I can search by Author and Genre."
*   "Create a Server Function to handle the website."

### `app.js` → "The Manager"
This is the brain of the application.
*   When a user clicks "Add Book", the Manager receives the request.
*   It checks the info and asks the **Librarian** (`db.js`) to store it.
*   Then it tells the **Display** (`index.ejs`) to reload.

### `utils/db.js` → "The Librarian"
This is the *only* file that talks to the Database (DynamoDB).
*   It knows the specific commands: `put` (save), `delete` (remove), `scan` (read all), and `query` (find specific).

### `views/index.ejs` → "The Display"
This is the HTML page the students see.
*   It's a template. The Manager fills in the blank spots with the list of books before sending it to the user's browser.

---

## 3. The Core Lesson: "How to Search"

Use this app to teach the difference between **Scan** and **Query**.

### The Scenario
You have 1,000,000 books in your library.

### 🔴 The BAD Way: SCAN (Home Page)
*   **Code**: `dynamoDb.scan()`
*   **Real World**: You want to find "Harry Potter". You start at the first shelf, pick up *every single book* in the library, check if it's Harry Potter, and put it back.
*   **Result**: Slow, tiring, and expensive.
*   **In App**: The Home Page does this. It lists *everything*.

### 🟢 The GOOD Way: QUERY (Filter Links)
*   **Code**: `dynamoDb.query()`
*   **Real World**: You go to the computer catalog (The Index), type "Index: Author = J.K. Rowling". It tells you *exactly* which shelf to go to. You walk there and grab only those 7 books.
*   **Result**: Fast, efficient, and cheap.
*   **In App**: Clicking the blue "Author" tag does this. It uses the `AuthorIndex` (Global Secondary Index).

---

## 4. Commands to Run
*   **Deploy**: `npm run deploy` (Builds the library in the cloud).
*   **Destroy**: `npm run destroy` (Tears it down so you don't pay).
