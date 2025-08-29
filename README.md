# Laravel Todo Application

A comprehensive, feature-rich todo application built with Laravel 12, Inertia.js, Vue 3, and TailwindCSS. This application provides a modern, responsive interface for managing tasks with advanced features like categories, priorities, filtering, and role-based permissions.

## 🚀 Features

### 📝 Todo Management
- ✅ Create, read, update, and delete todos
- 🏷️ Organize todos with categories
- 🎯 Set priority levels (High, Medium, Low)
- 📅 Due dates with overdue detection
- 🏷️ Tag system for better organization
- ✔️ Mark todos as complete/incomplete
- 🔍 Advanced search and filtering
- 📊 Bulk operations (complete, delete multiple todos)

### 👤 User Management & Authentication
- 🔐 Complete authentication system (register, login, logout)
- 📧 Email verification
- 🔄 Password reset functionality
- 🔒 Two-Factor Authentication (2FA) with TOTP
- 👥 Role-based permissions (Admin, Manager, User, Guest)
- 👤 Profile management
- 🔑 Recovery codes for 2FA

### 📊 Dashboard & Analytics
- 📈 Task completion statistics
- 📊 Priority distribution charts
- 📅 Overdue task alerts
- 🏆 Productivity insights
- 📋 Recent activity timeline

### 🛡️ Security Features
- 🔒 CSRF protection
- 🚫 Rate limiting
- 🛡️ Input sanitization and validation
- 🔐 Secure headers
- 🔍 Content Security Policy (CSP)
- 👮 Authorization policies
- 📝 Audit logging

### 🎨 User Experience
- 📱 Fully responsive design
- 🌙 Modern UI with TailwindCSS
- ⚡ Fast, SPA-like experience with Inertia.js
- 🎯 Intuitive drag-and-drop for categories
- 🔔 Real-time notifications
- ⌨️ Keyboard shortcuts

## 🛠️ Technology Stack

- **Backend**: Laravel 12 (PHP 8.2+)
- **Frontend**: Vue 3 with Composition API
- **Styling**: TailwindCSS
- **Database**: SQLite (development) / MySQL/PostgreSQL (production)
- **Authentication**: Laravel Breeze + Laravel Fortify
- **Permissions**: Spatie Laravel Permission
- **API**: Laravel Sanctum
- **Build Tool**: Vite
- **Icons**: Heroicons

## 📦 Installation

### Prerequisites
- PHP 8.2 or higher
- Composer
- Node.js 18+ and npm
- SQLite (for development)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todoapp
   ```

2. **Install PHP dependencies**
   ```bash
   composer install
   ```

3. **Install Node.js dependencies**
   ```bash
   npm install
   ```

4. **Environment Setup**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

5. **Configure Database**
   ```bash
   # For SQLite (default)
   touch database/database.sqlite
   
   # Update .env file
   DB_CONNECTION=sqlite
   DB_DATABASE=/absolute/path/to/database.sqlite
   ```

6. **Run Migrations and Seeders**
   ```bash
   php artisan migrate
   php artisan db:seed
   ```

7. **Build Frontend Assets**
   ```bash
   npm run build
   # or for development
   npm run dev
   ```

8. **Start the Development Server**
   ```bash
   php artisan serve
   ```

## 👥 Default Users

After seeding, you can login with these demo accounts:

- **Admin**: admin@todoapp.com / password
- **Manager**: manager@todoapp.com / password  
- **User**: user@todoapp.com / password

## 🔧 Configuration

### Security Settings

Edit `config/security.php` to customize:
- Rate limiting rules
- Content Security Policy
- Input validation rules
- File upload restrictions
- Password requirements

### Two-Factor Authentication

2FA is enabled by default. Users can:
- Enable/disable 2FA in profile settings
- Generate QR codes for authenticator apps
- Use recovery codes as backup

### Permissions

The application uses role-based permissions:

**Admin Role:**
- Full access to all features
- User management
- System analytics

**Manager Role:**
- Todo and category management
- Analytics access
- No user management

**User Role:**
- Personal todo management
- Category creation
- Basic dashboard access

**Guest Role:**
- Read-only access
- View todos and categories only

## 🧪 Testing

Run the test suite:

```bash
# Run all tests
php artisan test

