from .base import *

DEBUG = True

ALLOWED_HOSTS = ['*']

CORS_ALLOW_ALL_ORIGINS = True

# Удаляем debug_toolbar так как он не установлен
# INSTALLED_APPS += ['debug_toolbar']
# MIDDLEWARE += ['debug_toolbar.middleware.DebugToolbarMiddleware']
# INTERNAL_IPS = ['127.0.0.1']

# Настройки для разработки - фронтенд на отдельном хосте
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://frontend:3000",
]

# Используем SQLite для разработки (проще и быстрее)
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# Добавляем настройки для статических файлов в режиме разработки
STATICFILES_DIRS = [
    BASE_DIR / 'static',
]

# Настройки для медиа файлов
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# Настройки для email (в разработке используем консоль)
EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'

# Настройки для кэша (в разработке используем dummy)
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.dummy.DummyCache',
    }
}

# Отключаем проверку паролей в разработке
AUTH_PASSWORD_VALIDATORS = []

# Включаем подробные ошибки
DEBUG_PROPAGATE_EXCEPTIONS = True

# Настройки для логов
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'console': {
            'class': 'logging.StreamHandler',
        },
    },
    'root': {
        'handlers': ['console'],
        'level': 'INFO',
    },
}