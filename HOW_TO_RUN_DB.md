# How to Run the Database

Since this project uses a MySQL database to store career paths, you need to set it up before the website will work correctly.

## Prerequisites
You need a local server tool like **XAMPP**, **WAMP**, or **MAMP** installed. We assume **XAMPP** for this guide.

## Step 1: Start the Server
1.  Open the **XAMPP Control Panel**.
2.  Click **Start** next to **Apache**.
3.  Click **Start** next to **MySQL**.

## Step 2: Create the Database
1.  Click the **Admin** button next to **MySQL** in XAMPP (or go to `http://localhost/phpmyadmin` in your browser).
2.  Click on **Databases** tab.
3.  In the "Create database" field, type: `career_guidance_db`
4.  Click **Create**.

## Step 3: Import the Data
1.  Click on the newly created `career_guidance_db` in the left sidebar.
2.  Click on the **Import** tab in the top menu.
3.  Click **Choose File** and select the `database.sql` file from this project folder:
    `C:\Users\ASUS TUFF\Desktop\dit\database.sql`
4.  Click **Go** at the bottom of the page.

## Step 4: Verify
- You should see a green success message.
- A table named `careers` should appear in the database.
- Now you can run the website (`php -S localhost:8000`) and the results page will work!