# Run specific test types
php artisan test --testsuite=Feature
php artisan test --testsuite=Unit

# Run with coverage
php artisan test --coverage
```

## 🚀 Deployment

### Production Setup

1. **Environment Configuration**
   ```bash
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://yourdomain.com
   ```

2. **Database Configuration**
   ```bash
   # For MySQL
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=todoapp
   DB_USERNAME=username
   DB_PASSWORD=password
   ```

3. **Optimization**
   ```bash
   composer install --optimize-autoloader --no-dev
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   npm run build
   ```

4. **Security**
   ```bash
   # Enable security features
   SESSION_SECURE_COOKIE=true
   CSP_ENABLED=true
   AUDIT_LOGGING_ENABLED=true
   ```

### Web Server Configuration

#### Nginx
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/todoapp/public;
    
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    
    index index.php;
    
    charset utf-8;
    
    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }
    
    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }
    
    error_page 404 /index.php;
    
    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }
    
    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

## 📖 API Documentation

### Authentication

All API endpoints require authentication via Laravel Sanctum:

```javascript
// Include token in headers
Authorization: Bearer {your-token}
```

### Endpoints

#### Todos
- `GET /api/todos` - List todos with filtering
- `POST /api/todos` - Create new todo
- `GET /api/todos/{id}` - Get specific todo
- `PUT /api/todos/{id}` - Update todo
- `DELETE /api/todos/{id}` - Delete todo
- `POST /api/todos/{id}/toggle` - Toggle completion
- `POST /api/todos/bulk` - Bulk operations

#### Categories
- `GET /api/categories` - List categories
- `POST /api/categories` - Create category
- `GET /api/categories/{id}` - Get specific category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category
- `POST /api/categories/reorder` - Reorder categories

### Request Examples

#### Create Todo
```json
POST /api/todos
{
    "title": "Complete project proposal",
    "description": "Finish the Q4 project proposal",
    "priority": "high",
    "due_date": "2024-12-31 17:00:00",
    "category_id": 1,
    "tags": ["work", "urgent"]
}
```

#### Bulk Operations
```json
POST /api/todos/bulk
{
    "action": "complete",
    "todo_ids": [1, 2, 3]
}
```

## 🔍 Troubleshooting

### Common Issues

**Issue**: 404 errors on routes
**Solution**: Run `php artisan route:clear` and ensure mod_rewrite is enabled

**Issue**: Vite assets not loading
**Solution**: Run `npm run build` or check if `npm run dev` is running

**Issue**: Permission denied errors
**Solution**: Check file permissions and run `php artisan permission:cache-reset`

**Issue**: 2FA QR code not displaying
**Solution**: Ensure GD extension is installed and enabled

### Performance Optimization

- Enable OPcache in production
- Use Redis for caching and sessions
- Optimize database queries with eager loading
- Use CDN for static assets
- Enable gzip compression

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow PSR-12 coding standards
- Write tests for new features
- Update documentation
- Use conventional commit messages

## 📄 License

This project is open-sourced software licensed under the [MIT license](LICENSE).

## 📞 Support

For support, please open an issue on GitHub or contact the development team.

## 🎯 Roadmap

- [ ] Mobile app (React Native/Flutter)
- [ ] Team collaboration features
- [ ] Advanced analytics dashboard
- [ ] Integration with third-party tools
- [ ] Subtasks and dependencies
- [ ] Time tracking
- [ ] Calendar integration
- [ ] Export functionality

## 🙏 Acknowledgments

- Laravel team for the amazing framework
- Vue.js team for the reactive frontend framework
- TailwindCSS for the utility-first CSS framework
- Spatie for the excellent Laravel packages
- Heroicons for the beautiful icon set