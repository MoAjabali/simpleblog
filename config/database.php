<?php
/**
 * ----------------------------------------------------
 * Database Configuration
 * ----------------------------------------------------
 * إعدادات الاتصال بقاعدة البيانات
 */

return [
    'driver'   => 'mysql',
    'host'     => getenv('DATABASE_HOST') ?: 'db',
    'database' => getenv('DB_NAME') ?: 'blog_db_prod',
    'username' => getenv('DB_USER') ?: 'root',
    'password' => getenv('DB_ROOT_PASSWORD') ?: 'super_secret_password',
    'charset'  => 'utf8mb4',
];

