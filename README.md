# Hostel Management System

A web-based **Hostel Management System** developed using Java, Spring Boot, MySQL, HTML, CSS, JavaScript and Bootstrap.

The Hostel Management System helps simplify hostel administration by managing student information, room allocation, admission details, fee payments and pending fees. It provides an easy-to-use dashboard for managing and maintaining hostel records efficiently.

## 1. Key Features

- Interactive dashboard displaying hostel information and student statistics.
- Add new student records.
- View all registered students.
- Search students by name, Student ID or room number.
- Manage student admission details.
- Allocate and update hostel room numbers.
- Track student fee payments.
- Calculate and display pending fees.
- Update existing student information.
- Delete student records.
- View student details and reports.
- Display total students, fees collected and pending fees.
- Validate student information before saving.
- Confirmation popup before deleting student records.

## 2. Technologies Used

| Component       | Technology                  |
| --------------- | --------------------------- |
| Frontend        | HTML, CSS, JavaScript       |
| UI Framework    | Bootstrap (if integrated)   |
| Backend         | Java, Spring Boot           |
| Database        | MySQL                       |
| ORM             | Spring Data JPA / Hibernate |
| Build Tool      | Maven                       |
| IDE             | Eclipse / Spring Tools      |
| API Testing     | Postman                     |
| Version Control | Git and GitHub              |

## 3. Project Architecture

The application follows a layered architecture:

- **Presentation Layer:** Displays the dashboard, student forms, tables and reports.
- **Controller Layer:** Handles incoming HTTP requests through REST APIs.
- **Business Layer:** Processes student management, room allocation and fee-related operations.
- **Persistence Layer:** Communicates with the MySQL database using Spring Data JPA.
- **Entity Layer:** Represents student information and database table structures.
- **Database Layer:** MySQL stores student records, admission dates, room numbers and fee details.

## 4. Database Setup

### Prerequisites

- JDK 17 or later
- MySQL 8
- Eclipse IDE or Spring Tools
- Maven

### Hostel Students Table

The student table contains the following fields:

| Column        | Data Type     | Description            |
| ------------- | ------------- | ---------------------- |
| StudentID     | INT           | Unique student ID      |
| AdmissionDate | DATE          | Student admission date |
| FeesPaid      | DECIMAL(10,2) | Fees already paid      |
| PendingFees   | DECIMAL(10,2) | Remaining fees         |
| RoomNumber    | VARCHAR(20)   | Allocated room number  |
| StudentName   | VARCHAR(100)  | Student name           |

Example table creation query:

```
CREATE TABLE hostelstudents (
    StudentID INT AUTO_INCREMENT PRIMARY KEY,
    AdmissionDate DATE,
    FeesPaid DECIMAL(10,2),
    PendingFees DECIMAL(10,2),
    RoomNumber VARCHAR(20),
    StudentName VARCHAR(100)
);
```

### Configure Database Connection

Example configuration in `application.properties`:

```
spring.datasource.url=jdbc:mysql://localhost:3306/hostel_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
```

**Security:** Do not upload actual database passwords or other sensitive credentials to GitHub.

## 5. How to Run the Project Locally

1. Install JDK 17 or later and MySQL.
2. Clone the GitHub repository:

```
git clone YOUR_GITHUB_REPOSITORY_URL
```

3. Open Eclipse or Spring Tools.
4. Select **File → Import → Maven → Existing Maven Projects**.
5. Select the cloned project folder and click Finish.
6. Configure the MySQL database connection in `application.properties`.
7. Make sure MySQL is running.
8. Locate the main Spring Boot application class.
9. Right-click and select **Run As → Spring Boot App**.
10. Open the application in your browser:

```
http://localhost:8080
```

## 6. Built-in Functionalities and Validations

- Users can add new hostel student records.
- The system generates unique student IDs if AUTO_INCREMENT is configured.
- Users can search and view student information.
- Room numbers can be assigned and updated.
- Fees paid and pending fees can be maintained.
- The system validates required student information.
- Users can update existing student records.
- Users can delete student records after confirmation.
- Student information is stored in the MySQL database.
- Dashboard statistics and reports help administrators monitor hostel records.

## 7. REST API Endpoints

The application provides backend operations for student management.

| Operation         | HTTP Method | Purpose                             |
| ----------------- | ----------- | ----------------------------------- |
| Add student       | POST        | Create a new student record         |
| Display students  | GET         | View all student records            |
| Get student by ID | GET         | View a particular student           |
| Update student    | PUT         | Modify student information          |
| Delete student    | DELETE      | Remove a student record             |
| Search students   | GET         | Find students using search criteria |

Example API base URL:

```
http://localhost:8080/api/v1/hostelstudents
```

Note: Confirm the exact endpoint paths and HTTP status codes against your Spring Boot controller classes.

## 8. Live Demo

**Deployed Application: https://hostel-management-system-v9zs.onrender.com

**GitHub Repository: https://github.com/Anand-ank/Hostel-Management-System

## 9. Screenshots

1. **Dashboard** 
<img width="1877" height="938" alt="image1" src="https://github.com/user-attachments/assets/1aaaa729-6485-4c2e-88f1-756a2910c8fe" />

2. **Student Management Page** 
<img width="1917" height="971" alt="image2" src="https://github.com/user-attachments/assets/85207a62-a391-40ad-9fd4-df914b7f9b38" />


3. **Add Student Page** 
<img width="1887" height="1026" alt="image 4" src="https://github.com/user-attachments/assets/84ddb730-b815-4916-b682-e7b25ae0530e" />

4. **Update Student Page** 
<img width="1913" height="1027" alt="image 7" src="https://github.com/user-attachments/assets/58e21be8-6aec-41be-842e-dd9c2f8ef7bd" />

5. **Delete Confirmation Popup**
<img width="1902" height="1001" alt="image7" src="https://github.com/user-attachments/assets/6670b179-0317-4740-ae50-db4edbd7f1f3" />


6. **Search Students Page**
  <img width="1510" height="790" alt="image 5" src="https://github.com/user-attachments/assets/66709e51-5d9f-4434-a77b-67710421adab" />


8. **Fee Management Page** 
<img width="542" height="737" alt="image 9" src="https://github.com/user-attachments/assets/14cd052d-e684-4bc9-87db-41d47a0da49e" />

9. **Reports Page**
<img width="553" height="730" alt="image 10" src="https://github.com/user-attachments/assets/dae13e0c-d29a-471f-92a7-562e0bb55688" />


## 10. Project Resources
- **Frontend Files:** HTML, CSS, JavaScript and Bootstrap resources.
- **Backend Files:** Java and Spring Boot source code.
- **Database Configuration:** `src/main/resources/application.properties`
- **Maven Configuration:** `pom.xml`
- **Screenshots:** `screenshots/`
- **API Testing:** Postman

## 11. Author Details

**Name:** ANAND N. K.

**USN / Roll Number:** 4AL24CS028

---

### Project Summary

The Hostel Management System is designed to simplify hostel administration through digital student record management. It provides functionalities for student registration, room allocation, fee tracking, record management and reporting. By integrating HTML, CSS, JavaScript, Java Spring Boot and MySQL, the system provides an organized and efficient way to manage hostel information.

**Before uploading to GitHub:** Replace the placeholder repository and deployment URLs with your actual Hostel Management System links. Also verify whether Bootstrap is integrated and whether all listed features are implemented in your current source code.
