# Student Registration and Management System

A beginner-friendly, clean, and professional full-stack project utilizing modern HTML, CSS, Vanilla JavaScript for the frontend and Python with MySQL for the backend database management.

## 📁 Project Structure

```
project/
├── frontend/                  # Static web files for user interface
│   ├── index.html             # Landing page
│   ├── register.html          # Registration form
│   ├── students.html          # View & search students
│   ├── update.html            # Manage records (Edit/Delete)
│   ├── css/
│   │   └── styles.css         # Main stylesheet (Vanilla CSS)
│   └── js/
│       ├── register.js        # Form validation and frontend mocks
│       ├── viewStudents.js    # Display data and search logic
│       └── update.js          # Modal editing and deletion logic
│
├── backend/                   # Python scripts for backend execution
│   ├── db_connection.py       # Manages MySQL database connection
│   ├── insert_student.py      # Appends new record to DB
│   ├── fetch_students.py      # Fetches and prints all DB records
│   ├── update_student.py      # Updates a specific record in DB
│   └── delete_student.py      # Deletes a record from DB
│
└── database/                  # SQL architecture setup
    └── schema.sql             # SQL script to generate DB and tables
```

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (Mock datastore via `localStorage` for UI demonstrations).
- **Backend:** Python 3.x (Local execution scripts).
- **Database:** MySQL.
- **Connectors:** `mysql-connector-python`.

## ⚙️ MySQL Setup & Backend Execution

### 1. Database Creation
1. Open your MySQL client (e.g., MySQL Workbench, phpMyAdmin, or CLI).
2. Execute the provided SQL script located in `database/schema.sql`:
   ```sql
   CREATE DATABASE student_management;
   USE student_management;
   -- Creates the students table automatically
   ```

### 2. Python Environment Setup
Install the necessary MySQL connector for Python:
```bash
pip install mysql-connector-python
```

### 3. Database Connection Config
Open `backend/db_connection.py` and modify the connection parameters if your MySQL server uses a different username/password:
```python
user='root'
password='your_password_here'
```

### 4. Running Python Scripts
You can manage the database directly from your terminal using the Python scripts:

**Register a student:**
```bash
python backend/insert_student.py "Alice Doe" "alice@example.com" "123-456" "Computer Science"
```

**Fetch and display all students:**
```bash
python backend/fetch_students.py
```

**Update a student (by ID):**
```bash
python backend/update_student.py 1 "Alice Smith" "alicesmith@example.com" "000-000" "Engineering"
```

**Delete a student (by ID):**
```bash
python backend/delete_student.py 1
```

## 🚀 Frontend Deployment (Netlify & GitHub)

The frontend is a completely decoupled static bundle displaying interactions through JavaScript. It is ready to be hosted as a live static website.

### Step 1: Upload to GitHub
1. Create a new repository on [GitHub](https://github.com/).
2. Push the contents of the `frontend/` folder entirely into this repository.

### Step 2: Deploy to Netlify
1. Go to [Netlify](https://www.netlify.com/) and Log In / Sign Up.
2. Click on **Add new site** -> **Import an existing project**.
3. Select **GitHub** and authorize Netlify.
4. Select the repository you just created.
5. In the Build settings:
   - Base directory: `/` (or leave empty)
   - Build command: (leave empty)
   - Publish directory: `/` (or leave empty, ensure your `index.html` is at the root of the picked directory).
6. Click **Deploy site**.

Netlify will generate a live URL for your application (e.g., `https://yourproject.netlify.app`), where users can view and interact with the UI. Note that the Python backend remains local for direct database administration tasks.
