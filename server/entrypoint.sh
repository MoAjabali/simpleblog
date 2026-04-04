#!/bin/bash
set -e

# انتظر حتى تصبح قاعدة البيانات جاهزة
echo "Waiting for database to be ready..."

# استخدام المتغيرات مباشرة
DB_HOST="${DATABASE_HOST:-db}"
DB_ROOT_PASSWORD="${DB_ROOT_PASSWORD:-${MYSQL_ROOT_PASSWORD:-}}"

until php -r "new PDO('mysql:host=$DB_HOST', 'root', '$DB_ROOT_PASSWORD');" > /dev/null 2>&1; do
  echo "Database not ready yet. Waiting..."
  sleep 2
done

echo "Database is ready. Running migrations..."
php migrate.php

echo "Migrations completed. Starting Apache..."
exec apache2-foreground