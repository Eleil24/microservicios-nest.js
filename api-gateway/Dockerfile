# 1. Usamos una versión de Node.js ligera como base
FROM node:23-alpine

# 2. Creamos la carpeta de la app dentro del contenedor
WORKDIR /usr/src/app

# 3. Copiamos solo los archivos de dependencias primero
COPY package*.json ./

# 4. Instalamos las librerías
RUN npm install

# 5. Copiamos el resto de nuestro código
COPY . .

# 6. Exponemos el puerto que usa el Gateway
EXPOSE 3005

# 7. Comando para arrancar la app en modo desarrollo
CMD ["npm", "run", "start:dev"]
