# Personal Portfolio Website — Hosted on Amazon EC2

A responsive personal portfolio website built using HTML, CSS, and JavaScript, version-controlled on GitHub, and deployed on an Ubuntu Linux virtual server using Amazon EC2 and Nginx.

## Objective
To design and develop a clean personal portfolio webpage showcasing skills, education, and projects with client-side form validation, and host it on a cloud virtual machine using Amazon EC2.

## Technologies & AWS Services Used
* **Frontend:** HTML5, CSS3, JavaScript (ES6)
* **Cloud Compute:** Amazon EC2 (Ubuntu Server 24.04 LTS, `t2.micro` / `t3.micro`)
* **Web Server:** Nginx
* **Version Control:** Git & GitHub

## Main Features
* **Responsive Layout:** Adapts cleanly across desktop and mobile screens using CSS Flexbox and Grid.
* **Portfolio Sections:** Includes Home/Hero banner, About Me, Skills & Education, Projects showcase, and Contact section.
* **Client-Side Form Validation:** Uses JavaScript to check for empty fields and valid email formatting before displaying confirmation feedback.
* **Cloud Hosting:** Served publicly over HTTP (Port 80) via Nginx running on an AWS EC2 Linux instance.

## Project Structure
```text
├── index.html      # Main webpage structure
├── style.css       # Styling and responsive grid layout
├── script.js       # Contact form validation logic
└── README.md       # Project documentation
