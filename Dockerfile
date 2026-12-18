# Lightweight web server image for the static portfolio
FROM nginx:1.27-alpine

# Remove the default nginx welcome page
RUN rm -rf /usr/share/nginx/html/*

# Copy the portfolio files into nginx's web root
COPY index.html style.css script.js /usr/share/nginx/html/

# nginx listens on port 80 inside the container
EXPOSE 80

# Run nginx in the foreground so the container keeps running
CMD ["nginx", "-g", "daemon off;"]
