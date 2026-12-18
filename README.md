# Muhammad Ayyan Amir — Portfolio

A responsive Forward Deployed Engineer portfolio website built with HTML, CSS, and vanilla JavaScript.

## Features
- **Dark / Light Mode Toggle** (defaults to Dark Mode, persisted in `localStorage`)
- **Developer Terminal Card** hero layout
- **Connected Experience Timeline** & responsive mobile navigation drawer
- **4-Category Engineering Skills Grid** (Data & AI, Full-Stack Web, Testing & DevOps, Automation)
- **Interactive Project Architecture Modals** with problem and engineering breakdowns
- **One-Click Copy Email** & interactive contact composer

## Run with Docker

Build the image:

    docker build -t ayyan-portfolio .

Run the container:

    docker run -d --name portfolio -p 8080:80 ayyan-portfolio

Open: http://localhost:8080

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Docker & Nginx