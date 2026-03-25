FROM php:8.2-fpm

# Instalar dependências do sistema para o Laravel e Postgres
RUN apt-get update && apt-get install -y \
    libpq-dev \
    libpng-dev \
    zip \
    unzip \
    git \
    curl

# Instalar extensões do PHP para o Postgres
RUN docker-php-ext-install pdo_pgsql pgsql

# Copiar o Composer da imagem oficial
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www