# Imagen base
FROM node:20

# Carpeta de trabajo
WORKDIR /app

# Copiar archivos
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar todo
COPY . .

# Build
RUN npm run build

# Exponer puerto
EXPOSE 3000

# Ejecutar app
CMD ["npm", "start"]