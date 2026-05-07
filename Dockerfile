FROM nginx:alpine
WORKDIR /usr/share/nginx/html
COPY index.html .
COPY css ./css
COPY js ./js
COPY assets ./assets
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
