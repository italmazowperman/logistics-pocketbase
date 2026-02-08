# Dockerfile для PocketBase на Render.com
FROM alpine:latest

# Устанавливаем необходимые пакеты
RUN apk add --no-cache \
    ca-certificates \
    unzip \
    wget \
    bash

# Скачиваем PocketBase
ARG PB_VERSION=0.22.17
RUN wget https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_amd64.zip \
    && unzip pocketbase_${PB_VERSION}_linux_amd64.zip \
    && chmod +x /pocketbase \
    && rm pocketbase_${PB_VERSION}_linux_amd64.zip

# Создаем директорию для данных
RUN mkdir -p /pb_data

# Копируем файл миграции для создания коллекций
COPY pb_migrations /pb_migrations

# Открываем порт
EXPOSE 8080

# Запускаем PocketBase с автоматической миграцией
CMD ["/pocketbase", "serve", "--http=0.0.0.0:8080", "--dir=/pb_data", "--migrationsDir=/pb_migrations"]
