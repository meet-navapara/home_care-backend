
CREATE TABLE caregiver(
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100), code VARCHAR(20)
);
CREATE TABLE compliance_item(
 id INT AUTO_INCREMENT PRIMARY KEY,
 caregiver_id INT,
 item_name VARCHAR(100),
 due_date DATE,
 status VARCHAR(20)
);
CREATE TABLE call_log(
 id INT AUTO_INCREMENT PRIMARY KEY,
 caregiver_id INT,
 call_time DATETIME,
 notes VARCHAR(255)
);
INSERT INTO caregiver(name,code) VALUES
('Kevin Smith','78936'),('Emily Johnson','69645'),('James Anderson','92345');
INSERT INTO compliance_item VALUES
(1,1,'Annual Health','2024-01-01','Pending'),
(2,2,'CPR Cert','2024-12-01','Pending'),
(3,3,'Background','2023-10-01','Pending');
INSERT INTO call_log VALUES
(1,1,NOW(),'Followup'),(2,2,NOW(),'Reminder');
