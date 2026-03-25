FROM node:20-alpine

WORKDIR /app

# Copia os arquivos de pacotes para instalar as dependências
# COPY package*.json ./
# RUN npm install

# Copia o resto dos arquivos (Vite, React, etc)
# COPY . .

EXPOSE 5173

# O comando de execução já está no seu docker-compose, mas podemos deixar aqui por garantia
CMD ["npm", "run", "dev", "--", "--host"]