# Use a lightweight Nginx image to serve the static content
FROM nginx:alpine

# Copy the static files to the Nginx html directory
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

# Cloud Run expects the container to listen on the port defined by the PORT environment variable
# We'll use a custom command to replace the default Nginx port with the $PORT variable
CMD ["/bin/sh", "-c", "sed -i 's/listen  80;/listen '\"${PORT:-8080}\"';/' /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]
